/**
 * js/grading-utils.js
 * 小學溫習平台統一判題與容錯工具（零外部依賴）
 * - 全半形數字、字母與符號正規化（解決中文輸入法誤打全形導致判錯）
 * - 數學：最簡分數檢查優先於 aliases、容錯「3 / 4」「1又1/2」「1x=x」與單位詞
 * - 中文／常識：中英文標點、空格、異體字（臺/台、計畫/計劃）容錯
 * - 英文：完整縮寫展開表與短語級漏撇號偵測（如 "he hasnt"）
 */
(function (global) {
  'use strict';

  /** 全形字元轉半形，並統一常見數學與標點符號 */
  function toHalfWidth(str) {
    return String(str ?? '')
      .replace(/\u3000/g, ' ')
      .replace(/[\uFF01-\uFF5E]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0))
      .replace(/[−–—－]/g, '-')
      .replace(/[×✕＊]/g, '*')
      .replace(/[÷／]/g, '/')
      .replace(/[．。]/g, '.')
      .replace(/[’‘`]/g, "'")
      .replace(/[“”]/g, '"');
  }

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  /** 數學輸入清洗 */
  function cleanMathText(s) {
    return toHalfWidth(s)
      .trim()
      .replace(/[，,]/g, '')
      .replace(/又/g, ' ')
      .replace(/\s*\/\s*/g, '/')
      .replace(/\s*=\s*/g, '=')
      .replace(/\s+/g, ' ');
  }

  function stripMathUnit(s) {
    return String(s || '')
      .replace(/^[a-zA-Z]=\s*/, '')
      .replace(/(平方厘米|平方米|立方厘米|立方米|公升|毫升|公里每小時|米每秒|公里|厘米|公分|公斤|小時|分鐘|秒|升|米|元|歲|分|個|粒|部|段|杯|條|塊|枝|本|張|件|份|袋|包|人|天|克|度|km\/h|m\/s|cm²|cm2|m²|m2|cm³|cm3|m³|m3|cm|m|kg|g|ml|l|%|°)$/i, '')
      .trim();
  }

  /** 解析整數、小數、分數或帶分數數值 */
  function parseMathNumber(raw) {
    const t = stripMathUnit(cleanMathText(raw));
    let m = t.match(/^(-?\d+)\s+(\d+)\/(\d+)$/);
    if (m) {
      const w = Number(m[1]), n = Number(m[2]), d = Number(m[3]);
      if (d === 0) return null;
      return w < 0 ? w - n / d : w + n / d;
    }
    m = t.match(/^(-?\d+)\/(\d+)$/);
    if (m) {
      const n = Number(m[1]), d = Number(m[2]);
      if (d === 0) return null;
      return n / d;
    }
    if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
    return null;
  }

  /** 判斷使用者輸入的分數是否未約至最簡（如 6/8、1 2/4） */
  function isFractionUnreduced(raw) {
    const t = stripMathUnit(cleanMathText(raw));
    let m = t.match(/^-?\d+\s+(\d+)\/(\d+)$/) || t.match(/^-?(\d+)\/(\d+)$/);
    if (!m) return false;
    const num = Math.abs(Number(m[1])), den = Math.abs(Number(m[2]));
    return den > 1 && num > 0 && gcd(num, den) > 1;
  }

  function normalizeAlg(s) {
    return stripMathUnit(cleanMathText(s)).replace(/\s+/g, '').replace(/\*/g, '').toLowerCase();
  }

  /**
   * 數學單空判題
   * 優先序：strictZeros -> 最簡分數約分提醒 -> 別名/字面等價 -> 數值等價 -> 代數項交換等價
   */
  function checkMathAnswer(userRaw, target, aliases, q) {
    const uClean = cleanMathText(userRaw);
    const tClean = cleanMathText(target);
    if (!uClean) return { ok: false, retry: false, msg: '還沒輸入答案喔，先試著算算看！' };

    const uv = parseMathNumber(uClean);
    const tv = parseMathNumber(tClean);

    // 1. 近似值（要求保留末尾 0，例如 2.50）
    if (q && q.strictZeros) {
      const uNoSpace = stripMathUnit(uClean).replace(/\s+/g, '');
      const tNoSpace = stripMathUnit(tClean).replace(/\s+/g, '');
      if (uNoSpace === tNoSpace) return { ok: true };
      if (uv !== null && tv !== null && Math.abs(uv - tv) < 1e-9) {
        const dpText = q.roundPlaces ? `小數點後 ${q.roundPlaces} 位` : '指定小數位數';
        return {
          ok: false,
          retry: true,
          msg: `算得沒錯！不過題目要求取至${dpText}，記得補齊末尾的 0 再送出哦！`
        };
      }
      return { ok: false, retry: false };
    }

    // 2. 分數最簡檢查提前（防止 aliases 中的未約分數繞過檢查）
    if (q && (q.needsSimplify || q.type === 'FR') && uv !== null && tv !== null && Math.abs(uv - tv) < 1e-9) {
      if (isFractionUnreduced(uClean)) {
        return {
          ok: false,
          retry: true,
          msg: '數值算對了！不過這個分數還沒約到最簡，先約分再送出一次吧！'
        };
      }
      return { ok: true };
    }

    // 3. 字面與別名等價（支援帶單位或不帶單位）
    const normList = [tClean].concat((aliases || []).map(cleanMathText));
    const uCompact = normalizeAlg(uClean);
    const uFullCompact = cleanMathText(uClean).replace(/\s+/g, '').replace(/\*/g, '').toLowerCase();
    for (const cand of normList) {
      const cFull = cleanMathText(cand).replace(/\s+/g, '').replace(/\*/g, '').toLowerCase();
      if (uFullCompact === cFull || uCompact === normalizeAlg(cand)) return { ok: true };
    }

    // 4. 數值等價（非代數題）
    if (uv !== null && tv !== null && Math.abs(uv - tv) < 1e-9 && (!q || q.type !== 'ALG')) {
      return { ok: true };
    }

    // 5. 基礎代數加法交換律與係數 1 容錯（例如 1x === x、5+2x === 2x+5）
    if (q && q.type === 'ALG') {
      const canonicalAlg = (expr) =>
        normalizeAlg(expr)
          .replace(/(^|[+-])1([a-z])/g, '$1$2')
          .replace(/-/g, '+-')
          .split('+')
          .filter(Boolean)
          .sort()
          .join('+');
      if (canonicalAlg(uClean) === canonicalAlg(tClean)) return { ok: true };
    }

    return { ok: false, retry: false };
  }

  /** 中文／常識填空容錯正規化 */
  function normalizeChineseAnswer(s, opts) {
    const ignorePunct = !opts || opts.ignorePunct !== false;
    let out = toHalfWidth(String(s ?? ''))
      .replace(/__([^_]+)__/g, '$1')
      .replace(/℃/g, '°C')
      .replace(/臺/g, '台')
      .replace(/睾/g, '睪')
      .replace(/計畫/g, '計劃')
      .replace(/\s+/g, '')
      .toLowerCase();
    if (ignorePunct) {
      out = out.replace(/[，,。.、？！?!；;：:「」『』""''（）()《》]/g, '');
    }
    return out;
  }

  /** 英文常見縮寫與漏撇號對照表 */
  const ENG_APOSTROPHE_WORDS = {
    im: "I'm", ive: "I've", ill: "I'll", id: "I'd",
    youre: "you're", youve: "you've", youll: "you'll",
    hes: "he's", shes: "she's",
    were: "we're", weve: "we've", theyre: "they're", theyve: "they've",
    hasnt: "hasn't", havent: "haven't", didnt: "didn't", doesnt: "doesn't",
    dont: "don't", isnt: "isn't", arent: "aren't", wasnt: "wasn't",
    werent: "weren't", wont: "won't", cant: "can't", couldnt: "couldn't",
    shouldnt: "shouldn't", wouldnt: "wouldn't", mustnt: "mustn't",
    thats: "that's", whats: "what's", whos: "who's", wheres: "where's", lets: "let's"
  };

  const ENG_CONTRACTIONS = [
    ["i'm", 'i am'], ["i've", 'i have'], ["you're", 'you are'], ["you've", 'you have'],
    ["he's", 'he is'], ["she's", 'she is'], ["it's", 'it is'], ["we're", 'we are'],
    ["we've", 'we have'], ["they're", 'they are'], ["they've", 'they have'],
    ["hasn't", 'has not'], ["haven't", 'have not'], ["didn't", 'did not'],
    ["doesn't", 'does not'], ["don't", 'do not'], ["isn't", 'is not'], ["aren't", 'are not'],
    ["wasn't", 'was not'], ["weren't", 'were not'], ["won't", 'will not'],
    ["can't", 'cannot'], ["couldn't", 'could not'], ["shouldn't", 'should not'],
    ["wouldn't", 'would not'], ["mustn't", 'must not'], ["that's", 'that is'],
    ["what's", 'what is'], ["who's", 'who is'], ["where's", 'where is'], ["let's", 'let us']
  ];

  function normalizeEnglish(s) {
    return toHalfWidth(s)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .replace(/\s+([?.!,;:])/g, '$1');
  }

  function expandEngContractions(s) {
    let out = normalizeEnglish(s);
    for (const [shortForm, fullForm] of ENG_CONTRACTIONS) {
      out = out.replace(new RegExp(`\\b${shortForm.replace("'", "\\'")}\\b`, 'g'), fullForm);
    }
    return out.replace(/\s+/g, ' ').trim();
  }

  /** 短語級漏撇號修復偵測（支援單字與短語，如 "he hasnt finished" -> "he hasn't finished"） */
  function suggestMissingApostrophe(userRaw, acceptedList) {
    const rawNorm = normalizeEnglish(userRaw);
    const fixed = rawNorm.replace(/\b([a-z]+)\b/g, (w) => ENG_APOSTROPHE_WORDS[w] || w);
    if (normalizeEnglish(fixed) === rawNorm) return null;
    const list = Array.isArray(acceptedList) ? acceptedList : [acceptedList];
    const hit = list.some(
      (a) => normalizeEnglish(a) === normalizeEnglish(fixed) || expandEngContractions(a) === expandEngContractions(fixed)
    );
    return hit ? fixed : null;
  }

  global.StudyGrading = {
    toHalfWidth,
    gcd,
    cleanMathText,
    stripMathUnit,
    parseMathNumber,
    isFractionUnreduced,
    normalizeAlg,
    checkMathAnswer,
    normalizeChineseAnswer,
    normalizeEnglish,
    expandEngContractions,
    suggestMissingApostrophe
  };
})(typeof window !== 'undefined' ? window : globalThis);
