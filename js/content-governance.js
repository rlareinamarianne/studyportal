/* 小五學生學習平台 — 題庫治理、Metadata 標準化、覆蓋率矩陣與內容安全模組
 * 純靜態零依賴，同時支援瀏覽器（window.StudyGovernance）與 Node.js（module.exports）。
 * 課程基準：澳門小五上學期（P5 Term 1），延伸與五下題目明確標註 scope 與 outOfP5ACore。
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.StudyGovernance = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function () {
  'use strict';

  const GOVERNANCE_VERSION = '4.0.0-p0';

  const BANK_VERSIONS = {
    chi: '2026.12.27-p0',
    eng: '2026.12.27-p0',
    gs: '2026.12.27-p0',
    math: '2026.12.27-p0',
    chi_dictation: '2026.12.27-p0',
    eng_dictation: '2026.12.27-p0'
  };

  const VALID_DIFFICULTIES = ['L1', 'L2', 'L3'];
  const VALID_COGNITIVE_LEVELS = ['記憶', '理解', '應用', '分析'];
  const VALID_SCOPES = ['p5a_core', 'p5a_ext', 'p5b_ext', 'beyond_p5a'];

  const SUBJECT_CONFIG = {
    chi: {
      label: '中文科',
      coreUnits: ['U1', 'U2', 'U3', 'U4', 'U5', 'U6'],
      extUnits: ['E1', 'Z1'],
      validTypes: ['mc', 'mcq', 'fb', 'fill', 'tf', 'wordbank', 'classify', 'match', 'rewrite', 'typo', 'order', 'noncont', 'listening'],
      knowledgePoints: [
        '字詞語義與辨析',
        '詞語填充與運用',
        '形近字與錯別字',
        '粵音與讀音辨析',
        '成語與熟語諺語',
        '歎詞與語氣詞',
        '修辭手法',
        '複句與句式改寫',
        '標點與專名號',
        '排句成段',
        '課文與文體理解',
        '古詩文理解與語譯',
        '人物描寫與寫作手法',
        '說明方法與順序',
        '閱讀理解與圖表',
        '聆聽與視聽理解'
      ]
    },
    eng: {
      label: 'English',
      coreUnits: ['Ch1', 'Ch2', 'Ch3', 'Ch4', 'Ch5', 'Ch6'],
      extUnits: [],
      validTypes: ['mc', 'fb', 'pr', 'rw', 'rd', 'ls'],
      knowledgePoints: [
        'Good Manners & Modals (should/shouldn\'t)',
        'Adverbs of Manner',
        'Preposition Collocations (of/to/with)',
        'Describing People (in/with & Relative Clause who)',
        'Possessive Pronouns & Determiners (its/it\'s)',
        'Present Perfect (already/just/yet/ever/never)',
        'Tenses & Irregular Verbs',
        'Question Words & Sentence Structure',
        'Proofreading & Error Correction',
        'Phonics & Vocabulary',
        'Reading & Listening Comprehension',
        'P5B Extension Grammar (since/for, used for, Past Continuous)'
      ]
    },
    gs: {
      label: '常識科',
      coreUnits: ['U1', 'U2', 'U3', 'U4'],
      extUnits: ['EX-U1', 'EX-U2', 'EX-U3', 'EX-U4', 'EX-BIO', 'EX-ENV', 'EX-WX', 'EX-BODY', 'EX-HIST', 'EX-ASTRO'],
      validTypes: ['FB', 'OF', 'CL', 'OR', 'TF', 'SA', 'MS', 'MC', 'DG', 'TF_FIX', 'IJ', 'IO'],
      knowledgePoints: [
        'T1 青春期的生理變化',
        'T2 青春期的身心健康',
        'T3 兩性相處與自我保護',
        'T4 地球上的中國',
        'T5 中國的地理面貌',
        'T6 中國的行政區域',
        'T7 動物的分類',
        'T8 動物的繁殖',
        'T9 地表與澳門地貌',
        'T10 地球內部的秘密',
        'T11 自然災害與防災',
        '延伸：青春期與網安',
        '延伸：中國地理與多元民族',
        '延伸：動物與生物分類',
        '延伸：板塊防災與惡劣天氣',
        '延伸：跨領域科學與人文（生物/環境/氣象/人體/歷史/天文）'
      ]
    },
    math: {
      label: '數學科',
      coreUnits: ['U1', 'U2', 'U3', 'U4', 'U5', 'U6'],
      extUnits: [
        'EX-HK-U1', 'EX-HK-U2', 'EX-HK-U3', 'EX-HK-U4', 'EX-HK-U5', 'EX-HK-U6',
        'EX-HK-FRMUL', 'EX-LL-CORE',
        'EX-PEP-U2', 'EX-PEP-U3', 'EX-PEP-U4', 'EX-PEP-U5', 'EX-PEP-U6', 'EX-PEP-G5B',
        'P5B-U1', 'P5B-U2', 'P5B-U3', 'P5B-U4', 'P5B-U5', 'P5B-U6',
        'P6A-U1', 'P6A-U2', 'P6A-U3', 'P6A-U4', 'P6A-U5', 'P6A-U6',
        'P6B-U1', 'P6B-U2', 'P6B-U3', 'P6B-U4', 'P6B-U5'
      ],
      validTypes: ['FR', 'CAL', 'RND', 'CMP', 'ALG', 'EQ', 'AVG', 'GEO', 'WP', 'MC', 'TF', 'DEC'],
      knowledgePoints: [
        'U1 異分母分數加減與混合計算',
        'U2 小數乘除與積商近似值',
        'U3 代數式列式與化簡求值',
        'U4 簡易方程與列方程解應用題',
        'U5 平均數計算與反求應用',
        'U6 多邊形周長與面積',
        '跨課題延伸：分數乘除（超五上核心）',
        '跨課題延伸：五下精選（體積/因數倍數/位置/可能性）',
        '五下：分數乘法與分數除法',
        '五下：立體圖形、體積與圓的認識',
        '六上：小數分數互化、百分數與容量體積',
        '六上：對稱概念',
        '六下：百分數應用、速率、圓周圓面積與角和度'
      ]
    },
    pth: {
      label: '普通話',
      coreUnits: ['U1', 'U2', 'U3', 'U4', 'U5', 'U6', 'U7', 'R1'],
      extUnits: ['EX'],
      validTypes: ['pinyin', 'tone', 'vocab', 'match'],
      knowledgePoints: [
        'U1 輕聲辨識（看病）',
        'U2 iao / iu 韻母與聲調（受傷了）',
        'U3 in / ing 與同音字（我是近視眼）',
        'U4 ian / üan / iang 韻母辨析（燒烤樂）',
        'U5 j q x / zh ch sh / z c s 聲母（幫忙做菜）',
        'U6 易錯聲母 b / p / d / t（海洋公園）',
        'U7 近義詞單用與規範用字（遊澳門）',
        'R1 總複習（輕聲、拼音、用字與謎語）'
      ]
    }
  };

  /* ==================== 內容安全過濾（可配置黑名單＋教育白名單） ==================== */
  const DEFAULT_SAFETY_CONFIG = {
    // 針對小五學習平台與回饋文案的明顯不當詞彙（粗口、人身攻擊、暴力自傷、成人低俗）
    blacklist: [
      '他媽的', '媽的', '操你', '幹你', '去死', '去死吧', '白痴', '白癡', '智障',
      '蠢豬', '蠢蛋', '笨蛋', '傻逼', '垃圾學生', '沒救了', '你是廢物', '真是廢物', '滾蛋', '自殺',
      '色情', '黃色網站', 'fuck', 'shit', 'bitch', 'asshole', 'bastard',
      'idiot', 'moron', 'stupid kid', 'dumbass', 'shut up', 'kill yourself'
    ],
    // 教育白名單：避免誤攔正常家庭用語、常識青春期健康專詞、生物與環保課文詞彙
    whitelist: [
      '媽媽的', '爸媽的', '姑媽的', '姨媽的', '阿媽的',
      '陰囊', '陰道', '睪丸', '睾丸', '陰莖', '包皮', '月經', '夢遺', '精液',
      '射出', '受精', '受精卵', '性教育', '性侵害', '性行為', '性經驗', '兩性',
      '第二性徵', '非禮', '青春期', '私處', '懷孕', '勃起',
      '血液中的廢物', '體內廢物', '排出廢物', '固體廢物',
      '死火山', '絕種', '殺豬', '曾子殺豬', '鴻門宴', '傷害自己', '鴉片', '毒品', '吸煙', '酗酒'
    ]
  };

  function escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function maskWhitelist(text, whitelist) {
    let masked = String(text || '');
    const sorted = (whitelist || []).slice().sort((a, b) => b.length - a.length);
    for (const safeTerm of sorted) {
      if (!safeTerm) continue;
      const re = new RegExp(escapeRegExp(safeTerm), 'gi');
      masked = masked.replace(re, (m) => ' '.repeat(m.length));
    }
    return masked;
  }

  function checkContentSafety(text, customConfig) {
    const raw = String(text || '');
    if (!raw.trim()) return { safe: true, hits: [], cleaned: raw };
    const cfg = {
      blacklist: (customConfig && Array.isArray(customConfig.blacklist))
        ? customConfig.blacklist
        : DEFAULT_SAFETY_CONFIG.blacklist,
      whitelist: (customConfig && Array.isArray(customConfig.whitelist))
        ? customConfig.whitelist
        : DEFAULT_SAFETY_CONFIG.whitelist
    };
    const masked = maskWhitelist(raw, cfg.whitelist);
    const hits = [];
    for (const term of cfg.blacklist) {
      if (!term) continue;
      const isAscii = /^[a-z0-9\s]+$/i.test(term);
      const pattern = isAscii
        ? new RegExp('\\b' + escapeRegExp(term) + '\\b', 'i')
        : new RegExp(escapeRegExp(term), 'i');
      if (pattern.test(masked)) {
        hits.push(term);
      }
    }
    if (hits.length === 0) return { safe: true, hits: [], cleaned: raw };

    let cleaned = raw;
    // 在不破壞白名單的前提下遮蔽不當詞
    const placeholders = [];
    const sortedWhite = cfg.whitelist.slice().sort((a, b) => b.length - a.length);
    for (const w of sortedWhite) {
      if (!w) continue;
      const re = new RegExp(escapeRegExp(w), 'gi');
      cleaned = cleaned.replace(re, (match) => {
        const idx = placeholders.length;
        placeholders.push(match);
        return `\u0000W${idx}\u0000`;
      });
    }
    for (const h of hits) {
      const isAscii = /^[a-z0-9\s]+$/i.test(h);
      const re = isAscii
        ? new RegExp('\\b' + escapeRegExp(h) + '\\b', 'gi')
        : new RegExp(escapeRegExp(h), 'gi');
      cleaned = cleaned.replace(re, '＊＊');
    }
    cleaned = cleaned.replace(/\u0000W(\d+)\u0000/g, (_, idx) => placeholders[Number(idx)] || '');
    return { safe: false, hits, cleaned };
  }

  function sanitizeFeedback(text, customConfig) {
    const res = checkContentSafety(text, customConfig);
    return res.safe ? String(text || '') : res.cleaned;
  }

  /* ==================== 知識點、認知層級與時間推斷 ==================== */
  function mapChiKnowledgePoint(q) {
    const t = String(q.tag || '');
    const type = String(q.type || '').toLowerCase();
    if (type === 'listening' || /聆聽|視聽/.test(t)) return '聆聽與視聽理解';
    if (type === 'order' || /排句/.test(t)) return '排句成段';
    if (type === 'typo' || /錯別字|形近字|字形/.test(t)) return '形近字與錯別字';
    if (/粵音|讀音|正音/.test(t)) return '粵音與讀音辨析';
    if (/標點|專名號|書名號/.test(t)) return '標點與專名號';
    if (/歎詞|嘆詞|語氣/.test(t)) return '歎詞與語氣詞';
    if (/修辭|比喻|對比|襯托|擬人|誇張|對偶|排比|反問|設問/.test(t)) return '修辭手法';
    if (/古詩|論語|文言|詩詞|理解古詩/.test(t)) return '古詩文理解與語譯';
    if (/成語|歇後語|諺語|熟語/.test(t)) return '成語與熟語諺語';
    if (/說明方法|說明順序|節氣|看雲|大自然/.test(t)) return '說明方法與順序';
    if (/複句|改寫|句式|重組|關聯詞|縮寫|擴寫/.test(t) || type === 'rewrite') return '複句與句式改寫';
    if (/描寫|寫作手法|詳略|抒情|人物性格/.test(t)) return '人物描寫與寫作手法';
    if (type === 'noncont' || /閱讀|圖表|非連續|段落大意|主旨/.test(t) || q.passageId) return '閱讀理解與圖表';
    if (/課文|體裁|歷史人物|實用文/.test(t)) return '課文與文體理解';
    if (type === 'fb' || type === 'wordbank' || type === 'fill' || /填充|選詞|詞語訓練/.test(t)) return '詞語填充與運用';
    return '字詞語義與辨析';
  }

  function mapEngKnowledgePoint(q) {
    const tag = String(q.tag || '');
    const prompt = String(q.prompt || '');
    const unit = String(q.unit || '');
    const type = String(q.type || '').toLowerCase();
    if (q.term === 2 || /since\/for|gerund|past continuous|used for/i.test(tag) || /^ex-g[1-6]$/.test(String(q.id || ''))) {
      return 'P5B Extension Grammar (since/for, used for, Past Continuous)';
    }
    if (type === 'rd' || type === 'ls' || /reading|listening/i.test(tag) || q.passage) {
      return 'Reading & Listening Comprehension';
    }
    if (/phonics/i.test(tag) || /vowel sound|pronounced/i.test(prompt)) {
      return 'Phonics & Vocabulary';
    }
    if (/5-tense|tense|irregular|past|present/i.test(tag) && !/present perfect/i.test(tag)) {
      return 'Tenses & Irregular Verbs';
    }
    if (/wh-word|question word/i.test(tag)) {
      return 'Question Words & Sentence Structure';
    }
    if (type === 'pr' || /proofreading/i.test(tag)) {
      return 'Proofreading & Error Correction';
    }
    if (/adverb/i.test(tag) || unit === 'Ch1' && /adverb|ly\b|well|fast|hard/i.test(prompt + ' ' + tag)) {
      return 'Adverbs of Manner';
    }
    if (unit === 'Ch1') return 'Good Manners & Modals (should/shouldn\'t)';
    if (unit === 'Ch2') return 'Preposition Collocations (of/to/with)';
    if (unit === 'Ch3') return 'Describing People (in/with & Relative Clause who)';
    if (unit === 'Ch4') return 'Possessive Pronouns & Determiners (its/it\'s)';
    if (unit === 'Ch5' || unit === 'Ch6') return 'Present Perfect (already/just/yet/ever/never)';
    return 'Phonics & Vocabulary';
  }

  function mapGsKnowledgePoint(q) {
    const topic = String(q.topic || '');
    const unit = String(q.unit || '');
    const map = {
      T1: 'T1 青春期的生理變化',
      T2: 'T2 青春期的身心健康',
      T3: 'T3 兩性相處與自我保護',
      T4: 'T4 地球上的中國',
      T5: 'T5 中國的地理面貌',
      T6: 'T6 中國的行政區域',
      T7: 'T7 動物的分類',
      T8: 'T8 動物的繁殖',
      T9: 'T9 地表與澳門地貌',
      T10: 'T10 地球內部的秘密',
      T11: 'T11 自然災害與防災',
      'EX-U1': '延伸：青春期與網安',
      'EX-U2': '延伸：中國地理與多元民族',
      'EX-U3': '延伸：動物與生物分類',
      'EX-U4': '延伸：板塊防災與惡劣天氣'
    };
    if (map[topic]) return map[topic];
    if (map[unit]) return map[unit];
    if (/^EX-(BIO|ENV|WX|BODY|HIST|ASTRO)$/.test(unit)) {
      return '延伸：跨領域科學與人文（生物/環境/氣象/人體/歷史/天文）';
    }
    const unitFallback = {
      U1: 'T1 青春期的生理變化',
      U2: 'T4 地球上的中國',
      U3: 'T7 動物的分類',
      U4: 'T9 地表與澳門地貌'
    };
    return unitFallback[unit] || '延伸：跨領域科學與人文（生物/環境/氣象/人體/歷史/天文）';
  }

  function mapMathKnowledgePoint(q) {
    const unit = String(q.unit || '');
    const rel = String(q.relatedUnit || '');
    if (unit === 'P5B-U1' || unit === 'P5B-U2') return '五下：分數乘法與分數除法';
    if (unit === 'P5B-U4' || unit === 'P5B-U6') return '五下：立體圖形、體積與圓的認識';
    if (unit === 'P5B-U3') return 'U2 小數乘除與積商近似值';
    if (unit === 'P5B-U5') return 'U4 簡易方程與列方程解應用題';
    if (unit === 'P6A-U1') return 'U2 小數乘除與積商近似值';
    if (unit === 'P6A-U3') return 'U5 平均數計算與反求應用';
    if (unit === 'P6A-U2' || unit === 'P6A-U4' || unit === 'P6A-U5') return '六上：小數分數互化、百分數與容量體積';
    if (unit === 'P6A-U6') return '六上：對稱概念';
    if (unit === 'P6B-U2') return 'U4 簡易方程與列方程解應用題';
    if (unit === 'P6B-U1' || unit === 'P6B-U3' || unit === 'P6B-U4' || unit === 'P6B-U5') return '六下：百分數應用、速率、圓周圓面積與角和度';
    if (unit === 'EX-HK-FRMUL') return '跨課題延伸：分數乘除（超五上核心）';
    if (unit === 'EX-PEP-G5B') {
      if (/^PEP-XT-/.test(String(q.id || ''))) return '跨課題延伸：五下精選（體積/因數倍數/位置/可能性）';
      return 'U1 異分母分數加減與混合計算';
    }
    const base = rel || unit.replace(/^EX-(?:HK|PEP)-/, '');
    const map = {
      U1: 'U1 異分母分數加減與混合計算',
      U2: 'U2 小數乘除與積商近似值',
      U3: 'U3 代數式列式與化簡求值',
      U4: 'U4 簡易方程與列方程解應用題',
      U5: 'U5 平均數計算與反求應用',
      U6: 'U6 多邊形周長與面積'
    };
    if (map[base]) return map[base];
    const t = String(q.type || '');
    if (t === 'AVG') return 'U5 平均數計算與反求應用';
    if (t === 'GEO') return 'U6 多邊形周長與面積';
    if (t === 'EQ') return 'U4 簡易方程與列方程解應用題';
    if (t === 'ALG') return 'U3 代數式列式與化簡求值';
    if (t === 'FR') return 'U1 異分母分數加減與混合計算';
    return 'U2 小數乘除與積商近似值';
  }

  function inferCurriculumScope(q, subject) {
    if (q.curriculumScope && VALID_SCOPES.includes(q.curriculumScope)) return q.curriculumScope;
    const unit = String(q.unit || '');
    const id = String(q.id || '');
    if (subject === 'eng') {
      if (q.term === 2 || /^ex-g[1-6]$/.test(id)) return 'p5b_ext';
      if (q.ext || /^ex-/.test(id)) return 'p5a_ext';
      return 'p5a_core';
    }
    if (subject === 'math') {
      if (unit === 'EX-HK-FRMUL') return 'beyond_p5a';
      if (unit === 'EX-PEP-G5B' && /^PEP-XT-/.test(id)) return 'p5b_ext';
      if (q.scope === 'ext' || unit.startsWith('EX-')) return 'p5a_ext';
      return 'p5a_core';
    }
    if (subject === 'gs') {
      if (/^EX-(BIO|ENV|WX|BODY|HIST|ASTRO)$/.test(unit)) return 'beyond_p5a';
      if (q.scope === 'ext' || unit.startsWith('EX-')) return 'p5a_ext';
      return 'p5a_core';
    }
    if (subject === 'chi') {
      if (unit === 'E1' || unit === 'Z1' || q.isEx) return 'p5a_ext';
      return 'p5a_core';
    }
    return 'p5a_core';
  }

  function inferCognitiveLevel(q, subject, diff) {
    if (q.cognitiveLevel && VALID_COGNITIVE_LEVELS.includes(q.cognitiveLevel)) return q.cognitiveLevel;
    const t = String(q.type || '').toUpperCase();
    if (diff === 'L3' || ['PR', 'TF_FIX', 'SA', 'REWRITE', 'NONCONT', 'WP', 'IO'].includes(t)) {
      return diff === 'L3' ? '分析' : '應用';
    }
    if (['CL', 'OR', 'ORDER', 'RW', 'EQ', 'ALG', 'GEO', 'AVG', 'RND', 'MATCH', 'CLASSIFY', 'TYPO', 'DG'].includes(t)) {
      return '應用';
    }
    if (['RD', 'LS', 'LISTENING', 'TF', 'MS', 'IJ', 'CMP', 'FR', 'CAL'].includes(t)) {
      return diff === 'L1' ? '理解' : '應用';
    }
    return diff === 'L1' ? '記憶' : '理解';
  }

  function inferEstimatedTimeSec(q, subject, diff) {
    if (typeof q.estimatedTimeSec === 'number' && q.estimatedTimeSec >= 5 && q.estimatedTimeSec <= 600) {
      return Math.round(q.estimatedTimeSec);
    }
    const t = String(q.type || '').toUpperCase();
    let base = 25;
    if (['MC', 'MCQ', 'TF', 'CMP'].includes(t)) base = 20;
    else if (['FB', 'OF', 'FILL', 'TYPO'].includes(t)) base = 30;
    else if (['CAL', 'FR', 'RND', 'ALG', 'EQ', 'AVG', 'GEO'].includes(t)) base = 45;
    else if (['CL', 'OR', 'ORDER', 'MATCH', 'CLASSIFY', 'RW', 'PR', 'TF_FIX', 'DG', 'IJ', 'IO', 'WORDBANK', 'MS'].includes(t)) base = 50;
    else if (['RD', 'LS', 'LISTENING', 'SA', 'REWRITE', 'WP', 'NONCONT'].includes(t)) base = 75;

    const blanksCount = Array.isArray(q.blanks) ? q.blanks.length
      : (Array.isArray(q.answers) ? q.answers.length
        : (Array.isArray(q.statements) ? q.statements.length
          : (Array.isArray(q.items) ? Math.min(q.items.length, 6) : 1)));
    if (blanksCount > 1) base += Math.min(blanksCount - 1, 5) * 10;

    const promptLen = String(q.prompt || '').length;
    if (promptLen > 80) base += 15;
    if (q.passage || q.passageId) base += 30;
    if (diff === 'L3') base += 15;
    else if (diff === 'L1') base = Math.max(15, base - 5);
    return Math.min(300, Math.round(base / 5) * 5);
  }

  function getExplanationText(q) {
    const raw = q.explain !== undefined ? q.explain : q.errorHint;
    if (typeof raw === 'string') return raw.trim();
    if (Array.isArray(raw)) return raw.filter(Boolean).join(' ').trim();
    if (raw && typeof raw === 'object') return String(raw.zh || raw.en || '').trim();
    return '';
  }

  function normalizeQuestion(q, subject, opts) {
    if (!q || typeof q !== 'object') return null;
    const subj = subject || q.subject || 'unknown';
    const rawDiff = q.difficulty || q.diff || q.level || 'L2';
    const difficulty = VALID_DIFFICULTIES.includes(rawDiff) ? rawDiff : 'L2';
    const unitCode = String(q.unitCode || q.unit || 'UNSPECIFIED');
    const lessonCode = String(q.lessonCode || q.topic || unitCode);
    const curriculumScope = inferCurriculumScope(q, subj);
    const outOfP5ACore = typeof q.outOfP5ACore === 'boolean'
      ? q.outOfP5ACore
      : (curriculumScope === 'p5b_ext' || curriculumScope === 'beyond_p5a');
    const term = typeof q.term === 'number'
      ? q.term
      : (curriculumScope === 'p5b_ext' ? 2 : 1);

    let knowledgePoint = q.knowledgePoint;
    if (!knowledgePoint) {
      if (subj === 'chi') knowledgePoint = mapChiKnowledgePoint(q);
      else if (subj === 'eng') knowledgePoint = mapEngKnowledgePoint(q);
      else if (subj === 'gs') knowledgePoint = mapGsKnowledgePoint(q);
      else if (subj === 'math') knowledgePoint = mapMathKnowledgePoint(q);
      else knowledgePoint = String(q.tag || q.topic || '綜合知識');
    }

    const cognitiveLevel = inferCognitiveLevel(q, subj, difficulty);
    const estimatedTimeSec = inferEstimatedTimeSec(q, subj, difficulty);
    const version = String(q.version || BANK_VERSIONS[subj] || GOVERNANCE_VERSION);

    const tagSet = new Set();
    if (Array.isArray(q.tags)) q.tags.forEach(t => { if (t && String(t).trim()) tagSet.add(String(t).trim()); });
    if (q.tag && String(q.tag).trim()) tagSet.add(String(q.tag).trim());
    tagSet.add(unitCode);
    tagSet.add(knowledgePoint);
    tagSet.add(difficulty);
    tagSet.add(curriculumScope);
    if (q.isDynamic || q.isGen || q.dynamic) tagSet.add('dynamic');

    const meta = {
      subject: subj,
      grade: q.grade || 'P5',
      term,
      unitCode,
      lessonCode,
      knowledgePoint,
      cognitiveLevel,
      difficulty,
      type: String(q.type || ''),
      estimatedTimeSec,
      tags: Array.from(tagSet),
      curriculumScope,
      outOfP5ACore,
      version
    };

    if (opts && opts.mutate) {
      Object.assign(q, meta);
      return q;
    }
    return Object.assign({}, q, meta);
  }

  function normalizeBank(list, subject, opts) {
    if (!Array.isArray(list)) return [];
    return list.map(q => normalizeQuestion(q, subject, opts)).filter(Boolean);
  }

  /* ==================== 結構、一致性與小五適配驗證 ==================== */
  function hasValidAnswerStructure(q, subject) {
    const t = String(q.type || '').toUpperCase();
    if (q.answer !== undefined && q.answer !== null && q.answer !== '') return true;
    if (Array.isArray(q.answers) && q.answers.length > 0) return true;
    if (Array.isArray(q.blanks) && q.blanks.length > 0 && q.blanks.every(b => (typeof b === 'string' && b.trim() !== '') || (typeof b === 'number' && !isNaN(b)) || (b && typeof b === 'object' && b.answer !== undefined && String(b.answer).trim() !== ''))) return true;
    if (t === 'CL' && (Array.isArray(q.pairs) && q.pairs.length > 0 || (Array.isArray(q.categories) && Array.isArray(q.items) && q.items.length > 0))) return true;
    if (t === 'OR' && Array.isArray(q.steps) && q.steps.length >= 2) return true;
    if (t === 'TF' && Array.isArray(q.statements) && q.statements.length > 0) return true;
    if (t === 'TF_FIX' && typeof q.isTrue === 'boolean') return true;
    if (t === 'SA' && (q.modelAnswer || (Array.isArray(q.keywords) && q.keywords.length > 0))) return true;
    if (t === 'DG' && Array.isArray(q.labels) && q.labels.length > 0) return true;
    if (t === 'IJ' && Array.isArray(q.cards) && q.cards.length > 0) return true;
    if (t === 'IO' && Array.isArray(q.cards) && q.cards.length >= 2) return true;
    if (t === 'MC' && Array.isArray(q.subItems) && q.subItems.length > 0) return true;
    if (t === 'MATCH' && q.answerMap && Object.keys(q.answerMap).length > 0) return true;
    if (t === 'CLASSIFY' && Array.isArray(q.buckets) && Array.isArray(q.items) && q.items.length > 0) return true;
    if (t === 'ORDER' && Array.isArray(q.sentences) && q.sentences.length >= 2) return true;
    if (t === 'REWRITE' && (q.modelAnswer || q.answer)) return true;
    if (t === 'NONCONT' && Array.isArray(q.statements) && q.statements.length > 0) return true;
    return false;
  }

  function checkOptionMatch(q) {
    if (!Array.isArray(q.options) || q.options.length < 2) {
      return { ok: false, reason: '選擇題缺少選項或選項少於 2 個' };
    }
    const labels = q.options.map(o => typeof o === 'object' ? String(o.text ?? o.label ?? o.value ?? '').trim() : String(o).trim());
    const uniqueLabels = new Set(labels);
    if (uniqueLabels.size < labels.length) {
      return { ok: false, reason: '選擇題存在重複選項，可能造成答案不唯一' };
    }
    const ans = q.answer;
    if (typeof ans === 'number') {
      if (ans < 0 || ans >= q.options.length) return { ok: false, reason: `數值答案索引 ${ans} 超出選項範圍` };
      return { ok: true };
    }
    if (Array.isArray(ans)) {
      // MS 多選題
      const keys = q.options.map((o, idx) => typeof o === 'object' ? String(o.key ?? o.id ?? String.fromCharCode(65 + idx)) : String(o).trim());
      const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
      for (const a of ans) {
        const s = String(a).trim();
        if (!keys.includes(s) && !labels.includes(s) && !letters.slice(0, q.options.length).includes(s)) {
          return { ok: false, reason: `多選答案 "${s}" 不在選項中` };
        }
      }
      return { ok: true };
    }
    const ansStr = String(ans ?? '').trim();
    if (!ansStr) return { ok: false, reason: '選擇題缺少答案' };
    const keys = q.options.map(o => typeof o === 'object' ? String(o.key ?? o.id ?? o.value ?? '').trim() : String(o).trim());
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'].slice(0, q.options.length);
    const matched = keys.includes(ansStr)
      || labels.includes(ansStr)
      || letters.includes(ansStr)
      || labels.some(l => l.startsWith(ansStr + '.') || l.startsWith(ansStr + ' ') || l.startsWith(ansStr + '、'));
    if (!matched) {
      return { ok: false, reason: `標準答案 "${ansStr}" 與選項不符` };
    }
    return { ok: true };
  }

  function buildPromptFingerprint(q) {
    const body = String(q.statement || (Array.isArray(q.tokens) ? q.tokens.join(' ') : '') || q.prompt || '')
      .replace(/[\s\p{P}\*`]/gu, '')
      .toLowerCase();
    const ans = String(q.answer ?? q.correctFix ?? (Array.isArray(q.blanks) ? q.blanks.map(b => b.answer).join(',') : ''))
      .replace(/[\s\p{P}]/gu, '')
      .toLowerCase();
    return { body, key: (body.length >= 10 && ans) ? `${body}::${ans}` : '' };
  }

  function validateQuestion(rawQ, subject, opts) {
    const errors = [];
    const warnings = [];
    const cfg = SUBJECT_CONFIG[subject];
    const q = normalizeQuestion(rawQ, subject);
    if (!q) {
      return { ok: false, errors: [{ id: 'NULL', code: 'INVALID_OBJECT', message: '題目物件無效' }], warnings: [] };
    }
    const id = q.id || '(NO_ID)';

    // 1. 必填欄位與標準 metadata 檢查
    if (!q.id || typeof q.id !== 'string' || !q.id.trim()) {
      errors.push({ id, code: 'MISSING_ID', message: '缺少必填欄位 id' });
    }
    if (!q.prompt || typeof q.prompt !== 'string' || !q.prompt.trim()) {
      errors.push({ id, code: 'MISSING_PROMPT', message: '缺少題幹 prompt' });
    }
    const rawDiff = rawQ.difficulty || rawQ.diff || rawQ.level;
    if (!VALID_DIFFICULTIES.includes(rawDiff)) {
      errors.push({ id, code: 'INVALID_DIFFICULTY', message: `難度值無效："${rawDiff}"（必須為 L1/L2/L3）` });
    }
    if (cfg && !cfg.validTypes.includes(q.type)) {
      errors.push({ id, code: 'INVALID_TYPE', message: `題型 "${q.type}" 不在 ${subject} 合法題型清單中` });
    }
    if (!q.unitCode || q.unitCode === 'UNSPECIFIED') {
      errors.push({ id, code: 'MISSING_UNIT', message: '缺少單元代碼 unit' });
    }
    if (cfg && !cfg.knowledgePoints.includes(q.knowledgePoint)) {
      errors.push({ id, code: 'UNKNOWN_KNOWLEDGE_POINT', message: `知識點 "${q.knowledgePoint}" 不在課綱清單內` });
    }
    if (!Array.isArray(q.tags) || q.tags.length === 0) {
      errors.push({ id, code: 'MISSING_TAGS', message: '缺少標籤陣列 tags' });
    }
    if (!VALID_COGNITIVE_LEVELS.includes(q.cognitiveLevel)) {
      errors.push({ id, code: 'INVALID_COGNITIVE_LEVEL', message: `無效認知層級 "${q.cognitiveLevel}"` });
    }
    if (!(typeof q.estimatedTimeSec === 'number' && q.estimatedTimeSec > 0)) {
      errors.push({ id, code: 'INVALID_TIME', message: '預估作答時間無效' });
    }

    // 2. 答案與選項結構檢查
    if (!hasValidAnswerStructure(rawQ, subject)) {
      errors.push({ id, code: 'MISSING_ANSWER', message: `題型 ${q.type} 缺少有效標準答案` });
    }
    const upperType = String(q.type || '').toUpperCase();
    if ((upperType === 'MC' || upperType === 'MCQ') && !Array.isArray(rawQ.subItems)) {
      const optCheck = checkOptionMatch(rawQ);
      if (!optCheck.ok) {
        errors.push({ id, code: 'INVALID_MC_OPTIONS', message: optCheck.reason });
      }
    }
    if (upperType === 'MS') {
      const optCheck = checkOptionMatch(rawQ);
      if (!optCheck.ok) {
        errors.push({ id, code: 'INVALID_MS_OPTIONS', message: optCheck.reason });
      }
    }
    if (upperType === 'TYPO' && (!rawQ.sentence || !rawQ.wrongChar || !rawQ.sentence.includes(rawQ.wrongChar))) {
      errors.push({ id, code: 'TYPO_MISMATCH', message: '錯別字題 wrongChar 不存在於 sentence 中' });
    }
    if (upperType === 'TF_FIX' && rawQ.isTrue === false && rawQ.wrongWord && !String(rawQ.statement || '').includes(rawQ.wrongWord)) {
      errors.push({ id, code: 'TF_FIX_MISMATCH', message: `改錯詞 "${rawQ.wrongWord}" 不存在於句子中` });
    }
    if (upperType === 'RW' && Array.isArray(rawQ.words) && typeof rawQ.answer === 'string') {
      const normWords = (s) => String(s).toLowerCase().replace(/[.,?!'"`]/g, '').trim().split(/\s+/).filter(Boolean).sort().join('|');
      if (normWords(rawQ.words.join(' ')) !== normWords(rawQ.answer)) {
        errors.push({ id, code: 'RW_WORDS_MISMATCH', message: '重組詞塊 words 與標準答案 answer 詞彙不一致' });
      }
    }
    if (upperType === 'DG' && opts && opts.svgs && rawQ.svgKey && !opts.svgs[rawQ.svgKey]) {
      errors.push({ id, code: 'MISSING_SVG', message: `填圖題引用了不存在的 svgKey: "${rawQ.svgKey}"` });
    }

    // 3. 解析存在性與格式檢查（不允許空字串或空陣列 []）
    const expText = getExplanationText(rawQ);
    if (!expText) {
      errors.push({ id, code: 'MISSING_EXPLAIN', message: '缺少有效解析（explain / errorHint 為空或為空陣列）' });
    } else if (expText.length < 4) {
      warnings.push({ id, code: 'SHORT_EXPLAIN', message: `解析過短（僅 ${expText.length} 字）` });
    }
    if (Array.isArray(rawQ.explain)) {
      errors.push({ id, code: 'EXPLAIN_IS_ARRAY', message: 'explain 應為字串而非陣列' });
    }

    // 4. 答案與解析一致性啟發式檢查（MC / 數值）
    if (expText && (upperType === 'MC' || upperType === 'MCQ') && typeof rawQ.answer === 'string' && /^[A-D]$/.test(rawQ.answer)) {
      const m = expText.match(/(?:答案(?:為|是)|正解(?:為|是)|選)\s*([A-D])\b/);
      if (m && m[1] !== rawQ.answer) {
        errors.push({ id, code: 'EXPLAIN_ANSWER_CONFLICT', message: `解析指出答案 ${m[1]}，與 answer=${rawQ.answer} 矛盾` });
      }
    }

    // 5. 內容安全檢查（黑名單＋教育白名單）
    const safetyFields = [
      ['prompt', rawQ.prompt],
      ['explain', expText],
      ['statement', rawQ.statement]
    ];
    if (Array.isArray(rawQ.options)) {
      safetyFields.push(['options', rawQ.options.map(o => typeof o === 'object' ? (o.text || '') : String(o)).join(' ')]);
    }
    for (const [field, val] of safetyFields) {
      if (!val) continue;
      const res = checkContentSafety(val, opts && opts.safetyConfig);
      if (!res.safe) {
        errors.push({ id, code: 'CONTENT_SAFETY', message: `${field} 觸發不當字詞過濾：${res.hits.join(', ')}` });
      }
    }

    // 6. 小五適配與在地化檢查（Warning 級別，供內容審校）
    const fullText = `${rawQ.prompt || ''} ${rawQ.statement || ''} ${expText}`;
    if (subject !== 'eng' && String(rawQ.prompt || '').length > 260) {
      warnings.push({ id, code: 'HIGH_READING_LOAD', message: `題幹達 ${String(rawQ.prompt).length} 字，建議拆短以降低小五閱讀負荷` });
    }
    if (/呈分試|HK\$|港幣|維多利亞港|特首/.test(fullText) && !/香港|比較|在地化/.test(fullText)) {
      warnings.push({ id, code: 'LOCALIZATION_CHECK', message: '含香港專屬用語，建議確認是否符合澳門小五語境' });
    }
    if (subject === 'eng' && /\bMTR\b/.test(String(rawQ.prompt || ''))) {
      warnings.push({ id, code: 'LOCALIZATION_CHECK', message: '英文題幹含香港 MTR，建議統一為澳門 LRT 或通用 train' });
    }
    if (q.outOfP5ACore) {
      warnings.push({ id, code: 'OUT_OF_P5A_CORE', message: `已標記為超小五上核心範圍（${q.curriculumScope}）` });
    }

    return { ok: errors.length === 0, normalized: q, errors, warnings };
  }

  function validateQuestionBank(list, subject, opts) {
    const errors = [];
    const warnings = [];
    const duplicates = [];
    const outOfScopeItems = [];
    const seenIds = new Map();
    const seenFingerprints = new Map();
    const normalizedList = [];

    if (!Array.isArray(list)) {
      return {
        ok: false, subject, total: 0, errorCount: 1, warningCount: 0,
        errors: [{ id: 'BANK', code: 'NOT_ARRAY', message: '題庫必須為陣列' }],
        warnings: [], duplicates: [], outOfScopeItems: [], normalized: []
      };
    }

    for (let i = 0; i < list.length; i++) {
      const rawQ = list[i];
      const res = validateQuestion(rawQ, subject, opts);
      if (res.normalized) normalizedList.push(res.normalized);
      errors.push(...res.errors);
      warnings.push(...res.warnings);

      if (rawQ && rawQ.id) {
        if (seenIds.has(rawQ.id)) {
          errors.push({ id: rawQ.id, code: 'DUPLICATE_ID', message: `重複的題目 ID（先前出現在索引 ${seenIds.get(rawQ.id)}）` });
        } else {
          seenIds.set(rawQ.id, i);
        }
      }

      if (rawQ) {
        const fp = buildPromptFingerprint(rawQ);
        if (fp.key) {
          if (seenFingerprints.has(fp.key)) {
            const first = seenFingerprints.get(fp.key);
            const isMarkedDup = Boolean(rawQ.duplicateOf || first.duplicateOf);
            duplicates.push({ firstId: first.id, dupId: rawQ.id, marked: isMarkedDup, sample: fp.body.slice(0, 48) });
            if (!isMarkedDup) {
              warnings.push({ id: rawQ.id, code: 'DUPLICATE_CONTENT', message: `與 ${first.id} 題幹與答案高度重複` });
            }
          } else {
            seenFingerprints.set(fp.key, rawQ);
          }
        }
      }

      if (res.normalized && res.normalized.outOfP5ACore) {
        outOfScopeItems.push({
          id: res.normalized.id,
          unitCode: res.normalized.unitCode,
          curriculumScope: res.normalized.curriculumScope,
          knowledgePoint: res.normalized.knowledgePoint
        });
      }
    }

    return {
      ok: errors.length === 0,
      subject,
      version: BANK_VERSIONS[subject] || GOVERNANCE_VERSION,
      total: list.length,
      errorCount: errors.length,
      warningCount: warnings.length,
      errors,
      warnings,
      duplicates,
      outOfScopeItems,
      normalized: normalizedList
    };
  }

  /* ==================== 覆蓋率矩陣（小五範圍 × 知識點 × 題型 × 難度） ==================== */
  function buildCoverageMatrix(list, subject) {
    const cfg = SUBJECT_CONFIG[subject] || { coreUnits: [], extUnits: [], knowledgePoints: [], validTypes: [] };
    const normalized = normalizeBank(list, subject);
    const byUnit = {};
    const byKnowledgePoint = {};
    const byType = {};
    const byDifficulty = { L1: 0, L2: 0, L3: 0 };
    const byScope = { p5a_core: 0, p5a_ext: 0, p5b_ext: 0, beyond_p5a: 0 };

    // 預先填入核心單元與知識點，確保零覆蓋缺口會被暴露
    for (const u of cfg.coreUnits) {
      byUnit[u] = { total: 0, L1: 0, L2: 0, L3: 0, types: {}, scopes: {}, isCoreUnit: true };
    }
    for (const kp of cfg.knowledgePoints) {
      byKnowledgePoint[kp] = { total: 0, L1: 0, L2: 0, L3: 0, types: {}, units: {} };
    }

    for (const q of normalized) {
      const u = q.unitCode;
      if (!byUnit[u]) byUnit[u] = { total: 0, L1: 0, L2: 0, L3: 0, types: {}, scopes: {}, isCoreUnit: cfg.coreUnits.includes(u) };
      byUnit[u].total++;
      byUnit[u][q.difficulty] = (byUnit[u][q.difficulty] || 0) + 1;
      byUnit[u].types[q.type] = (byUnit[u].types[q.type] || 0) + 1;
      byUnit[u].scopes[q.curriculumScope] = (byUnit[u].scopes[q.curriculumScope] || 0) + 1;

      const kp = q.knowledgePoint;
      if (!byKnowledgePoint[kp]) byKnowledgePoint[kp] = { total: 0, L1: 0, L2: 0, L3: 0, types: {}, units: {} };
      byKnowledgePoint[kp].total++;
      byKnowledgePoint[kp][q.difficulty] = (byKnowledgePoint[kp][q.difficulty] || 0) + 1;
      byKnowledgePoint[kp].types[q.type] = (byKnowledgePoint[kp].types[q.type] || 0) + 1;
      byKnowledgePoint[kp].units[u] = (byKnowledgePoint[kp].units[u] || 0) + 1;

      byType[q.type] = (byType[q.type] || 0) + 1;
      byDifficulty[q.difficulty] = (byDifficulty[q.difficulty] || 0) + 1;
      byScope[q.curriculumScope] = (byScope[q.curriculumScope] || 0) + 1;
    }

    const total = normalized.length;
    const coreUnitCounts = cfg.coreUnits.map(u => byUnit[u].total);
    const avgCoreUnit = coreUnitCounts.length ? coreUnitCounts.reduce((a, b) => a + b, 0) / coreUnitCounts.length : 0;

    const overCovered = [];
    const underCovered = [];
    const zeroCoverage = [];

    for (const u of cfg.coreUnits) {
      const st = byUnit[u];
      if (st.total === 0) {
        zeroCoverage.push({ dimension: 'unit', key: u, reason: '核心單元 0 題' });
      } else {
        if (avgCoreUnit > 0 && st.total > avgCoreUnit * 1.6) {
          overCovered.push({ dimension: 'unit', key: u, count: st.total, reason: `題數（${st.total}）顯著高於核心單元均值（${avgCoreUnit.toFixed(1)}）` });
        }
        if (st.L3 === 0) {
          underCovered.push({ dimension: 'unit', key: u, count: st.total, reason: '缺少 L3 進階鑑別題' });
        } else if (st.L3 / st.total < 0.05) {
          underCovered.push({ dimension: 'unit', key: u, count: st.total, reason: `L3 比例過低（${st.L3}/${st.total}）` });
        }
        if (st.L1 === 0) {
          underCovered.push({ dimension: 'unit', key: u, count: st.total, reason: '缺少 L1 基礎題' });
        }
      }
    }

    for (const [kp, st] of Object.entries(byKnowledgePoint)) {
      if (st.total === 0) {
        zeroCoverage.push({ dimension: 'knowledgePoint', key: kp, reason: '課綱知識點無覆蓋題目' });
      } else if (st.total < 4) {
        underCovered.push({ dimension: 'knowledgePoint', key: kp, count: st.total, reason: `知識點題數偏少（僅 ${st.total} 題）` });
      }
    }

    if (total > 0) {
      for (const d of VALID_DIFFICULTIES) {
        const ratio = byDifficulty[d] / total;
        if (ratio > 0.65) {
          overCovered.push({ dimension: 'difficulty', key: d, count: byDifficulty[d], reason: `${d} 佔比達 ${(ratio * 100).toFixed(1)}%，難度過於集中` });
        } else if (ratio < 0.08) {
          underCovered.push({ dimension: 'difficulty', key: d, count: byDifficulty[d], reason: `${d} 佔比僅 ${(ratio * 100).toFixed(1)}%，比例偏低` });
        }
      }
    }

    const outOfP5ACoreCount = (byScope.p5b_ext || 0) + (byScope.beyond_p5a || 0);

    return {
      subject,
      label: cfg.label || subject,
      version: BANK_VERSIONS[subject] || GOVERNANCE_VERSION,
      total,
      byUnit,
      byKnowledgePoint,
      byType,
      byDifficulty,
      byScope,
      outOfP5ACoreCount,
      gaps: { overCovered, underCovered, zeroCoverage }
    };
  }

  /* ==================== 默書題庫驗證 ==================== */
  function validateDictationBank(lessonsObj, subject) {
    const errors = [];
    const warnings = [];
    if (!lessonsObj || typeof lessonsObj !== 'object') {
      return { ok: false, subject, total: 0, errorCount: 1, warningCount: 0, errors: [{ id: 'DICT', code: 'INVALID_DICT', message: '默書資料格式錯誤' }], warnings: [] };
    }
    const keys = Object.keys(lessonsObj);
    for (const k of keys) {
      const lesson = lessonsObj[k];
      if (!lesson || !lesson.title) {
        errors.push({ id: k, code: 'MISSING_TITLE', message: '默書單元缺少 title' });
        continue;
      }
      const vocabCount = Array.isArray(lesson.vocab) ? lesson.vocab.length : 0;
      const sentCount = Array.isArray(lesson.sentences) ? lesson.sentences.length : 0;
      const hasPassage = typeof lesson.passage === 'string' && lesson.passage.trim().length > 0;
      if (vocabCount === 0 && sentCount === 0 && !hasPassage) {
        errors.push({ id: k, code: 'EMPTY_LESSON', message: '默書單元無詞彙、句子或段落' });
      }
      const safety = checkContentSafety(`${lesson.title} ${lesson.passage || ''} ${JSON.stringify(lesson.vocab || [])}`);
      if (!safety.safe) {
        errors.push({ id: k, code: 'CONTENT_SAFETY', message: `觸發不當字詞過濾：${safety.hits.join(', ')}` });
      }
    }
    return {
      ok: errors.length === 0,
      subject,
      version: BANK_VERSIONS[subject] || GOVERNANCE_VERSION,
      total: keys.length,
      errorCount: errors.length,
      warningCount: warnings.length,
      errors,
      warnings
    };
  }

  return {
    GOVERNANCE_VERSION,
    BANK_VERSIONS,
    SUBJECT_CONFIG,
    VALID_DIFFICULTIES,
    VALID_COGNITIVE_LEVELS,
    VALID_SCOPES,
    DEFAULT_SAFETY_CONFIG,
    checkContentSafety,
    sanitizeFeedback,
    normalizeQuestion,
    normalizeBank,
    validateQuestion,
    validateQuestionBank,
    validateDictationBank,
    buildCoverageMatrix,
    getExplanationText
  };
});
