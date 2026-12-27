/* 小五學生學習平台 — P1 難度校準、自適應選題、錯題自動歸類、SM-2 間隔重複與公平里程碑引擎
 * 純前端零依賴，相容瀏覽器（window.StudyLearning）與 Node.js（module.exports）。
 * 降級保護：localStorage / IndexedDB 不可用時自動切換記憶體模式，絕不崩潰。
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.StudyLearning = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (root) {
  'use strict';

  const LEARNING_VERSION = '4.1.0-p1';
  const SM2_STORAGE_KEY = 'study_sm2_schedule_v1';
  const FAIR_STATS_KEY = 'study_fair_progress_v1';
  const DAY_MS = 86400000;
  const MIN_REPEAT_ADVANCE_MS = 60 * 1000; // 同題 60 秒內重複答對不重複推進 SM-2 間隔（防刷題）
  const MIN_SUBMISSION_GAP_MS = 2500;      // 2.5 秒內同題重複提交防抖

  // 記憶體降級儲存（當瀏覽器隱私模式或 Node 無 localStorage 時啟用）
  const memoryStore = new Map();

  function safeGetItem(key) {
    try {
      if (root && root.localStorage) {
        return root.localStorage.getItem(key);
      }
    } catch (e) {}
    return memoryStore.has(key) ? memoryStore.get(key) : null;
  }

  function safeSetItem(key, val) {
    try {
      if (root && root.localStorage) {
        root.localStorage.setItem(key, val);
        return true;
      }
    } catch (e) {}
    memoryStore.set(key, val);
    return false;
  }

  function safeLoadJSON(key, fallback) {
    try {
      const raw = safeGetItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSaveJSON(key, obj) {
    try {
      return safeSetItem(key, JSON.stringify(obj));
    } catch (e) {
      return false;
    }
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function todayStr(nowMs) {
    const d = new Date(nowMs || Date.now());
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getGov() {
    if (root && root.StudyGovernance) return root.StudyGovernance;
    if (typeof require === 'function') {
      try { return require('./content-governance.js'); } catch (e) {}
    }
    return null;
  }

  /* ==================== 1. 規則式多維度難度校準 ==================== */
  function calcDistractorSimilarity(q) {
    if (!Array.isArray(q.options) || q.options.length < 2) return 0;
    const texts = q.options.map(o =>
      String(typeof o === 'object' ? (o.text ?? o.label ?? o.value ?? '') : o)
        .replace(/^[A-F][.、\s]+/i, '')
        .trim()
        .toLowerCase()
    ).filter(Boolean);
    if (texts.length < 2) return 0;

    // 計算選項間平均字元重疊度（Jaccard bigram）＋長度接近度
    const bigrams = (s) => {
      const set = new Set();
      if (s.length <= 2) { set.add(s); return set; }
      for (let i = 0; i < s.length - 1; i++) set.add(s.slice(i, i + 2));
      return set;
    };
    const sets = texts.map(bigrams);
    let pairSum = 0;
    let pairs = 0;
    for (let i = 0; i < sets.length; i++) {
      for (let j = i + 1; j < sets.length; j++) {
        let inter = 0;
        sets[i].forEach(bg => { if (sets[j].has(bg)) inter++; });
        const union = sets[i].size + sets[j].size - inter;
        const jac = union > 0 ? inter / union : 0;
        const lenSim = 1 - Math.abs(texts[i].length - texts[j].length) / Math.max(texts[i].length, texts[j].length, 1);
        pairSum += (jac * 0.65 + lenSim * 0.35);
        pairs++;
      }
    }
    return pairs > 0 ? clamp(pairSum / pairs, 0, 1) : 0;
  }

  function countStepsAndBlanks(q) {
    const t = String(q.type || '').toUpperCase();
    let steps = 1;
    if (Array.isArray(q.blanks) && q.blanks.length > 1) steps = Math.max(steps, q.blanks.length);
    if (Array.isArray(q.answers) && q.answers.length > 1) steps = Math.max(steps, q.answers.length);
    if (Array.isArray(q.statements) && q.statements.length > 1) steps = Math.max(steps, q.statements.length);
    if (Array.isArray(q.steps) && q.steps.length > 2) steps = Math.max(steps, Math.ceil(q.steps.length / 2));
    if (Array.isArray(q.items) && q.items.length > 3) steps = Math.max(steps, Math.ceil(q.items.length / 3));
    if (Array.isArray(q.pairs) && q.pairs.length > 2) steps = Math.max(steps, Math.ceil(q.pairs.length / 2));
    if (Array.isArray(q.words) && q.words.length >= 7) steps = Math.max(steps, 3);
    else if (Array.isArray(q.words) && q.words.length >= 5) steps = Math.max(steps, 2);

    const prompt = String(q.prompt || '');
    // 數學多步運算符號偵測
    const ops = (prompt.match(/[＋+－\-×\*÷\/=]/g) || []).length;
    if (ops >= 3) steps = Math.max(steps, 3);
    else if (ops === 2) steps = Math.max(steps, 2);

    if (['PR', 'TF_FIX', 'REWRITE', 'WP', 'SA', 'NONCONT', 'IO', 'ORDER', 'DG'].includes(t)) {
      steps = Math.max(steps, 2);
    }
    if (q.strictZeros || q.needsSimplify || q.outOfP5ACore) {
      steps = Math.max(steps, 3);
    }
    return clamp(steps, 1, 5);
  }

  function calcReadingLoad(q, subject) {
    const prompt = String(q.prompt || '') + ' ' + String(q.statement || '') + (Array.isArray(q.tokens) ? ' ' + q.tokens.join(' ') : '');
    const len = prompt.trim().length;
    let load = 0;
    if (subject === 'eng') {
      const words = prompt.trim().split(/\s+/).filter(Boolean).length;
      if (words >= 28) load = 20;
      else if (words >= 16) load = 12;
      else if (words >= 10) load = 6;
    } else {
      if (len >= 95) load = 20;
      else if (len >= 55) load = 12;
      else if (len >= 28) load = 6;
    }
    if (q.passage || q.passageId) load = Math.min(24, load + 8);
    return load;
  }

  /**
   * 規則式多維度難度校準（嚴禁只以速度或單一正確率判定）
   * 維度：認知層級 (0-32) + 步驟/空數 (0-26) + 干擾項與易錯陷阱 (0-18) + 閱讀負荷 (0-24) + 歷史作答微調 (-12..+12)
   */
  function calibrateDifficulty(rawQ, subject, historyStats) {
    const gov = getGov();
    const q = (gov && !rawQ.cognitiveLevel) ? gov.normalizeQuestion(rawQ, subject) : rawQ;
    const t = String(q.type || '').toUpperCase();
    const promptAll = `${q.prompt || ''} ${q.statement || ''} ${q.explain || q.errorHint || ''}`;

    // 1) 認知層級分數（10 / 20 / 30 / 42）
    const cogMap = { '記憶': 10, '理解': 20, '應用': 30, '分析': 42 };
    let cognitiveScore = cogMap[q.cognitiveLevel] || 20;
    if (['PR', 'TF_FIX', 'REWRITE', 'SA', 'NONCONT', 'ORDER'].includes(t)) cognitiveScore = Math.max(cognitiveScore, 34);
    if (t === 'RW') cognitiveScore = Math.max(cognitiveScore, 30);
    if (t === 'MC' && !q.passage && !q.passageId && !/not|wrong|incorrect|錯誤|不符|下列哪一項.*錯/i.test(promptAll)) {
      // 單純基礎短句 MC 適度歸類為基礎辨識（拉開英文過度集中在 L2 的分佈）
      if (subject === 'eng' && String(q.prompt || '').split(/\s+/).length <= 13) {
        cognitiveScore = Math.min(cognitiveScore, 14);
      }
    }

    // 2) 步驟數與作答結構複雜度（6..30）
    const steps = countStepsAndBlanks(q);
    const stepsScore = Math.min(30, steps * 6);

    // 3) 干擾項相似度與高頻易錯陷阱（0..20）
    const sim = calcDistractorSimilarity(q);
    let distractorScore = Math.round(sim * 12);
    const trapPattern = /易錯|陷阱|偷換|保留末尾|最簡|借位|搬家|its\b.*it's|who's.*whose|badly|hardly|fastly|只要.*只有|對比.*襯托|不是|錯誤|不正確|incorrect|wrong/i;
    if (trapPattern.test(promptAll)) distractorScore += 6;
    if (q.strictZeros || q.needsSimplify || q.outOfP5ACore) distractorScore += 6;
    distractorScore = clamp(distractorScore, 0, 20);

    // 4) 閱讀負荷（0..20）
    const readingLoad = calcReadingLoad(q, subject);

    // 5) 歷史作答調整（僅在樣本 >= 3 時作輔助修正，最多 ±12 分，絕不取代題目結構規則）
    let historyAdj = 0;
    if (historyStats && typeof historyStats.attempts === 'number' && historyStats.attempts >= 3) {
      const acc = clamp((historyStats.correct || 0) / historyStats.attempts, 0, 1);
      if (acc < 0.45) historyAdj = 12;
      else if (acc < 0.65) historyAdj = 6;
      else if (acc > 0.90) historyAdj = -8;
      else if (acc > 0.80) historyAdj = -4;
    }

    // 結合原題教研錨點（避免無故大幅漂移，同時修正單一難度過度堆疊）
    const origDiff = q.difficulty || q.diff || q.level || 'L2';
    const origAnchor = origDiff === 'L3' ? 10 : (origDiff === 'L1' ? -6 : 0);
    const rawScore = clamp(cognitiveScore + stepsScore + distractorScore + readingLoad + origAnchor + historyAdj, 0, 100);

    let calibrated = 'L2';
    if (rawScore < 32) calibrated = 'L1';
    else if (rawScore >= 56) calibrated = 'L3';
    else calibrated = 'L2';

    // 若原標為 L1 且為純基礎回憶題，不輕易跳至 L3；原標為 L3 則至少維持 L2
    if (origDiff === 'L1' && calibrated === 'L3' && !q.outOfP5ACore && historyAdj <= 0) calibrated = 'L2';
    if (origDiff === 'L3' && calibrated === 'L1' && historyAdj >= 0) calibrated = 'L2';

    return {
      originalDifficulty: origDiff,
      calibratedDifficulty: calibrated,
      difficultyScore: rawScore,
      factors: {
        cognitive: cognitiveScore,
        steps,
        stepsScore,
        distractorSim: Number(sim.toFixed(2)),
        distractorScore,
        readingLoad,
        historyAdj
      },
      rationale: `認知(${q.cognitiveLevel || '理解'})・步驟(${steps})・干擾/陷阱(${distractorScore})・閱讀負荷(${readingLoad})`
    };
  }

  function calibrateBank(list, subject, opts) {
    if (!Array.isArray(list)) return [];
    const historyMap = (opts && opts.historyMap) || {};
    const mutate = Boolean(opts && opts.mutate);
    return list.map(q => {
      const res = calibrateDifficulty(q, subject, historyMap[q.id]);
      if (mutate && q && typeof q === 'object') {
        q.calibratedDifficulty = res.calibratedDifficulty;
        q.difficultyScore = res.difficultyScore;
        q.difficultyFactors = res.factors;
        q.difficultyRationale = res.rationale;
        return q;
      }
      return Object.assign({}, q, {
        calibratedDifficulty: res.calibratedDifficulty,
        difficultyScore: res.difficultyScore,
        difficultyFactors: res.factors,
        difficultyRationale: res.rationale
      });
    });
  }

  /* ==================== 2. 簡化 SM-2 間隔重複排程（純前端） ==================== */
  function loadSm2Store() {
    const data = safeLoadJSON(SM2_STORAGE_KEY, { version: 1, items: {} });
    if (!data.items || typeof data.items !== 'object') data.items = {};
    return data;
  }

  function saveSm2Store(store) {
    store.version = 1;
    safeSaveJSON(SM2_STORAGE_KEY, store);
  }

  function sm2Key(subject, id) {
    return `${subject}::${id}`;
  }

  /**
   * 簡化 SM-2 更新規則（不以速度評分，防同場 60 秒內連刷推進間隔）
   * @param {Object} prev 現有排程紀錄（可空）
   * @param {Object} attempt { subject, id, unitCode, knowledgePoint, difficulty, type, correct, usedHint, now }
   */
  function computeNextSm2(prev, attempt) {
    const now = typeof attempt.now === 'number' ? attempt.now : Date.now();
    const correct = Boolean(attempt.correct);
    const usedHint = Boolean(attempt.usedHint);
    const base = prev ? Object.assign({}, prev) : {
      id: attempt.id,
      subject: attempt.subject,
      unitCode: attempt.unitCode || '',
      knowledgePoint: attempt.knowledgePoint || '',
      difficulty: attempt.difficulty || 'L2',
      type: attempt.type || '',
      easeFactor: 2.5,
      intervalDays: 0,
      repetitions: 0,
      wrongCount: 0,
      correctCount: 0,
      lastReviewedAt: 0,
      nextReviewAt: now,
      lastResult: null
    };

    // 更新最新 metadata
    if (attempt.unitCode) base.unitCode = attempt.unitCode;
    if (attempt.knowledgePoint) base.knowledgePoint = attempt.knowledgePoint;
    if (attempt.difficulty) base.difficulty = attempt.difficulty;
    if (attempt.type) base.type = attempt.type;

    // 合法邊界清理（防手動改壞 localStorage）
    base.easeFactor = clamp(Number(base.easeFactor) || 2.5, 1.3, 3.0);
    base.intervalDays = clamp(Number(base.intervalDays) || 0, 0, 180);
    base.repetitions = clamp(Number(base.repetitions) || 0, 0, 50);
    base.wrongCount = clamp(Number(base.wrongCount) || 0, 0, 999);
    base.correctCount = clamp(Number(base.correctCount) || 0, 0, 999);

    if (!correct) {
      base.repetitions = 0;
      base.intervalDays = 1;
      base.easeFactor = Number(clamp(base.easeFactor - 0.2, 1.3, 3.0).toFixed(2));
      base.wrongCount += 1;
      base.lastReviewedAt = now;
      // 答錯立即可複習（標記為到期，或最晚 12 小時內應複習）
      base.nextReviewAt = now;
      base.lastResult = 'wrong';
      base.cooldownSkipped = false;
      return base;
    }

    // 答對：檢查是否在 60 秒冷卻窗內連刷同一題（避免 5 秒內刷滿 SM-2 間隔）
    if (base.lastResult === 'correct' && base.lastReviewedAt > 0 && (now - base.lastReviewedAt) < MIN_REPEAT_ADVANCE_MS) {
      base.cooldownSkipped = true;
      return base;
    }

    // SM-2 品質分：獨立答對 q=4（連續掌握 q=5），使用提示答對 q=3
    const quality = usedHint ? 3 : (base.repetitions >= 2 ? 5 : 4);
    const efDelta = 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02);
    base.easeFactor = Number(clamp(base.easeFactor + efDelta, 1.3, 3.0).toFixed(2));

    if (base.repetitions === 0) {
      base.intervalDays = 1;
    } else if (base.repetitions === 1) {
      base.intervalDays = 6;
    } else {
      base.intervalDays = clamp(Math.round(base.intervalDays * base.easeFactor), 1, 180);
    }
    base.repetitions += 1;
    base.correctCount += 1;
    base.lastReviewedAt = now;
    base.nextReviewAt = now + base.intervalDays * DAY_MS;
    base.lastResult = 'correct';
    base.cooldownSkipped = false;
    return base;
  }

  function scheduleReview(attempt) {
    if (!attempt || !attempt.subject || !attempt.id) return null;
    const store = loadSm2Store();
    const key = sm2Key(attempt.subject, attempt.id);
    const updated = computeNextSm2(store.items[key], attempt);
    store.items[key] = updated;
    saveSm2Store(store);
    return updated;
  }

  function getDueReviews(subject, nowMs) {
    const now = typeof nowMs === 'number' ? nowMs : Date.now();
    const store = loadSm2Store();
    const out = [];
    for (const item of Object.values(store.items)) {
      if (!item || (subject && item.subject !== subject)) continue;
      const isDue = (item.nextReviewAt || 0) <= now;
      if (isDue && (item.wrongCount > 0 || item.lastResult === 'wrong' || item.repetitions > 0)) {
        const overdueDays = Math.max(0, (now - (item.nextReviewAt || now)) / DAY_MS);
        out.push(Object.assign({}, item, { overdueDays: Number(overdueDays.toFixed(2)) }));
      }
    }
    // 最久逾期、錯題次數最多者優先
    out.sort((a, b) => (b.overdueDays - a.overdueDays) || (b.wrongCount - a.wrongCount));
    return out;
  }

  function getSubjectSm2Map(subject) {
    const store = loadSm2Store();
    const out = {};
    for (const item of Object.values(store.items)) {
      if (item && item.subject === subject) out[item.id] = item;
    }
    return out;
  }

  /* ==================== 3. 公平性審計與成長型里程碑（不獎勵速度、防刷題、防篡改） ==================== */
  function loadFairProgress() {
    const fallback = {
      version: 1,
      activeDays: [],
      masteredIds: {},     // { subject: [id, ...] }
      reviewedMistakes: 0, // 透過錯題複習答對次數（受冷卻保護）
      kpPracticed: {},     // { subject: [kp, ...] }
      lastSubmission: {}   // { 'subj::id': ts }
    };
    const raw = safeLoadJSON(FAIR_STATS_KEY, fallback);
    // 審計與邊界清洗（防止手動篡改 localStorage 造成異常數據）
    const now = Date.now();
    const clean = {
      version: 1,
      activeDays: Array.isArray(raw.activeDays)
        ? Array.from(new Set(raw.activeDays.filter(d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)))).slice(-365)
        : [],
      masteredIds: (raw.masteredIds && typeof raw.masteredIds === 'object') ? raw.masteredIds : {},
      reviewedMistakes: clamp(Math.floor(Number(raw.reviewedMistakes) || 0), 0, 50000),
      kpPracticed: (raw.kpPracticed && typeof raw.kpPracticed === 'object') ? raw.kpPracticed : {},
      lastSubmission: (raw.lastSubmission && typeof raw.lastSubmission === 'object') ? raw.lastSubmission : {}
    };
    // 清理未來時間戳
    for (const [k, ts] of Object.entries(clean.lastSubmission)) {
      if (typeof ts !== 'number' || ts > now + 300000 || ts < 0) delete clean.lastSubmission[k];
    }
    return clean;
  }

  function recordAttempt(attempt) {
    if (!attempt || !attempt.subject || !attempt.id) return { accepted: false, reason: 'invalid_attempt' };
    const now = typeof attempt.now === 'number' ? attempt.now : Date.now();
    const fair = loadFairProgress();
    const k = sm2Key(attempt.subject, attempt.id);
    const prevTs = fair.lastSubmission[k] || 0;

    // 2.5 秒防抖：防連點刷分
    if (prevTs > 0 && (now - prevTs) < MIN_SUBMISSION_GAP_MS) {
      return { accepted: false, reason: 'rate_limited' };
    }
    fair.lastSubmission[k] = now;

    // 記錄學習日曆天（跨日複習不看速度）
    const day = todayStr(now);
    if (!fair.activeDays.includes(day)) fair.activeDays.push(day);

    // 記錄探索知識點
    if (attempt.knowledgePoint) {
      const kpList = Array.isArray(fair.kpPracticed[attempt.subject]) ? fair.kpPracticed[attempt.subject] : [];
      if (!kpList.includes(attempt.knowledgePoint)) {
        kpList.push(attempt.knowledgePoint);
        fair.kpPracticed[attempt.subject] = kpList;
      }
    }

    // 更新 SM-2 排程
    const sm2 = scheduleReview(Object.assign({}, attempt, { now }));

    // 只有真正答對且非 60 秒內重複刷同一題時，才累計掌握題與錯題攻克
    if (attempt.correct && sm2 && !sm2.cooldownSkipped) {
      const mList = Array.isArray(fair.masteredIds[attempt.subject]) ? fair.masteredIds[attempt.subject] : [];
      if (!mList.includes(attempt.id)) {
        mList.push(attempt.id);
        fair.masteredIds[attempt.subject] = mList.slice(-2000);
      }
      if (sm2.wrongCount > 0) {
        fair.reviewedMistakes += 1;
      }
    }

    safeSaveJSON(FAIR_STATS_KEY, fair);
    return { accepted: true, sm2, milestones: computeFairMilestones(fair) };
  }

  function computeFairMilestones(fairInput) {
    const fair = fairInput || loadFairProgress();
    const totalMastered = Object.values(fair.masteredIds || {}).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);
    const totalKps = Object.values(fair.kpPracticed || {}).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);
    const distinctDays = (fair.activeDays || []).length;
    const reviewedMistakes = fair.reviewedMistakes || 0;

    const badges = [
      {
        id: 'steady_explorer',
        icon: '🧭',
        title: '知識探索家',
        desc: '練習達 5 個不同知識點（鼓勵廣度，不限速度）',
        unlocked: totalKps >= 5,
        progress: `${Math.min(totalKps, 5)}/5`
      },
      {
        id: 'mistake_fixer',
        icon: '🌱',
        title: '越挫越勇',
        desc: '訂正並攻克 3 次錯題（受防連刷間隔保護）',
        unlocked: reviewedMistakes >= 3,
        progress: `${Math.min(reviewedMistakes, 3)}/3`
      },
      {
        id: 'multi_day_habit',
        icon: '📅',
        title: '溫故知新',
        desc: '累計 3 個不同日期回來溫習（間隔重複好習慣）',
        unlocked: distinctDays >= 3,
        progress: `${Math.min(distinctDays, 3)}/3`
      },
      {
        id: 'solid_mastery',
        icon: '⭐',
        title: '穩紮穩打',
        desc: '累計獨立掌握 20 道不同題目（重複刷同題不重複計次）',
        unlocked: totalMastered >= 20,
        progress: `${Math.min(totalMastered, 20)}/20`
      }
    ];
    return {
      totalMastered,
      totalKps,
      distinctDays,
      reviewedMistakes,
      badges
    };
  }

  /* ==================== 4. 錯題自動歸類（知識點 × 題型 × 難度 ＋ 為什麼錯 ＋ 練習建議） ==================== */
  const REASON_LABELS = {
    careless: '粗心看錯題目或條件',
    concept: '核心概念／文法規則未熟',
    calc: '計算步驟或拼寫書寫失誤',
    format: '漏寫單位、標點或格式未約簡'
  };

  function inferWhyWrong(q, meta) {
    const parts = [];
    if (meta && meta.reason && REASON_LABELS[meta.reason]) {
      parts.push(`標記錯因：${REASON_LABELS[meta.reason]}`);
    }
    const exp = String(q.explain || q.errorHint || '').trim();
    if (exp) {
      const brief = exp.length > 72 ? exp.slice(0, 72) + '…' : exp;
      parts.push(`關鍵解析：${brief}`);
    }
    if (!parts.length) {
      parts.push('建議重讀題幹關鍵字與條件，先用提示步驟再試一次。');
    }
    return parts.join('；');
  }

  function buildPracticeAdvice(kp, count, dueCount, avgDiff, lang) {
    if (lang === 'en') {
      if (dueCount > 0) return `${dueCount} due for review — practise these first.`;
      if (count >= 3) return `${count} mistakes in this topic — review from Basic up to ${avgDiff}.`;
      return `Review the notes and try 3 more questions on this topic.`;
    }
    if (dueCount > 0) {
      return `有 ${dueCount} 題已到複習時間，建議先重練再加練 3 題。`;
    }
    if (count >= 3) {
      return `累計 ${count} 題錯題，建議由基礎重溫再練習 ${avgDiff}。`;
    }
    return `建議重看解析，針對本知識點加練 3 題鞏固。`;
  }

  function categorizeMistakes(mistakeEntries, subject, nowMs, lang) {
    const now = typeof nowMs === 'number' ? nowMs : Date.now();
    const isEn = lang === 'en' || subject === 'eng';
    const gov = getGov();
    const sm2Map = getSubjectSm2Map(subject);
    const byKnowledgePoint = {};
    const byType = {};
    const byDifficulty = { L1: [], L2: [], L3: [] };

    const enriched = [];
    for (const entry of (mistakeEntries || [])) {
      if (!entry || !entry.q) continue;
      const q = gov ? gov.normalizeQuestion(entry.q, subject) : entry.q;
      const cal = q.calibratedDifficulty ? { calibratedDifficulty: q.calibratedDifficulty } : calibrateDifficulty(q, subject);
      const diff = cal.calibratedDifficulty || q.difficulty || 'L2';
      const kp = q.knowledgePoint || (isEn ? 'General' : '綜合知識');
      const type = q.type || 'UNKNOWN';
      const sm2 = sm2Map[q.id] || null;
      const isDue = sm2 ? (sm2.nextReviewAt <= now) : true;
      const nextReviewLabel = sm2 && !isDue
        ? (isEn ? `Review in ${Math.max(1, Math.ceil((sm2.nextReviewAt - now) / DAY_MS))}d` : `${Math.max(1, Math.ceil((sm2.nextReviewAt - now) / DAY_MS))} 天後複習`)
        : (isEn ? 'Due today' : '今日到期複習');

      const item = {
        id: q.id,
        q,
        unitCode: q.unitCode || q.unit || '',
        knowledgePoint: kp,
        type,
        difficulty: diff,
        wrongCount: entry.wrongCount || (sm2 ? sm2.wrongCount : 1),
        streak: entry.streak || 0,
        reason: entry.reason || '',
        isDue,
        nextReviewLabel,
        whyWrong: inferWhyWrong(q, entry)
      };
      enriched.push(item);

      if (!byKnowledgePoint[kp]) {
        byKnowledgePoint[kp] = {
          knowledgePoint: kp,
          unitCodes: new Set(),
          items: [],
          dueCount: 0,
          diffs: { L1: 0, L2: 0, L3: 0 },
          types: {}
        };
      }
      const g = byKnowledgePoint[kp];
      g.items.push(item);
      if (item.unitCode) g.unitCodes.add(item.unitCode);
      if (isDue) g.dueCount += 1;
      g.diffs[diff] = (g.diffs[diff] || 0) + 1;
      g.types[type] = (g.types[type] || 0) + 1;

      if (!byType[type]) byType[type] = [];
      byType[type].push(item);

      if (!byDifficulty[diff]) byDifficulty[diff] = [];
      byDifficulty[diff].push(item);
    }

    const clusters = Object.values(byKnowledgePoint).map(g => {
      const topDiff = g.diffs.L3 > 0 ? 'L3' : (g.diffs.L2 > 0 ? 'L2' : 'L1');
      return {
        knowledgePoint: g.knowledgePoint,
        unitCodes: Array.from(g.unitCodes),
        count: g.items.length,
        dueCount: g.dueCount,
        diffs: g.diffs,
        types: g.types,
        items: g.items,
        practiceAdvice: buildPracticeAdvice(g.knowledgePoint, g.items.length, g.dueCount, topDiff, isEn ? 'en' : 'zh')
      };
    }).sort((a, b) => (b.dueCount - a.dueCount) || (b.count - a.count));

    return {
      subject,
      total: enriched.length,
      dueTotal: enriched.filter(i => i.isDue).length,
      items: enriched,
      clusters,
      byType,
      byDifficulty
    };
  }

  /* ==================== 5. 自適應選題（弱項優先＋難度平滑階梯＋防連抽） ==================== */
  function selectAdaptiveQuestions(pool, opts) {
    const cfg = opts || {};
    const subject = cfg.subject || 'unknown';
    const count = Math.max(1, Number(cfg.count) || 10);
    const now = typeof cfg.now === 'number' ? cfg.now : Date.now();
    const includeOutOfScope = Boolean(cfg.includeOutOfScope);
    const targetKp = cfg.targetKnowledgePoint || '';
    const targetUnit = cfg.targetUnit || '';
    const mistakeIds = new Set(cfg.mistakeIds || []);
    const seenIds = new Set(cfg.seenIds || []);
    const weakKps = new Set(cfg.weakKnowledgePoints || []);
    const dueIds = new Set((cfg.dueReviews || getDueReviews(subject, now)).map(d => d.id));

    const gov = getGov();
    let candidates = (pool || [])
      .filter(q => q && !q.duplicateOf)
      .map(q => {
        const nq = gov ? gov.normalizeQuestion(q, subject) : q;
        const diff = nq.calibratedDifficulty || calibrateDifficulty(nq, subject).calibratedDifficulty;
        return Object.assign({}, nq, { _calDiff: diff });
      });

    if (!includeOutOfScope) {
      const inScope = candidates.filter(q => !q.outOfP5ACore);
      if (inScope.length > 0) candidates = inScope;
    }
    if (targetKp) {
      const kpMatch = candidates.filter(q => q.knowledgePoint === targetKp);
      if (kpMatch.length > 0) candidates = kpMatch;
    }
    if (targetUnit) {
      const uMatch = candidates.filter(q => q.unitCode === targetUnit || q.unit === targetUnit);
      if (uMatch.length > 0) candidates = uMatch;
    }
    if (!candidates.length) return { questions: [], summary: '目前篩選條件無可用題目。' };

    // 計算每題優先權（不以速度加權）：SM-2 到期 > 歷史錯題 > 弱項知識點 > 未做過新題
    const scored = candidates.map((q) => {
      let score = 10;
      let bucket = 'core';
      if (dueIds.has(q.id)) { score += 50; bucket = 'due_sm2'; }
      else if (mistakeIds.has(q.id)) { score += 38; bucket = 'mistake'; }
      if (weakKps.has(q.knowledgePoint)) { score += 24; if (bucket === 'core') bucket = 'weak_kp'; }
      if (!seenIds.has(q.id)) score += 12;
      // 輕微隨機打破平手（但決定性排序優先保留弱項）
      const tie = typeof cfg.seed === 'number'
        ? (((q.id.charCodeAt(0) * 31 + cfg.seed) % 97) / 97) * 4
        : Math.random() * 4;
      return { q, score: score + tie, bucket };
    });

    // 依學生整體掌握度決定目標難度配比（預設平滑階梯：L1 30%, L2 45%, L3 25%；弱項多時提高 L1/L2，防連出過難或過易）
    const hasWeakFocus = dueIds.size > 0 || mistakeIds.size > 0 || weakKps.size > 0;
    const quota = hasWeakFocus
      ? { L1: Math.ceil(count * 0.35), L2: Math.ceil(count * 0.45), L3: Math.max(1, Math.floor(count * 0.20)) }
      : { L1: Math.ceil(count * 0.25), L2: Math.ceil(count * 0.50), L3: Math.max(1, Math.floor(count * 0.25)) };

    scored.sort((a, b) => b.score - a.score);

    const picked = [];
    const used = new Set();
    const diffCount = { L1: 0, L2: 0, L3: 0 };

    // 第一輪：依配額挑選高優先題，並防止連續 3 題同難度（特別是連 3 題 L3 或連 3 題 L1）或連續同題型
    while (picked.length < count && used.size < scored.length) {
      const last1 = picked[picked.length - 1];
      const last2 = picked[picked.length - 2];
      const avoidDiff = (last1 && last2 && last1._calDiff === last2._calDiff && (last1._calDiff === 'L3' || last1._calDiff === 'L1'))
        ? last1._calDiff
        : '';
      const avoidType = last1 ? last1.type : '';

      let chosen = null;
      // 嘗試找符合配額且不連出極端難度與同題型
      for (const entry of scored) {
        if (used.has(entry.q.id)) continue;
        const d = entry.q._calDiff;
        if (avoidDiff && d === avoidDiff) continue;
        if (diffCount[d] >= quota[d]) continue;
        if (avoidType && entry.q.type === avoidType && scored.length > count * 2) continue;
        chosen = entry;
        break;
      }
      // 放寬同題型限制
      if (!chosen) {
        for (const entry of scored) {
          if (used.has(entry.q.id)) continue;
          const d = entry.q._calDiff;
          if (avoidDiff && d === avoidDiff) continue;
          if (diffCount[d] >= quota[d]) continue;
          chosen = entry;
          break;
        }
      }
      // 放寬配額但仍優先避免連 3 題極端難度
      if (!chosen) {
        for (const entry of scored) {
          if (used.has(entry.q.id)) continue;
          if (avoidDiff && entry.q._calDiff === avoidDiff) continue;
          chosen = entry;
          break;
        }
      }
      // 最終兜底
      if (!chosen) {
        chosen = scored.find(entry => !used.has(entry.q.id));
      }
      if (!chosen) break;

      used.add(chosen.q.id);
      diffCount[chosen.q._calDiff] = (diffCount[chosen.q._calDiff] || 0) + 1;
      picked.push(Object.assign({}, chosen.q, { _selectBucket: chosen.bucket }));
    }

    // 輕量平滑排序：開局前 1 題優先放 L1 或 L2 幫小五建立信心（不讓第 1 題直接撞 L3）
    if (picked.length >= 2 && picked[0]._calDiff === 'L3') {
      const warmIdx = picked.findIndex(q => q._calDiff === 'L1' || q._calDiff === 'L2');
      if (warmIdx > 0) {
        const tmp = picked[0];
        picked[0] = picked[warmIdx];
        picked[warmIdx] = tmp;
      }
    }

    const duePicked = picked.filter(q => q._selectBucket === 'due_sm2').length;
    const weakPicked = picked.filter(q => q._selectBucket === 'weak_kp' || q._selectBucket === 'mistake').length;
    const summaryParts = [];
    if (duePicked > 0) summaryParts.push(`含 ${duePicked} 題到期複習`);
    if (weakPicked > 0) summaryParts.push(`${weakPicked} 題弱項鞏固`);
    summaryParts.push(`難度配比 L1:${diffCount.L1} / L2:${diffCount.L2} / L3:${diffCount.L3}`);

    return {
      questions: picked,
      diffCount,
      duePicked,
      weakPicked,
      summary: summaryParts.join(' · ')
    };
  }

  /* ==================== 6. 可解釋學習路徑建議（結合覆蓋矩陣與弱項） ==================== */
  function buildLearningPath(opts) {
    const cfg = opts || {};
    const subject = cfg.subject || 'unknown';
    const isEn = cfg.lang === 'en' || subject === 'eng';
    const bank = Array.isArray(cfg.bank) ? cfg.bank : [];
    const unitStats = cfg.unitStats || {};
    const mistakeEntries = cfg.mistakeEntries || [];
    const now = typeof cfg.now === 'number' ? cfg.now : Date.now();
    const gov = getGov();

    const matrix = gov ? gov.buildCoverageMatrix(bank, subject) : null;
    const dueReviews = getDueReviews(subject, now);
    const categorized = categorizeMistakes(mistakeEntries, subject, now, isEn ? 'en' : 'zh');
    const recommendations = [];

    // 優先級 1：SM-2 到期複習知識點
    const dueByKp = {};
    for (const d of dueReviews) {
      const kp = d.knowledgePoint || (isEn ? 'General' : '綜合知識');
      if (!dueByKp[kp]) dueByKp[kp] = { kp, unitCode: d.unitCode, count: 0 };
      dueByKp[kp].count += 1;
    }
    const topDue = Object.values(dueByKp).sort((a, b) => b.count - a.count)[0];
    if (topDue) {
      recommendations.push({
        priority: 'due_review',
        badge: isEn ? 'Due Review' : '到期複習',
        unitCode: topDue.unitCode || '',
        knowledgePoint: topDue.kp,
        targetDifficulty: 'L1–L2',
        recommendedCount: Math.min(10, Math.max(5, topDue.count + 2)),
        reason: isEn
          ? `${topDue.count} questions in "${topDue.kp}" are due for review.`
          : `「${topDue.kp}」有 ${topDue.count} 題到期複習，先溫習效果最好。`
      });
    }

    // 優先級 2：錯題最多的弱項知識點
    const topWeakCluster = categorized.clusters.find(c => !topDue || c.knowledgePoint !== topDue.kp);
    if (topWeakCluster) {
      recommendations.push({
        priority: 'weak_kp',
        badge: isEn ? 'Focus Topic' : '弱項突破',
        unitCode: topWeakCluster.unitCodes[0] || '',
        knowledgePoint: topWeakCluster.knowledgePoint,
        targetDifficulty: topWeakCluster.count >= 3 ? 'L1–L2' : 'L2',
        recommendedCount: 8,
        reason: isEn
          ? `${topWeakCluster.count} mistakes in "${topWeakCluster.knowledgePoint}" — practise step by step.`
          : `「${topWeakCluster.knowledgePoint}」有 ${topWeakCluster.count} 題錯題，由淺入深鞏固。`
      });
    }

    // 優先級 3：單元正確率偏低（< 75% 且做過 >= 3 題）或尚未練習的核心單元
    const coreUnits = (gov && gov.SUBJECT_CONFIG[subject]) ? gov.SUBJECT_CONFIG[subject].coreUnits : [];
    const lowAccUnit = coreUnits
      .map(u => {
        const st = unitStats[u] || { ok: 0, total: 0 };
        const total = Number(st.total || st.done || 0);
        const ok = Number(st.ok || st.correct || 0);
        const acc = total > 0 ? ok / total : null;
        return { u, total, ok, acc };
      })
      .filter(x => x.total >= 3 && x.acc !== null && x.acc < 0.75)
      .sort((a, b) => a.acc - b.acc)[0];

    if (lowAccUnit && !recommendations.some(r => r.unitCode === lowAccUnit.u)) {
      const pct = Math.round(lowAccUnit.acc * 100);
      recommendations.push({
        priority: 'low_accuracy',
        badge: isEn ? 'Strengthen' : '鞏固提分',
        unitCode: lowAccUnit.u,
        knowledgePoint: '',
        targetDifficulty: 'L1–L2',
        recommendedCount: 10,
        reason: isEn
          ? `${lowAccUnit.u} accuracy is ${pct}% (${lowAccUnit.ok}/${lowAccUnit.total}) — try a guided set.`
          : `${lowAccUnit.u} 正確率 ${pct}%（${lowAccUnit.ok}/${lowAccUnit.total}），建議再鞏固一組。`
      });
    }

    // 優先級 4：尚未練習的核心單元（依覆蓋矩陣順序引導探索）
    if (recommendations.length < 3) {
      const untouched = coreUnits.find(u => {
        const st = unitStats[u];
        const total = st ? Number(st.total || st.done || 0) : 0;
        return total === 0 && !recommendations.some(r => r.unitCode === u) && (!matrix || (matrix.byUnit[u] && matrix.byUnit[u].total > 0));
      });
      if (untouched) {
        recommendations.push({
          priority: 'explore_core',
          badge: isEn ? 'New Unit' : '新單元練習',
          unitCode: untouched,
          knowledgePoint: '',
          targetDifficulty: 'L1–L2',
          recommendedCount: 10,
          reason: isEn
            ? `Start ${untouched} with 10 balanced warm-up questions.`
            : `先練 10 題 ${untouched}，由淺入深掌握重點。`
        });
      }
    }

    // 保底綜合鞏固推薦
    if (!recommendations.length) {
      recommendations.push({
        priority: 'consolidation',
        badge: isEn ? 'Mixed Review' : '均衡複習',
        unitCode: coreUnits[0] || '',
        knowledgePoint: '',
        targetDifficulty: 'L1–L3',
        recommendedCount: 10,
        reason: isEn
          ? 'All core units look solid — try a mixed review set.'
          : '各單元表現穩定，來一組跨單元均衡複習。'
      });
    }

    return {
      subject,
      dueCount: dueReviews.length,
      mistakeCount: categorized.total,
      recommendations: recommendations.slice(0, 3),
      coverageGapsCount: matrix ? (matrix.gaps.underCovered.length + matrix.gaps.zeroCoverage.length) : 0
    };
  }

  return {
    LEARNING_VERSION,
    SM2_STORAGE_KEY,
    FAIR_STATS_KEY,
    calibrateDifficulty,
    calibrateBank,
    computeNextSm2,
    scheduleReview,
    getDueReviews,
    getSubjectSm2Map,
    recordAttempt,
    computeFairMilestones,
    loadFairProgress,
    categorizeMistakes,
    selectAdaptiveQuestions,
    buildLearningPath
  };
});
