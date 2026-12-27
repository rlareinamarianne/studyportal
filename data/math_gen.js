/* 數學科互動溫習平台 — 獨立動態題目與公式模組（無外部依賴） */
(function (global) {
  'use strict';

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[randInt(0, arr.length - 1)];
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

  function lcm(a, b) {
    return (Math.abs(a) * Math.abs(b)) / gcd(a, b);
  }

  /**
   * 精準定點數格式化（完全避開 JS 浮點數誤差）
   * formatScaledDecimal(1250, 2) => "12.5"
   * formatScaledDecimal(1250, 2, true) => "12.50"
   */
  function formatScaledDecimal(intVal, scale, keepTrailingZeros) {
    const neg = intVal < 0;
    const absVal = Math.abs(Math.round(intVal));
    if (scale <= 0) return (neg ? '-' : '') + String(absVal);
    const s = String(absVal).padStart(scale + 1, '0');
    const intPart = s.slice(0, s.length - scale);
    let fracPart = s.slice(s.length - scale);
    if (!keepTrailingZeros) {
      fracPart = fracPart.replace(/0+$/, '');
    }
    return (neg ? '-' : '') + intPart + (fracPart ? '.' + fracPart : '');
  }

  function roundHalfUpScaled(intVal, fromScale, toScale) {
    if (toScale >= fromScale) {
      return intVal * Math.pow(10, toScale - fromScale);
    }
    const factor = Math.pow(10, fromScale - toScale);
    const sign = intVal < 0 ? -1 : 1;
    const abs = Math.abs(intVal);
    const q = Math.floor(abs / factor);
    const r = abs % factor;
    return sign * (r * 2 >= factor ? q + 1 : q);
  }

  function formatFracDisplay(n, d) {
    if (n === 0) return '0';
    const sign = n < 0 ? '-' : '';
    const an = Math.abs(n), ad = Math.abs(d);
    const g = gcd(an, ad);
    const sn = an / g, sd = ad / g;
    if (sd === 1) return sign + String(sn);
    if (sn > sd) {
      const w = Math.floor(sn / sd);
      const r = sn % sd;
      return r === 0 ? sign + String(w) : `${sign}${w} [[${r}/${sd}]]`;
    }
    return `${sign}[[${sn}/${sd}]]`;
  }

  function formatFracAnswer(n, d) {
    if (n === 0) return '0';
    const sign = n < 0 ? '-' : '';
    const an = Math.abs(n), ad = Math.abs(d);
    const g = gcd(an, ad);
    const sn = an / g, sd = ad / g;
    if (sd === 1) return sign + String(sn);
    if (sn > sd) {
      const w = Math.floor(sn / sd);
      const r = sn % sd;
      return r === 0 ? sign + String(w) : `${sign}${w} ${r}/${sd}`;
    }
    return `${sign}${sn}/${sd}`;
  }

  const NAME_POOL = [
    { zh: '小明', en: 'Ming' },
    { zh: '小欣', en: 'Yan' },
    { zh: '子軒', en: 'Hin' },
    { zh: '梓晴', en: 'Ching' },
    { zh: '樂兒', en: 'Lok' },
    { zh: '嘉豪', en: 'Ho' },
    { zh: '凱琳', en: 'Kaitlyn' },
    { zh: '逸朗', en: 'Long' }
  ];

  const ADULT_POOL = [
    { zh: '陳老師', en: 'Mr. Chan' },
    { zh: '林老師', en: 'Miss Lam' },
    { zh: '媽媽', en: 'Mum' },
    { zh: '爸爸', en: 'Dad' },
    { zh: '店東', en: 'the shopkeeper' }
  ];

  const GEO_PALETTES = [
    { fill: '#e0ecf5', stroke: '#335c81', accent: '#b43c32' },
    { fill: '#dcfce7', stroke: '#166534', accent: '#0369a1' },
    { fill: '#fef3c7', stroke: '#92400e', accent: '#b91c1c' },
    { fill: '#e0e7ff', stroke: '#3730a3', accent: '#be185d' }
  ];

  const FORMULA_NOTES = [
    {
      key: 'frac_dec',
      label: '分數與小數',
      cards: [
        {
          title: '異分母分數加減',
          points: [
            '先找各分母的最小公倍數（LCM）通分。',
            '分子相加減，分母保持不變。',
            '結果必須約至最簡分數（分子分母同除以最大公因數 HCF）。',
            '帶分數減法若分數部分不夠減，先向整數借 1 化成分數再減。'
          ]
        },
        {
          title: '小數乘除與近似值',
          points: [
            '小數乘法先當整數相乘，再依因數小數位總和從右向左點小數點。',
            '善用分配律簡算：a × c ± b × c = (a ± b) × c。',
            '取近似值時，指定「小數點後 N 位」必須保留末尾 0（如 2.50）。'
          ]
        }
      ]
    },
    {
      key: 'alg_eq',
      label: '代數與方程',
      cards: [
        {
          title: '代數式化簡',
          points: [
            '同類項（相同字母）才可相加減，如 6x + 2x = 8x。',
            '單獨一個字母代表係數 1，如 9m + m = 10m。',
            '數字與含未知數的項不可合併。'
          ]
        },
        {
          title: '解方程要訣',
          points: [
            '方程必須同時有「未知數」與「等號（＝）」；無等號只是代數式。',
            '等號兩邊同加、同減、同乘或同除（0 除外）。',
            '合併型方程 ax + bx = c，先併成 (a + b)x = c 再求解。'
          ]
        }
      ]
    },
    {
      key: 'avg_app',
      label: '平均數與應用',
      cards: [
        {
          title: '基本公式',
          points: [
            '平均數 = 總數 ÷ 項數。',
            '總數 = 平均數 × 項數。',
            '數據中的「0」仍佔 1 項，計算平均數時不可漏除。'
          ]
        },
        {
          title: '反推與新成員',
          points: [
            '求未知項：目標總數（目標平均 × 項數）− 已知項之和。',
            '新成員加入：新成員數值 = 加入後總數 − 原本總數。'
          ]
        }
      ]
    },
    {
      key: 'geo_area',
      label: '周界與面積',
      cards: [
        {
          title: '平面圖形面積',
          points: [
            '平行四邊形面積 = 底 × 對應高（斜邊是干擾資訊）。',
            '三角形面積 = 底 × 高 ÷ 2。',
            '梯形面積 = (上底 + 下底) × 高 ÷ 2。'
          ]
        },
        {
          title: '常見陷阱',
          points: [
            '確認「高」與「底」互相垂直，切勿誤乘斜邊。',
            '留意題目單位（cm / m）是否一致，面積記得寫平方單位。'
          ]
        }
      ]
    }
  ];

  function renderAvgDataHTML(vals, unit, highlightZero) {
    const chips = vals.map(v => {
      const isZero = highlightZero && String(v).trim() === '0';
      return `<span class="avg-chip${isZero ? ' is-zero' : ''}">${v} ${unit}</span>`;
    }).join('');
    return `<div class="avg-chip-row">${chips}</div>`;
  }

  let _seq = 0;
  function makeId(prefix) {
    _seq += 1;
    return `DYN-${prefix}-${Date.now()}-${_seq}-${randInt(10, 99)}`;
  }

  // ===== U1: 異分母分數加減／通分母 =====
  function genFrAdd() {
    const pairs = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [3, 6], [4, 6], [5, 6], [3, 8], [4, 10], [6, 8], [4, 12], [6, 9], [5, 10]];
    const [d1, d2] = pick(pairs);
    const n1 = randInt(1, d1 - 1);
    const n2 = randInt(1, d2 - 1);
    const w1 = randInt(0, 2);
    const w2 = randInt(0, 2);
    const den = lcm(d1, d2);
    const num = (w1 * d1 + n1) * (den / d1) + (w2 * d2 + n2) * (den / d2);
    const f1 = w1 > 0 ? `${w1} [[${n1}/${d1}]]` : `[[${n1}/${d1}]]`;
    const f2 = w2 > 0 ? `${w2} [[${n2}/${d2}]]` : `[[${n2}/${d2}]]`;
    const ans = formatFracAnswer(num, den);
    const g = gcd(num, den);
    const impAlt = (num > den && (num / g) % (den / g) !== 0) ? [`${num / g}/${den / g}`] : [];
    return {
      id: makeId('U1A'), sig: `fradd:${w1}_${n1}/${d1}+${w2}_${n2}/${d2}`,
      scope: 'core', isDynamic: true, unit: 'U1', topic: 'L1–L3', subtype: 'frac_add',
      type: 'FR', diff: (w1 || w2) ? 'L2' : 'L1', needsSimplify: true,
      prompt: `計算：${f1} ＋ ${f2}（以最簡分數作答）`,
      answer: ans, aliases: impAlt,
      step1Hint: `先找分母 ${d1} 和 ${d2} 的最小公倍數（LCM）通分，再將分子相加並約至最簡。`,
      errorHint: `通分母 ${den}：分子相加得 ${num}/${den}，約至最簡為 ${ans}。`,
      source: '動態參數題（U1 異分母分數加法）'
    };
  }

  function genFrSub() {
    const pairs = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [3, 6], [4, 6], [5, 6], [3, 8], [6, 8], [4, 12], [6, 9]];
    const [d1, d2] = pick(pairs);
    const den = lcm(d1, d2);
    const w1 = randInt(1, 3), n1 = randInt(1, d1 - 1);
    const w2 = randInt(0, w1 - 1), n2 = randInt(1, d2 - 1);
    const num1 = (w1 * d1 + n1) * (den / d1);
    const num2 = (w2 * d2 + n2) * (den / d2);
    const needBorrow = (n1 * (den / d1)) < (n2 * (den / d2));
    const diff = num1 - num2;
    const f1 = `${w1} [[${n1}/${d1}]]`;
    const f2 = w2 > 0 ? `${w2} [[${n2}/${d2}]]` : `[[${n2}/${d2}]]`;
    const ans = formatFracAnswer(diff, den);
    const g = gcd(diff, den);
    const impAlt = (diff > den && (diff / g) % (den / g) !== 0) ? [`${diff / g}/${den / g}`] : [];
    return {
      id: makeId('U1S'), sig: `frsub:${w1}_${n1}/${d1}-${w2}_${n2}/${d2}`,
      scope: 'core', isDynamic: true, unit: 'U1', topic: 'L4–L6',
      subtype: needBorrow ? 'frac_sub_borrow' : 'frac_sub',
      type: 'FR', diff: needBorrow ? 'L3' : 'L2', needsSimplify: true,
      prompt: `計算：${f1} － ${f2}（以最簡分數作答）`,
      answer: ans, aliases: impAlt,
      step1Hint: needBorrow
        ? `分母通分至 ${den} 後分數部分不夠減，先向整數借 1 化成分數再減。`
        : `先將分母 ${d1} 和 ${d2} 通分至 ${den}，再分別相減並約至最簡。`,
      errorHint: `通分母 ${den}：${num1}/${den} − ${num2}/${den} = ${diff}/${den} = ${ans}。`,
      source: '動態參數題（U1 異分母分數減法）'
    };
  }

  function genFrLcd() {
    const triples = [[2, 3, 4], [2, 4, 6], [3, 4, 6], [2, 3, 5], [3, 6, 9], [4, 6, 8], [2, 5, 10], [3, 5, 6]];
    const [a, b, c] = pick(triples);
    const ans = lcm(lcm(a, b), c);
    return {
      id: makeId('U1L'), sig: `frlcd:${a}_${b}_${c}`,
      scope: 'core', isDynamic: true, unit: 'U1', topic: 'L1', subtype: 'frac_lcd',
      type: 'FR', diff: 'L1',
      prompt: `要將分母為 ${a}、${b} 和 ${c} 的三個分數通分，最小公分母是多少？`,
      answer: String(ans), aliases: [],
      step1Hint: `先求 ${a} 和 ${b} 的最小公倍數，再與 ${c} 求最小公倍數。`,
      errorHint: `LCM(${a}, ${b}) = ${lcm(a, b)}，再與 ${c} 得最小公分母 ${ans}。`,
      source: '動態參數題（U1 通分母基礎）'
    };
  }

  // ===== U2: 小數乘除／近似值／移位／分配律 =====
  function genDecMul() {
    const aInt = randInt(12, 95);
    const aScale = pick([1, 2]);
    const bInt = randInt(11, 89);
    const bScale = 1;
    const prodInt = aInt * bInt;
    const prodScale = aScale + bScale;
    const aStr = formatScaledDecimal(aInt, aScale);
    const bStr = formatScaledDecimal(bInt, bScale);
    const ans = formatScaledDecimal(prodInt, prodScale);
    return {
      id: makeId('U2M'), sig: `dmul:${aStr}x${bStr}`,
      scope: 'core', isDynamic: true, unit: 'U2', topic: 'L7–L8',
      subtype: prodScale >= 3 ? 'dec_mul_3dp' : 'dec_mul_2dp',
      type: 'DEC', diff: prodScale >= 3 ? 'L3' : 'L2',
      prompt: `計算：${aStr} × ${bStr}`,
      answer: ans, aliases: [],
      step1Hint: `先當作整數 ${aInt} × ${bInt} 計算，兩個因數共有 ${prodScale} 位小數。`,
      errorHint: `${aInt} × ${bInt} = ${prodInt}，從右向左數 ${prodScale} 位點小數點得 ${ans}。`,
      source: '動態參數題（U2 小數乘法）'
    };
  }

  function genDecShift() {
    const a = randInt(23, 87);
    const b = randInt(14, 49);
    const prod = a * b;
    const s1 = pick([1, 2, 3]);
    const s2 = pick([1, 2]);
    const aStr = formatScaledDecimal(a, s1);
    const bStr = formatScaledDecimal(b, s2);
    const ans = formatScaledDecimal(prod, s1 + s2);
    return {
      id: makeId('U2S'), sig: `dshift:${aStr}x${bStr}`,
      scope: 'core', isDynamic: true, unit: 'U2', topic: 'L7', subtype: 'dec_shift',
      type: 'DEC', diff: 'L1',
      prompt: `已知 ${a} × ${b} = ${prod}，那麼 ${aStr} × ${bStr} = ？`,
      answer: ans, aliases: [],
      step1Hint: `數一數兩個因數的小數位數加起來共有幾位，把 ${prod} 的小數點向左移相同位數。`,
      errorHint: `共有 ${s1} + ${s2} = ${s1 + s2} 位小數，所以答案是 ${ans}。`,
      source: '動態參數題（U2 已知積移位）'
    };
  }

  function genDecDistributive() {
    const cInt = pick([25, 50, 125]);
    const cScale = cInt === 125 ? 3 : 2;
    const baseDiff = pick([1, 2, 4, 5, 10]);
    const bInt = randInt(15, 95);
    const aInt = baseDiff * 100 + bInt;
    const aStr = formatScaledDecimal(aInt, 2);
    const bStr = formatScaledDecimal(bInt, 2);
    const cStr = formatScaledDecimal(cInt, cScale);
    const ans = formatScaledDecimal(baseDiff * 100 * cInt, 2 + cScale);
    return {
      id: makeId('U2D2'), sig: `ddist:${aStr}-${bStr}x${cStr}`,
      scope: 'core', isDynamic: true, unit: 'U2', topic: 'L9', subtype: 'dec_distributive',
      type: 'DEC', diff: 'L3',
      prompt: `利用分配律簡算：${aStr} × ${cStr} − ${bStr} × ${cStr}`,
      answer: ans, aliases: [],
      step1Hint: `兩項都有相同因數 ${cStr}，試先計算 (${aStr} − ${bStr})。`,
      errorHint: `(${aStr} − ${bStr}) × ${cStr} = ${baseDiff} × ${cStr} = ${ans}。`,
      source: '動態參數題（U2 分配律簡算）'
    };
  }

  function genDecDiv() {
    const divInt = pick([2, 4, 5, 8, 12, 15, 25]);
    const qInt = randInt(12, 95);
    const qScale = pick([1, 2]);
    const dividendStr = formatScaledDecimal(qInt * divInt, qScale);
    const ans = formatScaledDecimal(qInt, qScale);
    return {
      id: makeId('U2V'), sig: `ddiv:${dividendStr}/${divInt}`,
      scope: 'core', isDynamic: true, unit: 'U2', topic: 'L10–L11', subtype: 'dec_div',
      type: 'DEC', diff: 'L2',
      prompt: `計算：${dividendStr} ÷ ${divInt}`,
      answer: ans, aliases: [],
      step1Hint: `直式除法中，商的小數點要與被除數的小數點對齊。`,
      errorHint: `${dividendStr} ÷ ${divInt} = ${ans}。`,
      source: '動態參數題（U2 小數除法）'
    };
  }

  function genDecRnd() {
    const forceZero = Math.random() < 0.5;
    const toScale = pick([1, 2]);
    let numInt;
    if (forceZero) {
      const base = randInt(1, 9);
      if (toScale === 2) {
        numInt = base * 1000 + randInt(1, 8) * 100 + 90 + randInt(6, 9);
      } else {
        numInt = base * 1000 + 900 + randInt(5, 9) * 10 + randInt(0, 9);
      }
    } else {
      numInt = randInt(11, 89) * randInt(11, 49);
    }
    const rawStr = formatScaledDecimal(numInt, 3, true);
    const roundedInt = roundHalfUpScaled(numInt, 3, toScale);
    const ansExact = formatScaledDecimal(roundedInt, toScale, true);
    return {
      id: makeId('U2R'), sig: `drnd:${rawStr}:${toScale}`,
      scope: 'core', isDynamic: true, unit: 'U2', topic: 'L12',
      subtype: forceZero ? 'dec_rnd_zero' : 'dec_rnd',
      type: 'DEC', diff: forceZero ? 'L3' : 'L2',
      strictZeros: true, roundPlaces: toScale,
      prompt: `將 ${rawStr} 四捨五入取近似值至小數點後 ${toScale} 位。`,
      answer: ansExact, aliases: [],
      step1Hint: `看小數點後第 ${toScale + 1} 位數字決定是否進位；結果須寫足 ${toScale} 位小數（必要時末尾補 0）。`,
      errorHint: `${rawStr} 取至小數點後 ${toScale} 位為 ${ansExact}（指定位數時末尾 0 須保留）。`,
      source: '動態參數題（U2 取近似值與補零）'
    };
  }

  // ===== U3: 代數式化簡與概念 =====
  function genAlgSimp() {
    const v = pick(['x', 'y', 'a', 'm', 'k']);
    const a = randInt(2, 9);
    const b = randInt(1, 7);
    const c = randInt(1, 12);
    const op = Math.random() < 0.65 ? '+' : '-';
    const coeff = op === '+' ? a + b : a - b;
    if (coeff <= 0) return genAlgSimp();
    const bPart = b === 1 ? v : `${b}${v}`;
    const opZh = op === '+' ? '＋' : '−';
    const ans = `${coeff === 1 ? '' : coeff}${v}+${c}`;
    return {
      id: makeId('U3S'), sig: `algs:${a}${v}${op}${b}${v}+${c}`,
      scope: 'core', isDynamic: true, unit: 'U3', topic: 'L13–L14', subtype: 'alg_simp',
      type: 'ALG', diff: 'L2',
      prompt: `化簡代數式：${a}${v} ＋ ${c} ${opZh} ${bPart}`,
      answer: ans, aliases: [`${c}+${coeff === 1 ? '' : coeff}${v}`],
      step1Hint: `先把含相同未知數「${v}」的同類項合併，常數 ${c} 保持獨立。`,
      errorHint: `(${a} ${op} ${b})${v} + ${c} = ${ans}。`,
      source: '動態參數題（U3 代數式化簡）'
    };
  }

  function genAlgConcept() {
    const v = pick(['x', 'y', 'a', 'p']);
    const n1 = randInt(2, 9);
    const n2 = randInt(3, 18);
    const askEq = Math.random() < 0.5;
    const eqOpt = `${n1}${v} + ${n2} = ${n1 * 3 + n2}`;
    const expr1 = `${n1}${v} + ${n2}`;
    const expr2 = `${n2} − ${n1}${v}`;
    const arith = `${n1} × 4 + ${n2} = ${n1 * 4 + n2}`;
    const opts = askEq
      ? [`A. ${expr1}`, `B. ${arith}`, `C. ${eqOpt}`, `D. ${expr2}`]
      : [`A. ${eqOpt}`, `B. ${n1}${v} = ${n2}`, `C. ${expr1}`, `D. ${arith}`];
    return {
      id: makeId('U3C'), sig: `algc:${askEq ? 'eq' : 'ex'}:${v}:${n1}:${n2}`,
      scope: 'core', isDynamic: true, unit: 'U3', topic: 'L13', subtype: 'alg_concept',
      type: 'ALG', diff: 'L1',
      prompt: askEq ? '下列哪一項是「方程」？' : '下列哪一項是「代數式」（不是方程也不是算式）？',
      options: opts,
      answer: 'C', aliases: [],
      step1Hint: '「方程」必須同時有「未知數」與「等號（=）」；只有未知數沒有等號的是「代數式」。',
      errorHint: askEq
        ? `C 項「${eqOpt}」同時含有未知數 ${v} 與等號，因此是方程。`
        : `C 項「${expr1}」含有未知數 ${v} 但沒有等號，因此是代數式。`,
      source: '動態參數題（U3 概念辨識）'
    };
  }

  // ===== U4: 簡易方程 =====
  function genEqSolve() {
    const v = pick(['x', 'y', 'z', 'm', 'k']);
    const mode = pick(['one', 'two', 'combine', 'frac']);
    if (mode === 'one') {
      const ans = randInt(4, 35);
      const add = randInt(5, 29);
      const rhs = ans + add;
      return {
        id: makeId('U4O'), sig: `eq1:${v}+${add}=${rhs}`,
        scope: 'core', isDynamic: true, unit: 'U4', topic: 'L15–L16', subtype: 'eq_one_step',
        type: 'EQ', diff: 'L1',
        prompt: `解方程：${v} + ${add} = ${rhs}，求 ${v}。`,
        answer: String(ans), aliases: [`${v}=${ans}`],
        step1Hint: `等號兩邊同時減去 ${add}。`,
        errorHint: `${v} = ${rhs} − ${add} = ${ans}。`,
        source: '動態參數題（U4 一步方程）'
      };
    }
    if (mode === 'two') {
      const ans = randInt(3, 18);
      const a = randInt(2, 7);
      const b = randInt(3, 25);
      const rhs = a * ans + b;
      return {
        id: makeId('U4T'), sig: `eq2:${a}${v}+${b}=${rhs}`,
        scope: 'core', isDynamic: true, unit: 'U4', topic: 'L17–L18', subtype: 'eq_two_step',
        type: 'EQ', diff: 'L2',
        prompt: `解方程：${a}${v} + ${b} = ${rhs}，求 ${v}。`,
        answer: String(ans), aliases: [`${v}=${ans}`],
        step1Hint: `先將兩邊同時減去 ${b}，再用結果除以 ${a}。`,
        errorHint: `${a}${v} = ${rhs} − ${b} = ${a * ans}，所以 ${v} = ${ans}。`,
        source: '動態參數題（U4 兩步方程）'
      };
    }
    if (mode === 'frac') {
      const d = pick([7, 8, 9, 11, 13, 17]);
      const n2 = randInt(1, d - 3);
      const ansN = randInt(1, d - n2 - 1);
      const rhsN = n2 + ansN;
      const ans = formatFracAnswer(ansN, d);
      return {
        id: makeId('U4F'), sig: `eqf:${v}+${n2}/${d}=${rhsN}/${d}`,
        scope: 'core', isDynamic: true, unit: 'U4', topic: 'L17', subtype: 'eq_frac',
        type: 'EQ', diff: 'L3', needsSimplify: true,
        prompt: `解方程：${v} ＋ [[${n2}/${d}]] ＝ [[${rhsN}/${d}]]，求 ${v}（以最簡分數作答）。`,
        answer: ans, aliases: [`${v}=${ans}`],
        step1Hint: `等號兩邊同減 [[${n2}/${d}]]，分母相同可直接分子相減，記得約至最簡。`,
        errorHint: `${v} = (${rhsN} − ${n2})/${d} = ${ansN}/${d}，約簡後為 ${ans}。`,
        source: '動態參數題（U4 分數方程）'
      };
    }
    const ans = randInt(3, 15);
    const a = randInt(2, 6);
    const b = randInt(2, 6);
    const rhs = (a + b) * ans;
    return {
      id: makeId('U4C'), sig: `eqc:${a}${v}+${b}${v}=${rhs}`,
      scope: 'core', isDynamic: true, unit: 'U4', topic: 'L18', subtype: 'eq_combine',
      type: 'EQ', diff: 'L3',
      prompt: `解方程：${a}${v} + ${b}${v} = ${rhs}，求 ${v}。`,
      answer: String(ans), aliases: [`${v}=${ans}`],
      step1Hint: `先把左邊同類項合併：${a}${v} + ${b}${v} = ${a + b}${v}。`,
      errorHint: `${a + b}${v} = ${rhs}，所以 ${v} = ${rhs} ÷ ${a + b} = ${ans}。`,
      source: '動態參數題（U4 合併型方程）'
    };
  }

  // ===== U5: 平均數（雙重動態模板 + 修復 with Leo + c<=0 防呆） =====
  function genAvgZeroTrap() {
    const student = pick(NAME_POOL);
    const count = 4;
    let avg = randInt(4, 12);
    let total = avg * count;
    let a = randInt(2, avg + 3);
    let b = randInt(2, avg + 2);
    let c = total - a - b;
    let guard = 0;
    while (c <= 0 && guard < 20) {
      avg = randInt(5, 12);
      total = avg * count;
      a = randInt(2, avg + 2);
      b = randInt(2, avg + 2);
      c = total - a - b;
      guard++;
    }
    if (c <= 0) {
      avg = 6; total = 24; a = 8; b = 9; c = 7;
    }
    const vals = [a, 0, b, c];
    return {
      id: makeId('U5Z'), sig: `avgz:${vals.join(',')}`,
      scope: 'core', isDynamic: true, unit: 'U5', topic: 'L19–L20', subtype: 'avg_zero_trap',
      type: 'AVG', diff: 'L2', unitLabel: '本',
      extraHtml: renderAvgDataHTML(vals, '本', true),
      prompt: `${student.zh}連續 ${count} 週的借書數量如下，請問平均每週借書多少本？`,
      answer: String(avg), aliases: [],
      step1Hint: '數據中的「0」也算作 1 週，項數是 4 而不是 3。',
      errorHint: `總數 = ${a} + 0 + ${b} + ${c} = ${total} 本；平均 = ${total} ÷ ${count} = ${avg} 本。`,
      source: '動態參數題（U5 平均數・含 0 陷阱）'
    };
  }

  function genAvgTargetReverse() {
    const student = pick(NAME_POOL);
    const targetAvg = randInt(80, 92);
    const totalTarget = targetAvg * 4;
    const finalNeed = randInt(74, 98);
    const prevSum = totalTarget - finalNeed;
    const base = Math.floor(prevSum / 3);
    const prev = [base, base, prevSum - base * 2];
    const d = randInt(-4, 4);
    if (prev[0] + d >= 65 && prev[0] + d <= 98 && prev[1] - d >= 65 && prev[1] - d <= 98) {
      prev[0] += d;
      prev[1] -= d;
    }
    return {
      id: makeId('U5T'), sig: `avgt:${prev.join(',')}:${targetAvg}`,
      scope: 'core', isDynamic: true, unit: 'U5', topic: 'L21', subtype: 'avg_target_reverse',
      type: 'AVG', diff: 'L3', unitLabel: '分',
      prompt: `${student.zh}前 3 次測驗分數分別是 ${prev.join('、')} 分。若希望 4 次平均達到 ${targetAvg} 分，第 4 次要考多少分？`,
      answer: String(finalNeed), aliases: [],
      step1Hint: `先用「${targetAvg} × 4」算出 4 次目標總分，再減去前 3 次總分。`,
      errorHint: `目標總分 = ${totalTarget}，前 3 次總分 = ${prevSum}，第 4 次需 ${totalTarget} − ${prevSum} = ${finalNeed} 分。`,
      source: '動態參數題（U5 平均數反推）'
    };
  }

  function genAvgNewMember() {
    const student = pick(NAME_POOL);
    const prevN = pick([4, 5, 6]);
    const prevAvg = randInt(34, 48);
    const delta = pick([1, 2, -1]);
    const newAvg = prevAvg + delta;
    const totalN = prevN + 1;
    const prevSum = prevAvg * prevN;
    const totalSum = newAvg * totalN;
    const memberVal = totalSum - prevSum;
    if (memberVal <= 20 || memberVal >= 80) return genAvgNewMember();
    return {
      id: makeId('U5M'), sig: `avgm:${prevN}:${prevAvg}:${newAvg}`,
      scope: 'core', isDynamic: true, unit: 'U5', topic: 'L21', subtype: 'avg_new_member',
      type: 'AVG', diff: 'L3', unitLabel: '千克',
      prompt: `原本 ${prevN} 位同學平均體重 ${prevAvg} 千克，加入${student.zh}（${student.en}）後，${totalN} 人平均變成 ${newAvg} 千克。${student.zh}重多少千克？`,
      answer: String(memberVal), aliases: [],
      step1Hint: `先分別算出「${totalN} 人總體重」和「原本 ${prevN} 人總體重」，再相減。`,
      errorHint: `${newAvg} × ${totalN} − ${prevAvg} × ${prevN} = ${totalSum} − ${prevSum} = ${memberVal} 千克。`,
      source: '動態參數題（U5 新成員加入）'
    };
  }

  // ===== U6: 多邊形面積（含動態配色與斜邊干擾） =====
  function genGeoPara() {
    const pal = pick(GEO_PALETTES);
    const b = randInt(6, 18);
    const h = randInt(4, 14);
    const slant = h + randInt(2, 5);
    const area = b * h;
    const svgHtml = `<svg width="280" height="128" viewBox="0 0 280 128">
      <polygon points="62,24 238,24 198,100 22,100" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2.5"/>
      <line x1="90" y1="24" x2="90" y2="100" stroke="${pal.accent}" stroke-width="2" stroke-dasharray="5,3"/>
      <polyline points="90,90 100,90 100,100" fill="none" stroke="${pal.accent}" stroke-width="1.8"/>
      <text x="110" y="120" text-anchor="middle" font-size="13" fill="#1e293b" font-weight="700">${b} cm</text>
      <text x="98" y="66" font-size="13" fill="${pal.accent}" font-weight="700">${h} cm</text>
      <text x="234" y="66" font-size="12" fill="#64748b">${slant} cm</text>
    </svg>`;
    return {
      id: makeId('U6P'), sig: `gpara:${b}x${h}`,
      scope: 'core', isDynamic: true, unit: 'U6', topic: 'L22', subtype: 'geo_para',
      type: 'GEO', diff: 'L1', unitLabel: 'cm²', svgHtml,
      prompt: `平行四邊形的底是 ${b} cm，對應高是 ${h} cm，斜邊長 ${slant} cm，求面積（cm²）。`,
      answer: String(area), aliases: [`${area}cm²`, `${area}cm2`],
      step1Hint: `平行四邊形面積 = 底 × 對應高（斜邊 ${slant} cm 不是高）。`,
      errorHint: `${b} × ${h} = ${area} cm²（切勿誤乘斜邊 ${slant} cm）。`,
      source: '動態參數題（U6 平行四邊形面積）'
    };
  }

  function genGeoTri() {
    const pal = pick(GEO_PALETTES);
    const b = randInt(3, 12) * 2;
    const h = randInt(5, 16);
    const area = (b * h) / 2;
    const svgHtml = `<svg width="280" height="128" viewBox="0 0 280 128">
      <polygon points="45,100 235,100 125,24" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2.5"/>
      <line x1="125" y1="24" x2="125" y2="100" stroke="${pal.accent}" stroke-width="2" stroke-dasharray="5,3"/>
      <polyline points="125,90 135,90 135,100" fill="none" stroke="${pal.accent}" stroke-width="1.8"/>
      <text x="140" y="120" text-anchor="middle" font-size="13" fill="#1e293b" font-weight="700">${b} m</text>
      <text x="134" y="66" font-size="13" fill="${pal.accent}" font-weight="700">${h} m</text>
    </svg>`;
    return {
      id: makeId('U6T'), sig: `gtri:${b}x${h}`,
      scope: 'core', isDynamic: true, unit: 'U6', topic: 'L23', subtype: 'geo_tri',
      type: 'GEO', diff: 'L1', unitLabel: 'm²', svgHtml,
      prompt: `三角形的底是 ${b} m，高是 ${h} m，求面積（m²）。`,
      answer: String(area), aliases: [`${area}m²`, `${area}m2`],
      step1Hint: `三角形面積 = 底 × 高 ÷ 2，最後記得除以 2。`,
      errorHint: `${b} × ${h} ÷ 2 = ${area} m²。`,
      source: '動態參數題（U6 三角形面積）'
    };
  }

  function genGeoTrap() {
    const pal = pick(GEO_PALETTES);
    const top = randInt(4, 12);
    const bot = top + randInt(3, 10);
    const h = randInt(2, 6) * 2;
    const area = ((top + bot) * h) / 2;
    const svgHtml = `<svg width="280" height="132" viewBox="0 0 280 132">
      <polygon points="80,28 195,28 235,100 45,100" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2.5"/>
      <line x1="100" y1="28" x2="100" y2="100" stroke="${pal.accent}" stroke-width="2" stroke-dasharray="5,3"/>
      <polyline points="100,90 110,90 110,100" fill="none" stroke="${pal.accent}" stroke-width="1.8"/>
      <text x="138" y="20" text-anchor="middle" font-size="13" fill="#1e293b" font-weight="700">${top} cm</text>
      <text x="140" y="120" text-anchor="middle" font-size="13" fill="#1e293b" font-weight="700">${bot} cm</text>
      <text x="108" y="68" font-size="13" fill="${pal.accent}" font-weight="700">${h} cm</text>
    </svg>`;
    return {
      id: makeId('U6Z'), sig: `gtrap:${top},${bot}x${h}`,
      scope: 'core', isDynamic: true, unit: 'U6', topic: 'L24', subtype: 'geo_trap',
      type: 'GEO', diff: 'L2', unitLabel: 'cm²', svgHtml,
      prompt: `梯形上底 ${top} cm，下底 ${bot} cm，高 ${h} cm，求面積（cm²）。`,
      answer: String(area), aliases: [`${area}cm²`, `${area}cm2`],
      step1Hint: `先將上底 ${top} 與下底 ${bot} 相加，再乘高 ÷ 2。`,
      errorHint: `(${top} + ${bot}) × ${h} ÷ 2 = ${area} cm²。`,
      source: '動態參數題（U6 梯形面積）'
    };
  }


  // === Missing diff coverage: U3 L3, U5 L1, U6 L3 ===
  function genAlgExpandL3() {
    const v = pick(['x', 'y', 'a', 'm']);
    const k = randInt(2, 5);
    const c = randInt(2, 6);
    const sub = randInt(1, k - 1);
    const coeff = k - sub;
    const constTerm = k * c;
    const ans = `${coeff === 1 ? '' : coeff}${v}+${constTerm}`;
    return {
      id: makeId('U3X'), sig: `algx:${k}(${v}+${c})-${sub}${v}`,
      scope: 'core', isDynamic: true, unit: 'U3', topic: 'L12', subtype: 'alg_expand_l3',
      type: 'ALG', diff: 'L3',
      prompt: `展開並化簡：${k}(${v} + ${c}) − ${sub === 1 ? '' : sub}${v}`,
      answer: ans, aliases: [`${constTerm}+${coeff === 1 ? '' : coeff}${v}`],
      errorHint: `展開得 ${k}${v} + ${constTerm} − ${sub === 1 ? '' : sub}${v} = ${ans}。`,
      source: '動態參數題（U3 展開化簡）'
    };
  }

  function genAvgBasicL1() {
    const n = pick([3, 4, 5]);
    const avg = randInt(10, 40);
    const total = avg * n;
    const vals = [];
    let rem = total;
    for (let i = 0; i < n - 1; i++) {
      const d = randInt(-6, 6);
      const v = Math.max(1, avg + d);
      vals.push(v);
      rem -= v;
    }
    if (rem <= 0) return genAvgBasicL1();
    vals.push(rem);
    return {
      id: makeId('U5B'), sig: `avgb:${vals.join(',')}`,
      scope: 'core', isDynamic: true, unit: 'U5', topic: 'L17', subtype: 'avg_basic_l1',
      type: 'AVG', diff: 'L1',
      prompt: `求 ${vals.join('、')} 這 ${n} 個數的平均數。`,
      answer: String(avg), aliases: [],
      errorHint: `總和 = ${total}，平均數 = ${total} ÷ ${n} = ${avg}。`,
      source: '動態參數題（U5 基礎平均數）'
    };
  }

  function genGeoReverseL3() {
    const shape = pick(['tri', 'trap']);
    if (shape === 'tri') {
      const b = randInt(6, 18);
      const h = randInt(4, 14);
      const area = (b * h) / 2;
      if (!Number.isInteger(area)) return genGeoReverseL3();
      return {
        id: makeId('U6RL'), sig: `grtri:${area}:${b}`,
        scope: 'core', isDynamic: true, unit: 'U6', topic: 'L22', subtype: 'geo_rev_tri',
        type: 'GEO', diff: 'L3', unitLabel: 'cm',
        prompt: `一個三角形面積是 ${area} cm²，底長 ${b} cm，對應的高是多少 cm？`,
        answer: String(h), aliases: [`${h}cm`],
        errorHint: `反求高必先 × 2：${area} × 2 ÷ ${b} = ${h} cm。`,
        source: '動態參數題（U6 面積反求高）'
      };
    }
    const top = randInt(4, 12);
    const bot = top + randInt(2, 10);
    const h = randInt(3, 12);
    const sum = top + bot;
    const area = (sum * h) / 2;
    if (!Number.isInteger(area)) return genGeoReverseL3();
    return {
      id: makeId('U6RZ'), sig: `grtrap:${area}:${top}:${bot}`,
      scope: 'core', isDynamic: true, unit: 'U6', topic: 'L23', subtype: 'geo_rev_trap',
      type: 'GEO', diff: 'L3', unitLabel: 'm',
      prompt: `一個梯形面積是 ${area} m²，上底 ${top} m、下底 ${bot} m，求它的高（m）。`,
      answer: String(h), aliases: [`${h}m`],
      errorHint: `反求高：${area} × 2 ÷ (${top} + ${bot}) = ${h} m。`,
      source: '動態參數題（U6 梯形反求高）'
    };
  }

  const GENERATORS_BY_UNIT = {
    U1: [genFrAdd, genFrSub, genFrLcd],
    U2: [genDecMul, genDecShift, genDecDistributive, genDecDiv, genDecRnd],
    U3: [genAlgSimp, genAlgConcept, genAlgExpandL3],
    U4: [genEqSolve],
    U5: [genAvgBasicL1, genAvgZeroTrap, genAvgTargetReverse, genAvgNewMember],
    U6: [genGeoPara, genGeoTri, genGeoTrap, genGeoReverseL3]
  };

  function generateForUnits(targetUnits, howMany, diffFilter) {
    const fns = [];
    const list = (targetUnits && targetUnits.length) ? targetUnits : Object.keys(GENERATORS_BY_UNIT);
    list.forEach(uid => {
      if (GENERATORS_BY_UNIT[uid]) fns.push(...GENERATORS_BY_UNIT[uid]);
    });
    if (!fns.length) return [];
    const out = [];
    const usedSigs = new Set();
    let tries = 0;
    while (out.length < howMany && tries < howMany * 14) {
      tries++;
      const q = pick(fns)();
      if (diffFilter && diffFilter !== 'all' && q.diff !== diffFilter) continue;
      if (usedSigs.has(q.sig)) continue;
      usedSigs.add(q.sig);
      out.push(q);
    }
    return out;
  }

  global.MATH_GEN = {
    randInt,
    pick,
    gcd,
    lcm,
    formatScaledDecimal,
    roundHalfUpScaled,
    NAME_POOL,
    ADULT_POOL,
    GEO_PALETTES,
    FORMULA_NOTES,
    renderAvgDataHTML,
    generateForUnits
  };
})(window);
