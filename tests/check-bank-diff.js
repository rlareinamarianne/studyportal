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
const mathW= load(['math.js','math_ex_hk.js','math_ex_pep.js']);
const dictW= load(['chi_dictation.js','eng_dictation.js']);

const banks = {
  chi: [].concat(chiW.CHI_CORE_QUESTIONS, chiW.CHI_EX_QUESTIONS, chiW.CHI_LEGACY_QUESTIONS, chiW.CHI_P2_CORE_QUESTIONS, chiW.CHI_P2_EX_QUESTIONS, chiW.CHI_QA_CORE_QUESTIONS, chiW.CHI_TESTS_FULL_QUESTIONS, chiW.CHI_Z1E1_FULL_QUESTIONS, chiW.CHI_VOCAB_P1_QUESTIONS, chiW.CHI_VOCAB_P2_QUESTIONS),
  eng: [].concat(engW.ENG_CORE, engW.ENG_EX, engW.ENG_LEGACY_QS),
  gs:  [].concat(gsW.GS_CORE_BANK, gsW.GS_EX_BANK, gsW.GS_LEGACY_BANK),
  math:[].concat(mathW.MATH_BANK, mathW.MATH_EX_HK_BANK, mathW.MATH_EX_PEP_BANK)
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

const dChi = gov.validateDictationBank(dictW.CHI_DICTATION_LESSONS, 'chi_dictation');
const dEng = gov.validateDictationBank(dictW.DICTATION_LESSONS, 'eng_dictation');
totalErrors += dChi.errorCount + dEng.errorCount;
console.log(`[DICTATION] chi=${dChi.total}(ok=${dChi.ok}), eng=${dEng.total}(ok=${dEng.ok})`);

if (totalErrors > 0 || totalUnmarkedDups > 0) {
  console.error(`\n[FAILED] 題庫變更檢查未通過：errors=${totalErrors}, unmarkedDups=${totalUnmarkedDups}`);
  process.exit(1);
}
console.log('\n[PASS] 全部題庫（1,663 靜態題＋7 默書課次）結構、唯一性、解析、內容安全與超綱標記檢查通過！');
