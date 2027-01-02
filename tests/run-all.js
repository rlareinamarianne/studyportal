#!/usr/bin/env node
'use strict';

/**
 * 小五學生學習平台 — 全套零依賴單元與回歸測試 (P0 + P1 + P2 + 前三批回歸)
 * 執行方式：node tests/run-all.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');

const gov = require(path.join(ROOT, 'js', 'content-governance.js'));
const learn = require(path.join(ROOT, 'js', 'learning-engine.js'));
const migrator = require(path.join(ROOT, 'js', 'state-migrator.js'));
const logger = require(path.join(ROOT, 'js', 'local-logger.js'));

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed++;
  } catch (err) {
    failed++;
    console.error(`  [FAIL] ${name}\n         ${err && err.stack ? err.stack.split('\n')[0] : err}`);
  }
}

function loadSandbox(files) {
  const s = {
    window: {},
    console, Math, Date, JSON, Array, Object, String, Number, RegExp, Set, Map, parseInt, parseFloat, isNaN
  };
  s.globalThis = s;
  s.self = s;
  for (const f of files) {
    const full = path.isAbsolute(f) ? f : path.join(DATA_DIR, f);
    vm.runInNewContext(fs.readFileSync(full, 'utf8'), s, { filename: path.basename(full) });
  }
  return s.window;
}

console.log('=== 1. 語法解析檢查（全部 JS 與 HTML 內嵌腳本） ===');
for (const dir of ['js', 'data']) {
  for (const f of fs.readdirSync(path.join(ROOT, dir)).filter(x => x.endsWith('.js')).sort()) {
    test(`syntax:${dir}/${f}`, () => {
      new vm.Script(fs.readFileSync(path.join(ROOT, dir, f), 'utf8'), { filename: `${dir}/${f}` });
    });
  }
}
test('syntax:sw.js', () => new vm.Script(fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'), { filename: 'sw.js' }));
for (const h of fs.readdirSync(ROOT).filter(x => x.endsWith('.html')).sort()) {
  const html = fs.readFileSync(path.join(ROOT, h), 'utf8');
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
    .filter(m => !/src=/i.test(m[0].slice(0, 60)));
  scripts.forEach((m, idx) => {
    test(`syntax:${h}#script${idx}`, () => new vm.Script(m[1], { filename: `${h}#${idx}` }));
  });
}

console.log('=== 2. P0 題庫結構驗證、覆蓋率矩陣與內容安全 ===');
const chiW = loadSandbox(['chi.js','chi_ex.js','chi_legacy.js','chi_p2.js','chi_qa.js','chi_tests_full.js','chi_z1_e1_full.js','chi_vocab_p1.js','chi_vocab_p2.js','chi_gen.js']);
const engW = loadSandbox(['eng.js','eng_ex.js','eng_legacy.js','eng_gen.js']);
const gsW  = loadSandbox(['gs.js','gs_ex.js','gs_legacy.js','gs_assets.js','gs_gen.js']);
const mathW= loadSandbox(['math.js','math_ex_hk.js','math_ex_pep.js','math_hk_p5a.js','math_presets.js','math_gen.js']);
const dictW= loadSandbox(['chi_dictation.js','eng_dictation.js']);

const banks = {
  chi: [].concat(
    chiW.CHI_CORE_QUESTIONS, chiW.CHI_EX_QUESTIONS, chiW.CHI_LEGACY_QUESTIONS,
    chiW.CHI_P2_CORE_QUESTIONS, chiW.CHI_P2_EX_QUESTIONS, chiW.CHI_QA_CORE_QUESTIONS,
    chiW.CHI_TESTS_FULL_QUESTIONS, chiW.CHI_Z1E1_FULL_QUESTIONS,
    chiW.CHI_VOCAB_P1_QUESTIONS, chiW.CHI_VOCAB_P2_QUESTIONS
  ),
  eng: [].concat(engW.ENG_CORE, engW.ENG_EX, engW.ENG_LEGACY_QS),
  gs:  [].concat(gsW.GS_CORE_BANK, gsW.GS_EX_BANK, gsW.GS_LEGACY_BANK),
  math:[].concat(mathW.MATH_BANK, mathW.MATH_EX_HK_BANK, mathW.MATH_EX_PEP_BANK, mathW.MATH_HK_P5A_BANK)
};

for (const [subj, list] of Object.entries(banks)) {
  test(`p0:validate:${subj} (0 errors, 100% metadata)`, () => {
    const rep = gov.validateQuestionBank(list, subj, subj === 'gs' ? { svgs: gsW.GS_SVGS } : {});
    assert.strictEqual(rep.errorCount, 0, `${subj} errors: ${JSON.stringify(rep.errors.slice(0, 3))}`);
    assert.strictEqual(rep.normalized.length, list.length);
    for (const q of rep.normalized) {
      assert(q.subject === subj && (q.grade === 'P5' || q.grade === 'P6') && q.unitCode && q.knowledgePoint && q.cognitiveLevel && q.difficulty && q.estimatedTimeSec > 0 && Array.isArray(q.tags) && q.tags.length >= 3 && q.version);
    }
  });
  test(`p0:coverageMatrix:${subj}`, () => {
    const m = gov.buildCoverageMatrix(list, subj);
    assert.strictEqual(m.total, list.length);
    assert.strictEqual(m.gaps.zeroCoverage.length, 0, `${subj} zeroCoverage: ${JSON.stringify(m.gaps.zeroCoverage)}`);
  });
}

test('p0:eng_ex P5B items accurately tagged as term=2 & p5b_ext', () => {
  const p5b = engW.ENG_EX.filter(q => /^ex-g[1-6]$/.test(q.id));
  assert.strictEqual(p5b.length, 6);
  p5b.forEach(q => {
    assert.strictEqual(q.term, 2);
    assert.strictEqual(q.curriculumScope, 'p5b_ext');
    assert.strictEqual(q.outOfP5ACore, true);
  });
});

test('p0:dictation banks valid', () => {
  assert.strictEqual(gov.validateDictationBank(dictW.CHI_DICTATION_LESSONS, 'chi_dictation').ok, true);
  assert.strictEqual(gov.validateDictationBank(dictW.DICTATION_LESSONS, 'eng_dictation').ok, true);
});

test('p0:dynamic generators valid & aligned', () => {
  assert.strictEqual(gov.validateQuestionBank(['U1','U2','U3','U4','U5','U6'].map(u => chiW.generateChiQuestion(u, 'L2')), 'chi').errorCount, 0);
  assert.strictEqual(gov.validateQuestionBank(['Ch1','Ch2','Ch3','Ch4','Ch5','Ch6'].map(u => engW.generateEngQuestion(u, 'L2')), 'eng').errorCount, 0);
  assert.strictEqual(gov.validateQuestionBank(gsW.GS_GEN.generateForUnits(['U1','U2','U3','U4'], 8), 'gs').errorCount, 0);
  const mDyn = mathW.MATH_GEN.generateForUnits(['U1','U2','U3','U4','U5','U6'], 12);
  assert.strictEqual(gov.validateQuestionBank(mDyn, 'math').errorCount, 0);
  assert(mDyn.every(q => q.type !== 'DEC'));
});

test('p0:negative checks catch broken items strictly', () => {
  const bad1 = gov.validateQuestion({ id: 'B1', unit: 'Ch1', type: 'mc', level: 'L1', prompt: 'Q?', options: ['A','B'], answer: 'A', explain: [] }, 'eng');
  assert.strictEqual(bad1.ok, false);
  const bad2 = gov.validateQuestion({ id: 'B2', unit: 'U1', type: 'MC', diff: 'L1', prompt: 'Q?', answer: '3', errorHint: 'ok' }, 'math');
  assert.strictEqual(bad2.ok, false);
  const bad3 = gov.validateQuestion({ id: 'B3', unit: 'U1', type: 'MC', diff: 'L9', prompt: 'Q?', options: ['A. 1','B. 2'], answer: 'A', errorHint: '答案是 B' }, 'math');
  assert(bad3.errors.some(e => e.code === 'INVALID_DIFFICULTY'));
  assert(bad3.errors.some(e => e.code === 'EXPLAIN_ANSWER_CONFLICT'));
});

test('p0:content safety blocks profanity & allows Macau P5 whitelist', () => {
  assert.strictEqual(gov.checkContentSafety('你這個笨蛋').safe, false);
  assert.strictEqual(gov.checkContentSafety('Shut up now').safe, false);
  assert.strictEqual(gov.checkContentSafety('媽媽的外套、陰囊保護睪丸、過濾血液中的廢物、死火山').safe, true);
  const mixed = gov.checkContentSafety('媽媽的愛不是垃圾學生能懂的');
  assert.strictEqual(mixed.safe, false);
  assert(mixed.cleaned.includes('媽媽的') && !mixed.cleaned.includes('垃圾學生'));
});

console.log('=== 3. P1 難度校準、SM-2、自適應選題、錯題歸類與公平里程碑 ===');
test('p1:difficulty calibration spreads ENG L2 clustering & respects attempts>=3', () => {
  const engCal = learn.calibrateBank(gov.normalizeBank(banks.eng, 'eng'), 'eng');
  const dist = { L1: 0, L2: 0, L3: 0 };
  engCal.forEach(q => dist[q.calibratedDifficulty]++);
  assert(dist.L2 / engCal.length < 0.65 && dist.L1 >= 80 && dist.L3 >= 40, JSON.stringify(dist));
  const m0 = gov.normalizeQuestion(banks.math[0], 'math');
  assert.strictEqual(learn.calibrateDifficulty(m0, 'math', { attempts: 2, correct: 0 }).factors.historyAdj, 0);
  assert.strictEqual(learn.calibrateDifficulty(m0, 'math', { attempts: 5, correct: 1 }).factors.historyAdj, 12);
});

test('p1:SM-2 schedule intervals & 60s anti-spam cooldown', () => {
  const t = 1700000000000;
  const w = learn.computeNextSm2(null, { subject: 'math', id: 'T1', correct: false, now: t });
  assert.strictEqual(w.repetitions, 0);
  assert.strictEqual(w.nextReviewAt, t);
  const r1 = learn.computeNextSm2(w, { subject: 'math', id: 'T1', correct: true, usedHint: false, now: t + 120000 });
  assert.strictEqual(r1.intervalDays, 1);
  const spam = learn.computeNextSm2(r1, { subject: 'math', id: 'T1', correct: true, usedHint: false, now: t + 140000 });
  assert.strictEqual(spam.cooldownSkipped, true);
  assert.strictEqual(spam.intervalDays, 1);
  const r2 = learn.computeNextSm2(r1, { subject: 'math', id: 'T1', correct: true, usedHint: false, now: t + 86400000 * 1.2 });
  assert.strictEqual(r2.intervalDays, 6);
});

test('p1:adaptive selection prioritizes weak/due, excludes outOfP5ACore & duplicates, warm-up first', () => {
  const engCal = learn.calibrateBank(gov.normalizeBank(banks.eng, 'eng'), 'eng');
  const target = engCal.find(q => q.unit === 'Ch1' && !q.outOfP5ACore && !q.duplicateOf);
  const res = learn.selectAdaptiveQuestions(engCal, {
    subject: 'eng', count: 10, mistakeIds: [target.id], dueReviews: [{ id: target.id }], seed: 7
  });
  assert.strictEqual(res.questions.length, 10);
  assert(res.questions.some(q => q.id === target.id));
  assert(res.questions.every(q => !q.outOfP5ACore && !q.duplicateOf));
  assert(res.questions[0]._calDiff !== 'L3');
});

test('p1:mistake categorization & explainable learning path', () => {
  const cat = learn.categorizeMistakes([
    { q: banks.math[0], wrongCount: 2, reason: 'calc' },
    { q: banks.math[40], wrongCount: 1, reason: 'concept' }
  ], 'math');
  assert.strictEqual(cat.total, 2);
  assert(cat.clusters.every(c => c.knowledgePoint && c.practiceAdvice.length > 8));
  const lp = learn.buildLearningPath({ subject: 'math', bank: banks.math, unitStats: { U2: { right: 1, total: 5 } }, mistakeEntries: [{ q: banks.math[40], wrongCount: 2 }] });
  assert(lp.recommendations.length >= 1 && lp.recommendations.every(r => r.reason.length > 10));
});

test('p1:fair milestones rate-limit spam & never reward pure speed', () => {
  const t = 1700200000000;
  assert.strictEqual(learn.recordAttempt({ subject: 'chi', id: 'C1-01', unitCode: 'U1', knowledgePoint: '課文與文體理解', correct: true, now: t }).accepted, true);
  assert.strictEqual(learn.recordAttempt({ subject: 'chi', id: 'C1-01', unitCode: 'U1', knowledgePoint: '課文與文體理解', correct: true, now: t + 500 }).accepted, false);
  const ms = learn.computeFairMilestones();
  assert(ms.badges.every(b => !/速答|最快|speed/i.test(b.title)));
});

console.log('=== 4. P2 版本遷移與本地環形日誌 ===');
test('p2:state migrator migrates renamed IDs, merges mistakes, converts DEC->RND, survives bad JSON', () => {
  const storeData = {
    eng_review_platform_v1: JSON.stringify({
      seenIds: ['lg-tm-fill-paid', 'c4-t2'],
      mistakes: {
        'lg-tm-fill-paid': { q: { id: 'lg-tm-fill-paid' }, streak: 1, wrongCount: 2, reason: 'concept' },
        'c4-t2': { q: { id: 'c4-t2' }, streak: 0, wrongCount: 1, reason: '' }
      }
    }),
    math_review_dyn_mistakes_v1: JSON.stringify([
      { id: 'D1', type: 'DEC', strictZeros: true },
      { id: 'D2', type: 'DEC', strictZeros: false }
    ]),
    chi_review_platform_v1: '{corrupted json'
  };
  const mockStorage = {
    getItem: (k) => (Object.prototype.hasOwnProperty.call(storeData, k) ? storeData[k] : null),
    setItem: (k, v) => { storeData[k] = String(v); }
  };
  const r = migrator.migrateAllStates(mockStorage);
  assert.strictEqual(r.ok, true);
  const eng = JSON.parse(storeData.eng_review_platform_v1);
  assert.deepStrictEqual(eng.seenIds, ['c4-t2']);
  assert.strictEqual(eng.mistakes['lg-tm-fill-paid'], undefined);
  assert.strictEqual(eng.mistakes['c4-t2'].wrongCount, 3);
  assert.strictEqual(eng.mistakes['c4-t2'].streak, 1);
  const mDyn = JSON.parse(storeData.math_review_dyn_mistakes_v1);
  assert.strictEqual(mDyn[0].type, 'RND');
  assert.strictEqual(mDyn[1].type, 'CAL');
  // Corrupted JSON left intact (not wiped)
  assert.strictEqual(storeData.chi_review_platform_v1, '{corrupted json');
  // Idempotent second run
  const r2 = migrator.migrateAllStates(mockStorage);
  assert.strictEqual(r2.migratedKeys.length, 0);
});

test('p2:local ring-buffer logger caps at 50 entries & safeCall degrades gracefully', () => {
  logger.clear();
  for (let i = 1; i <= 65; i++) logger.log('test', `msg-${i}`);
  const entries = logger.getEntries();
  assert.strictEqual(entries.length, logger.MAX_ENTRIES);
  assert.strictEqual(entries[0].message, 'msg-16');
  assert.strictEqual(entries[entries.length - 1].message, 'msg-65');
  const fallback = logger.safeCall('speech', () => { throw new Error('no speech'); }, 'fallback');
  assert.strictEqual(fallback, 'fallback');
  assert.strictEqual(typeof logger.upload, 'undefined');
  assert.strictEqual(typeof logger.export, 'undefined');
});

console.log('=== 5. 前三批核心回歸檢查 ===');
test('regression:StudyGrading math/chinese/english rules intact', () => {
  const grW = loadSandbox([path.join(ROOT, 'js', 'grading-utils.js')]);
  const G = grW.StudyGrading;
  assert.strictEqual(G.checkMathAnswer('3 / 4', '3/4', []).ok, true);
  assert.strictEqual(G.checkMathAnswer('2/4', '1/2', [], { needsSimplify: true }).ok, false);
  assert.strictEqual(G.checkMathAnswer('3.5', '3.50', [], { strictZeros: true }).ok, false);
  assert.strictEqual(G.checkMathAnswer('3.50', '3.50', [], { strictZeros: true }).ok, true);
  assert.strictEqual(G.normalizeChineseAnswer('　「你好」！ '), '你好');
  assert.strictEqual(G.expandEngContractions("don't"), 'do not');
});

test('regression:no showConfirm crash, no plaintext PIN leak, no Chinese in eng_gen.js', () => {
  const gsHtml = fs.readFileSync(path.join(ROOT, 'gs.html'), 'utf8');
  assert(!/\bshowConfirm\s*\(/.test(gsHtml), 'showConfirm still present in gs.html');
  const chiDict = fs.readFileSync(path.join(ROOT, 'chi_dictation.html'), 'utf8');
  assert(!/目前密碼：\$\{state\.parentPin\}/.test(chiDict), 'Plaintext PIN leaked in chi_dictation.html');
  const engGen = fs.readFileSync(path.join(ROOT, 'data', 'eng_gen.js'), 'utf8');
  // Ignore leading comments
  const engGenCode = engGen.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*/g, '');
  assert(!/[\u4e00-\u9fff]/.test(engGenCode), 'Chinese text found in eng_gen.js runtime output');
});

