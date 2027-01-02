#!/usr/bin/env node
'use strict';

/**
 * 小五學生學習平台 — 題庫變更自動化檢查工具
 * 新增或修改題目時執行：node tests/check-bank-diff.js
 * 檢查：必填欄位、重複 ID、重複題幹、答案唯一性與一致性、解析存在性、內容安全與超綱標記。
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');
const gov = require(path.join(ROOT, 'js', 'content-governance.js'));

function load(files) {
  const s = { window: {}, console, Math, Date, JSON, Array, Object, String, Number, RegExp, Set, Map, parseInt, parseFloat, isNaN };
  s.globalThis = s; s.self = s;
  for (const f of files) vm.runInNewContext(fs.readFileSync(path.join(DATA_DIR, f), 'utf8'), s, { filename: f });
  return s.window;
}

const chiW = load(['chi.js','chi_ex.js','chi_legacy.js','chi_p2.js','chi_qa.js','chi_tests_full.js','chi_z1_e1_full.js','chi_vocab_p1.js','chi_vocab_p2.js']);
const engW = load(['eng.js','eng_ex.js','eng_legacy.js']);
const gsW  = load(['gs.js','gs_ex.js','gs_legacy.js','gs_assets.js']);
const mathW= load(['math.js','math_ex_hk.js','math_ex_pep.js','math_hk_p5a.js','math_p5b.js','math_p6a.js','math_p6b.js','math_presets.js']);
const dictW= load(['chi_dictation.js','eng_dictation.js']);

const banks = {
  chi: [].concat(chiW.CHI_CORE_QUESTIONS, chiW.CHI_EX_QUESTIONS, chiW.CHI_LEGACY_QUESTIONS, chiW.CHI_P2_CORE_QUESTIONS, chiW.CHI_P2_EX_QUESTIONS, chiW.CHI_QA_CORE_QUESTIONS, chiW.CHI_TESTS_FULL_QUESTIONS, chiW.CHI_Z1E1_FULL_QUESTIONS, chiW.CHI_VOCAB_P1_QUESTIONS, chiW.CHI_VOCAB_P2_QUESTIONS),
  eng: [].concat(engW.ENG_CORE, engW.ENG_EX, engW.ENG_LEGACY_QS),
  gs:  [].concat(gsW.GS_CORE_BANK, gsW.GS_EX_BANK, gsW.GS_LEGACY_BANK),
  math:[].concat(mathW.MATH_BANK, mathW.MATH_EX_HK_BANK, mathW.MATH_EX_PEP_BANK, mathW.MATH_HK_P5A_BANK, mathW.MATH_P5B_BANK, mathW.MATH_P6A_BANK, mathW.MATH_P6B_BANK)
};

let totalErrors = 0;
let totalUnmarkedDups = 0;

console.log('=== 題庫變更品質檢查報告 ===');
for (const [subj, list] of Object.entries(banks)) {
  const rep = gov.validateQuestionBank(list, subj, subj === 'gs' ? { svgs: gsW.GS_SVGS } : {});
  const matrix = gov.buildCoverageMatrix(list, subj);
  const unmarkedDups = rep.duplicates.filter(d => !d.marked);
  totalErrors += rep.errorCount;
  totalUnmarkedDups += unmarkedDups.length;

  console.log(
    `[${subj.toUpperCase()}] total=${rep.total} | errors=${rep.errorCount} | ` +
    `unmarkedDups=${unmarkedDups.length} | markedDups=${rep.duplicates.length - unmarkedDups.length} | ` +
    `outOfP5ACore=${rep.outOfScopeItems.length} | zeroCoverage=${matrix.gaps.zeroCoverage.length}`
  );
  if (rep.errors.length) {
    rep.errors.slice(0, 10).forEach(e => console.error(`  [ERROR] ${e.id} (${e.code}): ${e.message}`));
  }
  if (unmarkedDups.length) {
    unmarkedDups.slice(0, 10).forEach(d => console.error(`  [DUP] ${d.firstId} <-> ${d.dupId}: ${d.sample}`));
  }
}

// 數學 8 份預設模擬試卷獨立驗證
const mathPresets = mathW.MATH_PRESETS || [];
const presetItems = [];
const presetErrors = [];
const presetIds = new Set();
for (const pr of mathPresets) {
  if (!pr.id || !pr.title || !Array.isArray(pr.items) || !pr.items.length) {
    presetErrors.push(`模擬試卷 ${pr.id || '(no-id)'} 結構缺失`);
    continue;
  }
  for (const q of pr.items) {
    if (!q.id || presetIds.has(q.id)) presetErrors.push(`${q.id || '(no-id)'}: 試卷題 ID 重複或缺失`);
    presetIds.add(q.id);
    presetItems.push(q);
  }
}
const presetRep = gov.validateQuestionBank(presetItems, 'math');
totalErrors += presetErrors.length + presetRep.errorCount;
console.log(`[MATH_PRESETS] papers=${mathPresets.length} | items=${presetItems.length} | errors=${presetErrors.length + presetRep.errorCount}`);
presetErrors.slice(0, 10).forEach(e => console.error('  [ERROR]', e));
presetRep.errors.slice(0, 10).forEach(e => console.error(`  [ERROR] ${e.id} (${e.code}): ${e.message}`));

const dChi = gov.validateDictationBank(dictW.CHI_DICTATION_LESSONS, 'chi_dictation');
const dEng = gov.validateDictationBank(dictW.DICTATION_LESSONS, 'eng_dictation');
totalErrors += dChi.errorCount + dEng.errorCount;
console.log(`[DICTATION] chi=${dChi.total}(ok=${dChi.ok}), eng=${dEng.total}(ok=${dEng.ok})`);

// 普通話筆試與口試題庫結構驗證
const pthW = load(['pth_written.js', 'pth_oral.js']);
const pthUnits = new Map((pthW.PTH_UNITS || []).map(u => [u.id, u]));
const pthWritten = pthW.PTH_WRITTEN_BANK || [];
const pthOral = pthW.PTH_ORAL_ITEMS || [];
const pthErrors = [];
const pthIds = new Set();
const pthStems = new Set();
for (const q of pthWritten) {
  if (!q.id || pthIds.has(q.id)) pthErrors.push(`${q.id || '(no-id)'}: 重複或缺少 ID`);
  pthIds.add(q.id);
  if (!q.stem || !String(q.stem).trim()) pthErrors.push(`${q.id}: 缺少題幹`);
  if (pthStems.has(q.stem)) pthErrors.push(`${q.id}: 重複題幹`);
  pthStems.add(q.stem);
  const u = pthUnits.get(q.unit);
  if (!u) pthErrors.push(`${q.id}: 未知單元 ${q.unit}`);
  else if (u.period !== q.period) pthErrors.push(`${q.id}: period(${q.period}) 與單元 ${q.unit}(${u.period}) 不一致`);
  if (!q.explain || !String(q.explain).trim()) pthErrors.push(`${q.id}: 缺少解析`);
  if (q.type === 'match') {
    if (!Array.isArray(q.pairs) || q.pairs.length < 2) pthErrors.push(`${q.id}: 配對題 pairs 異常`);
    else if (new Set(q.pairs.map(p => p.left)).size !== q.pairs.length) pthErrors.push(`${q.id}: 配對題左欄有重複鍵`);
  } else {
    if (!Array.isArray(q.options) || q.options.length < 2 || typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length) {
      pthErrors.push(`${q.id}: 選擇題 options 或 answer 索引無效`);
    }
  }
}
const pthOralIds = new Set();
for (const o of pthOral) {
  if (!o.id || pthOralIds.has(o.id)) pthErrors.push(`${o.id || '(no-id)'}: 口試 ID 重複或缺失`);
  pthOralIds.add(o.id);
  if (!['P1', 'P2', 'ALL'].includes(o.period)) pthErrors.push(`${o.id}: 無效口試 period ${o.period}`);
  if (o.localAudio && !fs.existsSync(path.join(ROOT, o.localAudio))) pthErrors.push(`${o.id}: 缺少本機音檔 ${o.localAudio}`);
}
totalErrors += pthErrors.length;
console.log(`[PTH] written=${pthWritten.length} | oral=${pthOral.length} | errors=${pthErrors.length}`);
if (pthErrors.length) pthErrors.slice(0, 10).forEach(e => console.error('  [ERROR]', e));

if (totalErrors > 0 || totalUnmarkedDups > 0) {
  console.error(`\n[FAILED] 題庫變更檢查未通過：errors=${totalErrors}, unmarkedDups=${totalUnmarkedDups}`);
  process.exit(1);
}
const grandStatic = Object.values(banks).reduce((s, a) => s + a.length, 0) + presetItems.length + pthWritten.length;
console.log(`\n[PASS] 全部題庫（${grandStatic.toLocaleString()} 靜態題＋8 項口試＋7 默書課次）結構、唯一性、解析、內容安全與超綱標記檢查通過！`);
