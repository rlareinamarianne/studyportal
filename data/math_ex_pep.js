/* 數學科延伸題庫（內地人教版全學年） — data/math_ex_pep.js
 * 範圍：人教版五上（U1–U6）＋五下（U1–U8）＋四下（平均數），共 86 份分層作業精選。
 * 來源標籤：sourceType = 'pep'（內地版）。
 */
(function (global) {
  'use strict';

  const MATH_EX_PEP_MODULES = [
    { id: 'EX-PEP-U2', relatedUnit: 'U2', sourceType: 'pep', title: '內地版｜小數乘除與近似值（分層變式）', desc: '來源：人教版五上 U1 小數乘法、U3 小數除法' },
    { id: 'EX-PEP-U3', relatedUnit: 'U3', sourceType: 'pep', title: '內地版｜代數式與規律表達', desc: '來源：人教版五上 U5（含字母表示數、規律與易錯辨析）' },
    { id: 'EX-PEP-U4', relatedUnit: 'U4', sourceType: 'pep', title: '內地版｜簡易方程與實際問題', desc: '來源：人教版五上 U5 簡易方程（14 課時）' },
    { id: 'EX-PEP-U5', relatedUnit: 'U5', sourceType: 'pep', title: '內地版｜平均數基礎與移多補少', desc: '來源：人教版四下 U8 平均數' },
    { id: 'EX-PEP-U6', relatedUnit: 'U6', sourceType: 'pep', title: '內地版｜多邊形面積與轉化推導', desc: '來源：人教版五上 U6 多邊形的面積' },
    { id: 'EX-PEP-G5B', crossTopic: true, sourceType: 'pep', title: '內地版（跨課題）｜數對、可能性與五下精選', desc: '含位置、可能性、因數倍數、長方體與正方體、找次品' }
  ];

  const MATH_EX_PEP_BANK = [
    // ==================== EX-PEP-U2 ====================
    { id: 'PEP-U2-01', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U2', topic: 'EX-PEP-U2', relatedUnit: 'U2', type: 'CAL', diff: 'L2',
      prompt: '【簡便運算】用乘法分配律計算：1.25 × 8.8', answer: '11', aliases: [],
      errorHint: '拆成 1.25 × (8 + 0.8) = 10 + 1 = 11。', source: '人教版五上 U1' },
    { id: 'PEP-U2-02', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U2', topic: 'EX-PEP-U2', relatedUnit: 'U2', type: 'WP', diff: 'L2', unitLabel: '個',
      prompt: '【去尾法】做一個蛋糕需要 0.32 kg 麵粉，現有 4 kg 麵粉，最多可以做多少個這樣的蛋糕？', answer: '12', aliases: ['12個'],
      errorHint: '4 ÷ 0.32 = 12.5，剩下的麵粉不夠做 1 個，須用「去尾法」取 12 個。', source: '人教版五上 U3' },
    { id: 'PEP-U2-03', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U2', topic: 'EX-PEP-U2', relatedUnit: 'U2', type: 'CMP', diff: 'L2',
      prompt: '不計算，比較大小：3.6 ÷ 0.8 （　） 3.6', answer: '>', options: ['>', '<', '='],
      errorHint: '一個大於 0 的數除以小於 1 的數，商反而比被除數大。', source: '人教版五上 U3' },

    // ==================== EX-PEP-U4 ====================
    { id: 'PEP-U4-01', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U4', topic: 'EX-PEP-U4', relatedUnit: 'U4', type: 'EQ', diff: 'L2',
      prompt: '解方程：6x − 35 = 13，x = ？', answer: '8', aliases: ['x=8'],
      errorHint: '兩邊同加 35 得 6x = 48，再同除以 6 得 x = 8。', source: '人教版五上 U5' },
    { id: 'PEP-U4-02', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U4', topic: 'EX-PEP-U4', relatedUnit: 'U4', type: 'WP', diff: 'L3', unitLabel: '小時',
      prompt: '【相遇問題】甲乙兩車從相距 450 km 的兩地同時相向開出，甲車時速 48 km，乙車時速 42 km，幾小時後相遇？', answer: '5', aliases: ['5小時', 'x=5'],
      errorHint: '(48 + 42)x = 450 → 90x = 450 → x = 5 小時。', source: '人教版五上 U5' },

    // ==================== EX-PEP-U5 ====================
    { id: 'PEP-U5-01', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U5', topic: 'EX-PEP-U5', relatedUnit: 'U5', type: 'AVG', diff: 'L2', unitLabel: '個',
      prompt: '【移多補少】四位同學收集膠樽數量分別為 14, 12, 11, 15 個，平均每人收集了多少個？', answer: '13', aliases: ['13個'],
      errorHint: '(14+12+11+15) ÷ 4 = 52 ÷ 4 = 13 個。', source: '人教版四下 U8' },

    // ==================== EX-PEP-U6 ====================
    { id: 'PEP-U6-01', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U6', topic: 'EX-PEP-U6', relatedUnit: 'U6', type: 'GEO', diff: 'L2', unitLabel: 'm²',
      prompt: '一塊三角形菜地底長 16 m，高是底的一半，這塊菜地的面積是多少 m²？', answer: '64', aliases: ['64m²', '64m2'],
      errorHint: '高 = 16 ÷ 2 = 8 m，面積 = 16 × 8 ÷ 2 = 64 m²。', source: '人教版五上 U6' },
    { id: 'PEP-U6-02', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U6', topic: 'EX-PEP-U6', relatedUnit: 'U6', type: 'GEO', diff: 'L3', unitLabel: 'cm²',
      prompt: '一個梯形如果上底增加 4 cm 就變成正方形，且面積增加 12 cm²。原梯形的面積是多少 cm²？', answer: '24', aliases: ['24cm²', '24cm2'],
      errorHint: '增加的是底 4 cm 的三角形，高 = 12×2÷4 = 6 cm（亦即正方形邊長），故下底 6、上底 2，原面積 (2+6)×6÷2 = 24 cm²。', source: '人教版五上 U6 拓展' },

    // ==================== EX-PEP-U3 (Batch Expansion) ====================
    { id: 'PEP-U3-01', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U3', topic: 'EX-PEP-U3', relatedUnit: 'U3', type: 'ALG', diff: 'L2',
      prompt: '【易錯】一個兩位數，十位數字是 a，個位數字是 b，這個兩位數應如何用代數式表示？', answer: '10a+b', aliases: ['b+10a'],
      errorHint: '十位數字 a 代表 10a，加上個位 b 得 10a + b（切勿寫成 ab）。', source: '人教版五上 U5 第 01 課時 #2' },
    { id: 'PEP-U3-02', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U3', topic: 'EX-PEP-U3', relatedUnit: 'U3', type: 'ALG', diff: 'L3',
      prompt: '按規律排列的數列：a+1、a+4、a+7、a+10……當 a = 18 時，第 12 個數是多少？', answer: '52', aliases: [],
      errorHint: '第 n 項是 a + 1 + 3(n − 1) = a + 3n − 2；第 12 項為 a + 34 = 18 + 34 = 52。', source: '人教版五上 U5 第 01 課時 #11' },
    { id: 'PEP-U3-03', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U3', topic: 'EX-PEP-U3', relatedUnit: 'U3', type: 'MC', diff: 'L2',
      prompt: '把 3x − 5 錯寫成 3(x − 5)，計算結果比正確答案怎樣？', answer: 'C',
      options: ['A. 多 10', 'B. 少 5', 'C. 少 10', 'D. 一樣'],
      errorHint: '3(x − 5) = 3x − 15，比 3x − 5 少了 10。', source: '人教版五上 U5 第 03 課時 #1' },
    { id: 'PEP-U3-04', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U3', topic: 'EX-PEP-U3', relatedUnit: 'U3', type: 'ALG', diff: 'L3',
      prompt: '【火柴規律】照著排成一排的正方形，1 個用 4 根小棒，2 個用 7 根，3 個用 10 根……排 21 個正方形共需要多少根小棒？', answer: '64', aliases: ['64根'],
      errorHint: '規律為 3n + 1，代入 n = 21：3 × 21 + 1 = 64 根。', source: '人教版五上 U5 第 04 課時 #11' },

    // ==================== EX-PEP-U4 (Batch Expansion) ====================
    { id: 'PEP-U4-03', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U4', topic: 'EX-PEP-U4', relatedUnit: 'U4', type: 'WP', diff: 'L2', unitLabel: 'g',
      prompt: '【天平消元】同一個水瓶，倒進 2 杯水連瓶重 360 g，倒進 4 杯水連瓶重 480 g。空瓶重多少 g？', answer: '240', aliases: ['240g'],
      errorHint: '2 杯水 = 480 − 360 = 120 g → 1 杯水 60 g → 空瓶 = 360 − 120 = 240 g。', source: '人教版五上 U5 第 06 課時 #6' },
    { id: 'PEP-U4-04', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U4', topic: 'EX-PEP-U4', relatedUnit: 'U4', type: 'EQ', diff: 'L3',
      prompt: '【同解方程】方程 x + 3 = 9.6 與 mx = 23.1 有相同的解，求 m 的值。', answer: '3.5', aliases: ['m=3.5'],
      errorHint: '先解 x = 6.6，代入 6.6m = 23.1 → m = 23.1 ÷ 6.6 = 3.5。', source: '人教版五上 U5 第 08 課時 #11' },
    { id: 'PEP-U4-05', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U4', topic: 'EX-PEP-U4', relatedUnit: 'U4', type: 'EQ', diff: 'L3',
      prompt: '【數論方程】兩自然數相除商 6 餘 2，被除數、除數、商與餘數的和是 45，求被除數。', answer: '32', aliases: [],
      errorHint: '設除數為 b，被除數為 6b + 2；(6b+2) + b + 6 + 2 = 45 → 7b = 35 → b = 5，被除數 = 32。', source: '人教版五上 U5 第 12 課時 #8' },
    { id: 'PEP-U4-06', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U4', topic: 'EX-PEP-U4', relatedUnit: 'U4', type: 'WP', diff: 'L3', unitLabel: 'km',
      prompt: '【順流逆流】一艘船順流行駛需 6 小時，逆流返回需 8 小時，已知水速為 2 km/h，求兩地距離（km）。', answer: '96', aliases: ['96km'],
      errorHint: '設靜水船速 x：6(x + 2) = 8(x − 2) → 2x = 28 → x = 14，距離 = 6 × 16 = 96 km。', source: '人教版五上 U5 第 14 課時 #4' },
    { id: 'PEP-U4-07', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U4', topic: 'EX-PEP-U4', relatedUnit: 'U4', type: 'WP', diff: 'L3', unitLabel: '個',
      prompt: '【硬幣問題】儲蓄罐裡有 1 元和 5 角硬幣共 30 個，合計 25 元。1 元硬幣有多少個？', answer: '20', aliases: ['20個'],
      errorHint: '設 1 元有 x 個：x + 0.5(30 − x) = 25 → 0.5x = 10 → x = 20 個。', source: '人教版五上 U5 第 13 課時 #4' },
    { id: 'PEP-U4-08', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U4', topic: 'EX-PEP-U4', relatedUnit: 'U4', type: 'WP', diff: 'L3', unitLabel: '分鐘',
      prompt: '【距中點相遇】甲步行每分鐘 60 m，乙騎車每分鐘 190 m，兩人從兩地同時相向出發，在距中點 65 m 處相遇。相遇用了幾分鐘？', answer: '1', aliases: ['1分鐘'],
      errorHint: '距中點 65 m 表示快者比慢者多走 2 × 65 = 130 m；時間 = 130 ÷ (190 − 60) = 1 分鐘。', source: '人教版五上 U5 第 14 課時 #10' },

    // ==================== EX-PEP-U5 (Batch Expansion) ====================
    { id: 'PEP-U5-02', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U5', topic: 'EX-PEP-U5', relatedUnit: 'U5', type: 'AVG', diff: 'L1',
      prompt: '兩個數的平均數是 155，其中一個數是 80，另一個數是多少？', answer: '230', aliases: [],
      errorHint: '兩數總和 = 155 × 2 = 310，另一個數 = 310 − 80 = 230。', source: '人教版四下 U8 第 1 課時 #1' },
    { id: 'PEP-U5-03', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U5', topic: 'EX-PEP-U5', relatedUnit: 'U5', type: 'AVG', diff: 'L2', unitLabel: '分',
      prompt: '語文和數學兩科平均分是 91 分，加上英語後三科平均分提高了 2 分。英語考了多少分？', answer: '97', aliases: ['97分'],
      errorHint: '三科總分 = 93 × 3 = 279，兩科總分 = 91 × 2 = 182，英語 = 279 − 182 = 97 分。', source: '人教版四下 U8 第 1 課時 #2' },
    { id: 'PEP-U5-04', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U5', topic: 'EX-PEP-U5', relatedUnit: 'U5', type: 'AVG', diff: 'L3', unitLabel: 'm/分',
      prompt: '【經典陷阱】上山速度 50 m/分，用了 12 分鐘；原路下山速度 75 m/分。求往返的平均速度（m/分）。', answer: '60', aliases: [],
      errorHint: '單程 = 50 × 12 = 600 m，下山 600 ÷ 75 = 8 分；均速 = 總路程 1200 ÷ 總時間 20 = 60 m/分（非 62.5）。', source: '人教版四下 U8 第 1 課時 #6' },
    { id: 'PEP-U5-05', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U5', topic: 'EX-PEP-U5', relatedUnit: 'U5', type: 'AVG', diff: 'L3', unitLabel: '分',
      prompt: '甲乙兩人和 195 分，乙丙兩人和 196 分，甲丙兩人和 191 分。三人的平均分是多少分？', answer: '97', aliases: ['97分'],
      errorHint: '三人和 = (195 + 196 + 191) ÷ 2 = 291；平均 = 291 ÷ 3 = 97 分。', source: '人教版四下 U8 第 1 課時 #8' },
    { id: 'PEP-U5-06', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U5', topic: 'EX-PEP-U5', relatedUnit: 'U5', type: 'AVG', diff: 'L3', unitLabel: 'kg',
      prompt: '【加權平均】某班女生人數是男生的一半，男生平均體重 35 kg，女生平均體重 32 kg，全班平均體重是多少 kg？', answer: '34', aliases: ['34kg'],
      errorHint: '設女生 1 份、男生 2 份：(2×35 + 1×32) ÷ 3 = 102 ÷ 3 = 34 kg。', source: '人教版四下 U8 第 1 課時 #10' },

    // ==================== EX-PEP-U6 (Batch Expansion) ====================
    { id: 'PEP-U6-03', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U6', topic: 'EX-PEP-U6', relatedUnit: 'U6', type: 'GEO', diff: 'L2', unitLabel: 'cm²',
      prompt: '【高必小於斜邊】平行四邊形的兩條鄰邊長分別是 10 cm 和 5 cm，其中一條高是 8 cm。它的面積是多少 cm²？', answer: '40', aliases: ['40cm²', '40cm2'],
      errorHint: '高（8 cm）必小於斜邊，所以 8 cm 只能對應底 5 cm，面積 = 5 × 8 = 40 cm²。', source: '人教版五上 U6 第 01 課時 #1' },
    { id: 'PEP-U6-04', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U6', topic: 'EX-PEP-U6', relatedUnit: 'U6', type: 'GEO', diff: 'L2', unitLabel: '根',
      prompt: '【等差堆疊】一堆鋼管最上層 1 根，最下層 8 根，每相鄰兩層相差 1 根。這堆鋼管共有多少根？', answer: '36', aliases: ['36根'],
      errorHint: '共 8 層，套用梯形公式：(1 + 8) × 8 ÷ 2 = 36 根。', source: '人教版五上 U6 第 03 課時 #1' },
    { id: 'PEP-U6-05', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U6', topic: 'EX-PEP-U6', relatedUnit: 'U6', type: 'GEO', diff: 'L3', unitLabel: 'cm²',
      prompt: '一個梯形面積 1800 cm²，上底 34 cm、下底 66 cm。從上底右側垂線切出一個直角三角形，該三角形面積是多少 cm²？', answer: '576', aliases: ['576cm²', '576cm2'],
      errorHint: '先求高：1800 × 2 ÷ (34 + 66) = 36 cm；三角形底 = 66 − 34 = 32 cm，面積 = 32 × 36 ÷ 2 = 576 cm²。', source: '人教版五上 U6 第 03 課時 #11' },
    { id: 'PEP-U6-06', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U6', topic: 'EX-PEP-U6', relatedUnit: 'U6', type: 'GEO', diff: 'L3', unitLabel: 'm²',
      prompt: '【公頃換算】一塊面積 0.48 公頃（1 公頃 = 10,000 m²）的平行四邊形地，高 60 m。劃出底長 45 m 以外的三角形種菜，種菜面積是多少 m²？', answer: '1050', aliases: ['1050m²', '1050m2'],
      errorHint: '0.48 公頃 = 4800 m² → 底 = 4800 ÷ 60 = 80 m → 三角形底 = 80 − 45 = 35 m → 35 × 60 ÷ 2 = 1050 m²。', source: '人教版五上 U6 第 02 課時 #13' },
    { id: 'PEP-U6-07', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U6', topic: 'EX-PEP-U6', relatedUnit: 'U6', type: 'GEO', diff: 'L3', unitLabel: 'm²',
      prompt: '一塊梯形菜園上底 12 m、下底 28 m、高 3 m，中間垂直開了一條寬 1.5 m 的小路，實際種菜面積是多少 m²？', answer: '55.5', aliases: ['55.5m²', '55.5m2'],
      errorHint: '梯形總面積 = (12+28)×3÷2 = 60 m²，扣除小路 1.5×3 = 4.5 m²，得 55.5 m²。', source: '人教版五上 U6 第 04 課時 #10' },
    { id: 'PEP-U6-08', scope: 'ext', sourceType: 'pep', unit: 'EX-PEP-U6', topic: 'EX-PEP-U6', relatedUnit: 'U6', type: 'GEO', diff: 'L3', unitLabel: 'cm²',
      prompt: '【方格比例陷阱】方格紙每格邊長 2 cm，某腳印近似梯形（上底 3 格、下底 12 格、高 5 格），實際面積約多少 cm²？', answer: '150', aliases: ['150cm²', '150cm2'],
      errorHint: '先換算真實長度：上底 6 cm、下底 24 cm、高 10 cm → (6+24)×10÷2 = 150 cm²。', source: '人教版五上 U6 第 05 課時 #10' },

    // ==================== L1 概念與 L3 壓軸補強 =====================
    {"id": "PEP-U1-L1-01", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-G5B", "topic": "EX-PEP-G5B", "relatedUnit": "U1", "type": "MC", "diff": "L1", "prompt": "【概念】把 1 個蛋糕平均分成 8 份，取其中的 3 份是？", "answer": "B", "options": ["A. 1/8", "B. 3/8", "C. 8/3", "D. 3/5"], "errorHint": "分數表示部分佔整體的幾分之幾：3 ÷ 8 = 3/8。", "source": "人教版五下 U4（L1 概念）"},
    {"id": "PEP-U1-L1-02", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-G5B", "topic": "EX-PEP-G5B", "relatedUnit": "U1", "type": "MC", "diff": "L1", "prompt": "【概念】下列哪一個是假分數？", "answer": "C", "options": ["A. 2/5", "B. 3/7", "C. 9/4", "D. 1/2"], "errorHint": "分子大於或等於分母的分數稱為假分數，故為 9/4。", "source": "人教版五下 U4（L1 概念）"},
    {"id": "PEP-U1-L1-03", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-G5B", "topic": "EX-PEP-G5B", "relatedUnit": "U1", "type": "MC", "diff": "L1", "prompt": "【概念】分數的基本性質：分子和分母同時乘或除以同一個不為 0 的數，分數的大小會怎樣？", "answer": "A", "options": ["A. 不變", "B. 變大", "C. 變小", "D. 無法確定"], "errorHint": "分子分母同乘或同除同一個非零數，分數大小不變。", "source": "人教版五下 U4（L1 概念）"},
    {"id": "PEP-U1-L1-04", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-G5B", "topic": "EX-PEP-G5B", "relatedUnit": "U1", "type": "FR", "diff": "L1", "prompt": "將 [[9/10]] − [[2/5]] 算至最簡分數。", "answer": "1/2", "aliases": ["5/10"], "errorHint": "通分母 10：9/10 − 4/10 = 5/10 = 1/2。", "source": "人教版五下 U6（L1 概念）"},
    {"id": "PEP-U1-L3-01", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-G5B", "topic": "EX-PEP-G5B", "relatedUnit": "U1", "type": "FR", "diff": "L3", "prompt": "計算：[[11/12]] − [[1/3]] − [[1/4]]（最簡分數）", "answer": "1/3", "aliases": ["4/12"], "errorHint": "通分母 12：11/12 − 4/12 − 3/12 = 4/12 = 1/3。", "source": "人教版五下 U6（L3 壓軸）"},
    {"id": "PEP-U1-L3-02", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-G5B", "topic": "EX-PEP-G5B", "relatedUnit": "U1", "type": "FR", "diff": "L3", "prompt": "計算：[[5/6]] − [[1/2]] + [[1/3]]（最簡分數）", "answer": "2/3", "aliases": ["4/6"], "errorHint": "通分母 6：5/6 − 3/6 + 2/6 = 4/6 = 2/3。", "source": "人教版五下 U6（L3 壓軸）"},
    {"id": "PEP-U1-L3-03", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-G5B", "topic": "EX-PEP-G5B", "relatedUnit": "U1", "type": "FR", "diff": "L3", "prompt": "計算：1[[11/12]] − [[5/6]]（最簡分數）", "answer": "1 1/12", "aliases": ["13/12"], "errorHint": "通分母 12：23/12 − 10/12 = 13/12 = 1 1/12。", "source": "人教版五下 U6（L3 壓軸）"},
    {"id": "PEP-U1-L3-04", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-G5B", "topic": "EX-PEP-G5B", "relatedUnit": "U1", "type": "MC", "diff": "L3", "prompt": "【概念壓軸】喝一杯牛奶，先喝半杯加水加滿，再喝半杯又加滿，最後全部喝完。喝的水和牛奶哪個多？", "answer": "C", "options": ["A. 牛奶多", "B. 水多", "C. 一樣多（各 1 杯）", "D. 無法判斷"], "errorHint": "總共加了 1/2 + 1/2 = 1 杯水，牛奶原本也是 1 杯，故一樣多。", "source": "人教版五下 U6（L3 壓軸）"},
    {"id": "PEP-U2-L1-01", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U2", "topic": "EX-PEP-U2", "relatedUnit": "U2", "type": "MC", "diff": "L1", "prompt": "【概念】一個大於 0 的數乘以 0.8，積一定比原數怎樣？", "answer": "B", "options": ["A. 大", "B. 小", "C. 相等", "D. 無法比較"], "errorHint": "乘以小於 1 的正數，積會變小。", "source": "人教版五上 U1（L1 概念）"},
    {"id": "PEP-U2-L1-02", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U2", "topic": "EX-PEP-U2", "relatedUnit": "U2", "type": "MC", "diff": "L1", "prompt": "【概念】用「四捨五入法」把 4.96 保留一位小數是？", "answer": "C", "options": ["A. 4.9", "B. 4.0", "C. 5.0", "D. 5"], "errorHint": "百分位是 6 進位，且指定一位小數須保留末尾 0 寫作 5.0。", "source": "人教版五上 U1（L1 概念）"},
    {"id": "PEP-U2-L3-01", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U2", "topic": "EX-PEP-U2", "relatedUnit": "U2", "type": "MC", "diff": "L3", "prompt": "【進一法】每輛小貨車最多載 2.5 噸貨物，現有 11 噸貨物，至少需要幾輛貨車才能一次運完？", "answer": "B", "options": ["A. 4 輛", "B. 5 輛", "C. 4.4 輛", "D. 6 輛"], "errorHint": "11 ÷ 2.5 = 4.4，剩餘貨物仍需 1 輛車，採進一法為 5 輛。", "source": "人教版五上 U3（L3 壓軸）"},
    {"id": "PEP-U2-L3-02", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U2", "topic": "EX-PEP-U2", "relatedUnit": "U2", "type": "MC", "diff": "L3", "prompt": "【去尾法】每套校服需用布 2.2 米，現有 15 米布，最多可以做幾套校服？", "answer": "A", "options": ["A. 6 套", "B. 7 套", "C. 6.8 套", "D. 8 套"], "errorHint": "15 ÷ 2.2 ≈ 6.81，不足 1 套不能湊成，採去尾法為 6 套。", "source": "人教版五上 U3（L3 壓軸）"},
    {"id": "PEP-U3-L1-01", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U3", "topic": "EX-PEP-U3", "relatedUnit": "U3", "type": "MC", "diff": "L1", "prompt": "【概念】a² 表示什麼意思？", "answer": "B", "options": ["A. a + a", "B. a × a", "C. 2 × a", "D. a + 2"], "errorHint": "平方表示該數與自己相乘：a² = a × a。", "source": "人教版五上 U5（L1 概念）"},
    {"id": "PEP-U3-L1-02", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U3", "topic": "EX-PEP-U3", "relatedUnit": "U3", "type": "MC", "diff": "L1", "prompt": "【概念】下列哪一項省略乘號寫得正確？", "answer": "C", "options": ["A. 6 × 7 = 67", "B. b × 5 = b5", "C. b × 5 = 5b", "D. a × a = 2a"], "errorHint": "數字與字母相乘時，數字寫在字母前面，省略乘號寫作 5b。", "source": "人教版五上 U5（L1 概念）"},
    {"id": "PEP-U3-L1-03", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U3", "topic": "EX-PEP-U3", "relatedUnit": "U3", "type": "MC", "diff": "L1", "prompt": "【概念】一個偶數用 2n 表示，它後面緊鄰的偶數是？", "answer": "A", "options": ["A. 2n + 2", "B. 2n + 1", "C. 2n − 1", "D. 4n"], "errorHint": "相鄰兩個偶數相差 2，故後面緊鄰的偶數是 2n + 2。", "source": "人教版五上 U5（L1 概念）"},
    {"id": "PEP-U3-L3-01", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U3", "topic": "EX-PEP-U3", "relatedUnit": "U3", "type": "ALG", "diff": "L3", "prompt": "【規律】用小棒擺成一排三角形，1 個用 3 根、2 個用 5 根、3 個用 7 根……擺 100 個三角形需幾根？", "answer": "201", "unitLabel": "根", "errorHint": "規律為 2n + 1，代入 n = 100：2 × 100 + 1 = 201 根。", "source": "人教版五上 U5（L3 壓軸）"},
    {"id": "PEP-U3-L3-02", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U3", "topic": "EX-PEP-U3", "relatedUnit": "U3", "type": "ALG", "diff": "L3", "prompt": "【化簡】化簡：4(x + y) − (x + y)", "answer": "3x+3y", "aliases": ["3(x+y)"], "errorHint": "把 (x + y) 看成整體：4 − 1 = 3 個 (x + y)，即 3x + 3y。", "source": "人教版五上 U5（L3 壓軸）"},
    {"id": "PEP-U3-L3-03", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U3", "topic": "EX-PEP-U3", "relatedUnit": "U3", "type": "ALG", "diff": "L3", "prompt": "【概念壓軸】當 a = 2、b = 3、c = 5 時，(a + b + c) × 4 的值是多少？", "answer": "40", "errorHint": "(2 + 3 + 5) × 4 = 10 × 4 = 40。", "source": "人教版五上 U5（L3 壓軸）"},
    {"id": "PEP-U3-L3-04", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U3", "topic": "EX-PEP-U3", "relatedUnit": "U3", "type": "ALG", "diff": "L3", "prompt": "【易錯】將一個十位是 b、個位是 a 的兩位數用代數式表示。", "answer": "10b+a", "aliases": ["a+10b"], "errorHint": "十位數字 b 代表 10b，個位是 a，故寫作 10b + a。", "source": "人教版五上 U5 第 01 課時 #6（L3 壓軸）"},
    {"id": "PEP-U4-L1-01", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U4", "topic": "EX-PEP-U4", "relatedUnit": "U4", "type": "MC", "diff": "L1", "prompt": "【概念】「方程」與「等式」的關係是？", "answer": "A", "options": ["A. 方程一定是等式，等式不一定是方程", "B. 等式一定是方程", "C. 兩者毫無關係", "D. 方程一定不含未知數"], "errorHint": "方程是含有未知數的等式。", "source": "人教版五上 U5（L1 概念）"},
    {"id": "PEP-U4-L1-02", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U4", "topic": "EX-PEP-U4", "relatedUnit": "U4", "type": "MC", "diff": "L1", "prompt": "【概念】在 3+5=8、7y=21、x+y=z、3x+4=48、59+4m 中，方程共有幾個？", "answer": "B", "options": ["A. 2 個", "B. 3 個", "C. 4 個", "D. 5 個"], "errorHint": "方程有 7y=21、x+y=z、3x+4=48，共 3 個。", "source": "人教版五上 U5 第 05 課時 #11（L1 概念）"},
    {"id": "PEP-U4-L1-03", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U4", "topic": "EX-PEP-U4", "relatedUnit": "U4", "type": "MC", "diff": "L1", "prompt": "【概念】下列哪個步驟可以驗證方程的解是否正確？", "answer": "C", "options": ["A. 再解一次", "B. 看數字大不大", "C. 把解代回原方程看左右是否相等", "D. 問同學"], "errorHint": "檢驗方法是將求得的未知數值代回原方程驗算。", "source": "人教版五上 U5（L1 概念）"},
    {"id": "PEP-U4-L3-01", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U4", "topic": "EX-PEP-U4", "relatedUnit": "U4", "type": "EQ", "diff": "L3", "prompt": "【參數】已知 x = 5 是方程 mx − m + 1 = 13 的解，求 m。", "answer": "3", "aliases": ["m=3"], "errorHint": "代入 x = 5：5m − m + 1 = 13 → 4m = 12 → m = 3。", "source": "人教版五上 U5 第 09 課時 #6（L3 壓軸）"},
    {"id": "PEP-U5-L1-01", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U5", "topic": "EX-PEP-U5", "relatedUnit": "U5", "type": "MC", "diff": "L1", "prompt": "【概念】已知一組數的平均數是 12，這組數共有 5 個，總和是多少？", "answer": "C", "options": ["A. 17", "B. 24", "C. 60", "D. 2.4"], "errorHint": "總和 = 平均數 × 項數 = 12 × 5 = 60。", "source": "人教版四下 U8（L1 概念）"},
    {"id": "PEP-U5-L1-02", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U5", "topic": "EX-PEP-U5", "relatedUnit": "U5", "type": "MC", "diff": "L1", "prompt": "【概念】小明所在泳池的平均水深是 1.2 m，身高 1.35 m 的他不會游泳，走入池中一定安全嗎？", "answer": "B", "options": ["A. 一定安全", "B. 不一定，深水區可能超過 1.35 m", "C. 池底一定是平的", "D. 無法得知"], "errorHint": "平均水深不等於處處都是 1.2 m，深水處可能遠超 1.35 m。", "source": "人教版四下 U8（L1 概念）"},
    {"id": "PEP-U5-L1-03", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U5", "topic": "EX-PEP-U5", "relatedUnit": "U5", "type": "AVG", "diff": "L1", "prompt": "【概念】三個數的平均數是 14，已知其中兩個數是 10 和 16，第三個數是多少？", "answer": "16", "errorHint": "總和 = 14 × 3 = 42；第三數 = 42 − 10 − 16 = 16。", "source": "人教版四下 U8（L1 概念）"},
    {"id": "PEP-U6-L1-01", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U6", "topic": "EX-PEP-U6", "relatedUnit": "U6", "type": "MC", "diff": "L1", "prompt": "【概念】把兩個完全一樣的三角形，可以拼成一個？", "answer": "A", "options": ["A. 平行四邊形", "B. 圓形", "C. 五邊形", "D. 梯形"], "errorHint": "兩個完全一樣的三角形必能拼成平行四邊形，故三角形面積 = 底×高÷2。", "source": "人教版五上 U6（L1 概念）"},
    {"id": "PEP-U6-L1-02", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U6", "topic": "EX-PEP-U6", "relatedUnit": "U6", "type": "MC", "diff": "L1", "prompt": "【概念】1 公頃等於多少平方米？", "answer": "B", "options": ["A. 1,000 m²", "B. 10,000 m²", "C. 100,000 m²", "D. 1,000,000 m²"], "errorHint": "1 公頃（hm²）= 100 m × 100 m = 10,000 m²。", "source": "人教版五上 U6（L1 概念）"},
    {"id": "PEP-U6-L3-01", "scope": "ext", "sourceType": "pep", "unit": "EX-PEP-U6", "topic": "EX-PEP-U6", "relatedUnit": "U6", "type": "GEO", "diff": "L3", "unitLabel": "m²", "prompt": "【等差堆疊】一塊梯形草坪上底 14 m、下底 26 m、高 5 m，面積是多少 m²？", "answer": "100", "aliases": ["100m²", "100m2"], "errorHint": "(14 + 26) × 5 ÷ 2 = 40 × 5 ÷ 2 = 100 m²。", "source": "人教版五上 U6（L3 壓軸）"},
    // ==================== EX-PEP-G5B (Cross-Topic Grade 5 Term 2 / Beyond P5A Core) ====================
    { id: 'PEP-XT-01', scope: 'ext', crossTopic: true, term: 2, curriculumScope: 'p5b_ext', outOfP5ACore: true, sourceType: 'pep', unit: 'EX-PEP-G5B', topic: 'EX-PEP-G5B', type: 'MC', diff: 'L1',
      prompt: '【跨課題・位置】數對 (4, 3) 中的 4 和 3 分別代表什麼？', answer: 'A',
      options: ['A. 第 4 列、第 3 行', 'B. 第 3 列、第 4 行', 'C. 第 4 行、第 4 列'],
      errorHint: '數對規則為「先列後行」：(列, 行)。', source: '人教版五上 U2' },
    { id: 'PEP-XT-02', scope: 'ext', crossTopic: true, term: 2, curriculumScope: 'p5b_ext', outOfP5ACore: true, sourceType: 'pep', unit: 'EX-PEP-G5B', topic: 'EX-PEP-G5B', type: 'MC', diff: 'L1',
      prompt: '【跨課題・可能性】袋中有 8 個紅球、2 個白球，任意摸 1 個，摸到哪種顏色的可能性大？', answer: 'A',
      options: ['A. 紅球', 'B. 白球', 'C. 一樣大'],
      errorHint: '數量越多，被摸到的可能性越大。', source: '人教版五上 U4' },
    { id: 'PEP-XT-03', scope: 'ext', crossTopic: true, term: 2, curriculumScope: 'p5b_ext', outOfP5ACore: true, sourceType: 'pep', unit: 'EX-PEP-G5B', topic: 'EX-PEP-G5B', type: 'CAL', diff: 'L2', unitLabel: 'cm³',
      prompt: '【跨課題・五下長方體】一個長方體木箱長 5 cm、寬 4 cm、高 3 cm，它的體積是多少 cm³？', answer: '60', aliases: ['60cm³', '60cm3'],
      errorHint: '長方體體積 = 長 × 寬 × 高 = 5 × 4 × 3 = 60 cm³。', source: '人教版五下 U3' },
    { id: 'PEP-XT-04', scope: 'ext', crossTopic: true, term: 2, curriculumScope: 'p5b_ext', outOfP5ACore: true, sourceType: 'pep', unit: 'EX-PEP-G5B', topic: 'EX-PEP-G5B', type: 'MC', diff: 'L2',
      prompt: '【跨課題・五下因數倍數】以下哪個數既是 2 的倍數，又是 3 和 5 的倍數？', answer: 'C',
      options: ['A. 15', 'B. 20', 'C. 30', 'D. 45'],
      errorHint: '同時是 2、3、5 的倍數必須是 30 的倍數（個位為 0 且各位數字和為 3 的倍數）。', source: '人教版五下 U2' },
    { id: 'PEP-XT-05', scope: 'ext', crossTopic: true, term: 2, curriculumScope: 'p5b_ext', outOfP5ACore: true, sourceType: 'pep', unit: 'EX-PEP-G5B', topic: 'EX-PEP-G5B', type: 'MC', diff: 'L3',
      prompt: '【跨課題・五下找次品】有 9 顆外觀相同的零件，其中 1 顆較輕（次品）。用天平至少稱幾次能保證找出次品？', answer: 'B',
      options: ['A. 1 次', 'B. 2 次', 'C. 3 次', 'D. 4 次'],
      errorHint: '盡量平均分成 3 份（3, 3, 3）：第 1 次確定在哪 3 顆，第 2 次從中取 2 顆稱即可找出，共 2 次。', source: '人教版五下 U8' },
    { id: 'PEP-XT-06', scope: 'ext', crossTopic: true, term: 2, curriculumScope: 'p5b_ext', outOfP5ACore: true, sourceType: 'pep', unit: 'EX-PEP-G5B', topic: 'EX-PEP-G5B', type: 'MC', diff: 'L2',
      prompt: '【跨課題・五下打電話】老師要通知 7 名學生集合，每通知 1 人需要 1 分鐘（知道消息的學生也可幫忙通知），最快幾分鐘能全部通知到？', answer: 'B',
      options: ['A. 2 分鐘', 'B. 3 分鐘', 'C. 4 分鐘', 'D. 7 分鐘'],
      errorHint: '第 1 分鐘知情人數 2 人、第 2 分鐘 4 人、第 3 分鐘 8 人（老師+7 位學生），最快 3 分鐘。', source: '人教版五下 U6' }
  ];

  global.MATH_EX_PEP_MODULES = MATH_EX_PEP_MODULES;
  global.MATH_EX_PEP_BANK = MATH_EX_PEP_BANK;
})(typeof window !== 'undefined' ? window : globalThis);