test('feature:StudyCountdown local midnight diff, scope, helpers, CRUD, clearExpired & PIN', () => {
  const cd = require(path.join(ROOT, 'js', 'exam-countdown.js'));
  const ref = new Date(2027, 0, 10, 23, 55, 0); // 2027-01-10 (日) 23:55 local
  const c0 = cd.calcCountdown('2027-01-10', ref);
  const c1 = cd.calcCountdown('2027-01-11', ref);
  const c3 = cd.calcCountdown('2027-01-13', ref);
  const c4 = cd.calcCountdown('2027-01-14', ref);
  const c5 = cd.calcCountdown('2027-01-15', ref);
  const c10 = cd.calcCountdown('2027-01-20', ref);
  const cPast = cd.calcCountdown('2027-01-09', ref);
  assert.strictEqual(c0.statusText, '今天');
  assert.strictEqual(c0.urgency, 'urgent');
  assert.strictEqual(c0.encourage, '今日上場，發揮平日水準');
  assert.strictEqual(c0.progressPct, 100);
  assert.strictEqual(c1.statusText, '明天');
  assert.strictEqual(c1.urgency, 'urgent');
  assert.strictEqual(c1.encourage, '明天上場，今晚早點休息');
  assert.strictEqual(c1.monthLabel, '1月');
  assert.strictEqual(c1.dateWithWeekday, '1/11（一）');
  assert.strictEqual(c3.urgency, 'urgent');
  assert.strictEqual(c3.encourage, '最後衝刺，重點複習錯題');
  assert.strictEqual(c4.urgency, 'soon');
  assert.strictEqual(c5.statusText, '還有 5 天');
  assert.strictEqual(c5.urgency, 'soon');
  assert.strictEqual(c5.encourage, '進入備戰期，每天練一點');
  assert.strictEqual(c5.progressPct, 64);
  assert.strictEqual(c10.urgency, 'calm');
  assert.strictEqual(c10.encourage, '時間充裕，按步穩健溫習');
  assert.strictEqual(cd.calcCountdown('2027-01-30', ref).progressPct, 10);
  assert.strictEqual(cPast.statusText, '已結束');
  assert.strictEqual(cd.formatDisplayTitle({ sectionId: 'chi_dictation', type: '默書', title: '' }), '中文科默書');
  assert.strictEqual(cd.formatDisplayTitle({ sectionId: 'math_review', type: '測驗', title: '' }), '數學科測驗');
  assert.strictEqual(cd.verifyPin('1234'), true);
  assert.strictEqual(cd.verifyPin('0000'), false);
  // Backward compatibility: legacy record without scope defaults to ''
  cd.save([{ id: 'legacy1', sectionId: 'gs_review', type: '測驗', title: '舊紀錄', date: '2027-01-16' }]);
  assert.strictEqual(cd.load()[0].scope, '');
  cd.save([]);
  const longScope = '  ' + '範'.repeat(150) + '  ';
  const a = cd.add({ sectionId: 'math_review', type: '測驗', title: '', date: '2027-01-15', scope: longScope });
  assert.strictEqual(a.scope.length, 120);
  const b = cd.add({ sectionId: 'math_review', type: '考試', title: '數學大考', date: '2027-01-11', scope: 'U1–U6 核心題' });
  const c = cd.add({ sectionId: 'chi_review', type: '默書', title: '', date: '2027-01-08' });
  assert(a && b && c);
  const nearest = cd.getNearestForSection('math_review', ref);
  assert.strictEqual(nearest.id, b.id);
  assert.strictEqual(nearest.scope, 'U1–U6 核心題');
  assert.strictEqual(cd.formatMiniLabel(nearest, ref), '明天考試');
  assert.strictEqual(cd.clearExpired(ref), 1);
  assert.strictEqual(cd.load().length, 2);
  cd.update(a.id, { title: '單元二測驗', scope: 'U2 小數乘除' });
  const updatedA = cd.load().find(x => x.id === a.id);
  assert.strictEqual(updatedA.title, '單元二測驗');
  assert.strictEqual(updatedA.scope, 'U2 小數乘除');
  assert.strictEqual(cd.remove(b.id), true);
  cd.save([]);
});

console.log(`\nSUMMARY: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
