/* 數學科延伸題庫（香港版＋樂思） — data/math_ex_hk.js
 * 範圍：香港教材全學年（第一至四批 37 份，已套用 E-HK1～E-HK9 勘誤及 EMF 方程還原）與樂思延伸精選。
 * 來源標籤：sourceType = 'hk'（香港教材）| 'lloyds'（樂思）。
 */
(function (global) {
  'use strict';

  const MATH_EX_HK_MODULES = [
    { id: 'EX-HK-U1', relatedUnit: 'U1', sourceType: 'hk', title: '香港版｜異分母分數加減與應用', desc: '來源：香港教材第一批（核心對應 U1）' },
    { id: 'EX-HK-U2', relatedUnit: 'U2', sourceType: 'hk', title: '香港版｜小數乘除、餘數與四則混合', desc: '來源：香港教材第三、四批（已修正 E-HK9）' },
    { id: 'EX-HK-U3', relatedUnit: 'U3', sourceType: 'hk', title: '香港版｜代數式與大數估算', desc: '來源：香港教材第二批（核心對應 U3）' },
    { id: 'EX-HK-U4', relatedUnit: 'U4', sourceType: 'hk', title: '香港版｜簡易方程與應用（EMF 還原）', desc: '來源：香港教材第四批（3 份 .docx 向量圖已還原）' },
    { id: 'EX-HK-U5', relatedUnit: 'U5', sourceType: 'hk', title: '香港版｜平均數估計與圖表極值', desc: '來源：香港教材第四批（已修正 E-HK8）' },
    { id: 'EX-HK-U6', relatedUnit: 'U6', sourceType: 'hk', title: '香港版｜多邊形面積與拼接應用', desc: '來源：香港教材第二、四批（核心對應 U6）' },
    { id: 'EX-HK-FRMUL', crossTopic: true, sourceType: 'hk', title: '香港版（跨課題）｜分數乘除與四則混合', desc: '五年級全學年延伸：分數乘法、除法與應用' },
    { id: 'EX-LL-CORE', relatedUnit: 'U2', sourceType: 'lloyds', title: '樂思｜進階應用與高階挑戰', desc: '來源：《樂思小學數學同步練習》及《輕鬆齊闖關》5年級' }
  ];

  const MATH_EX_HK_BANK = [
    // ==================== EX-HK-U1 ====================
    { id: 'HK-U1-01', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U1', topic: 'EX-HK-U1', relatedUnit: 'U1', type: 'FR', diff: 'L2',
      prompt: '計算：[[3/4]] + [[5/6]] − [[7/12]]（約至最簡）', answer: '1', aliases: ['12/12'],
      errorHint: '通分至公分母 12：9/12 + 10/12 − 7/12 = 12/12 = 1。', source: '香港教材 第一批' },
    { id: 'HK-U1-02', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U1', topic: 'EX-HK-U1', relatedUnit: 'U1', type: 'WP', diff: 'L3', unitLabel: '升',
      prompt: '一個水壺原有 2[[1/5]] 升水，小明喝去 [[3/4]] 升後，再倒入 1[[1/2]] 升，水壺現有水多少升？', answer: '2 19/20', aliases: ['59/20'],
      errorHint: '2 4/20 − 15/20 + 1 10/20 = 2 19/20 升。', source: '香港教材 第一批' },

    // ==================== EX-HK-U2 (Decimal division & mixed ops) ====================
    { id: 'HK-U2-01', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U2', topic: 'EX-HK-U2', relatedUnit: 'U2', type: 'CAL', diff: 'L2',
      prompt: '計算：14.4 ÷ 0.06', answer: '240', aliases: [],
      errorHint: '同乘 100 變成 1440 ÷ 6 = 240。', source: '香港教材 第四批 pwaowix5ek' },
    { id: 'HK-U2-02', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U2', topic: 'EX-HK-U2', relatedUnit: 'U2', type: 'WP', diff: 'L3', unitLabel: '元',
      prompt: '【買 2 送 1】某飲品原價每盒 $9.30，現推出「買 2 送 1」優惠。平均每盒比原價便宜多少元？', answer: '3.1', aliases: ['3.10', '3.1元', '3.10元'],
      errorHint: '買 3 盒實際只付 2 盒錢：9.3×2÷3 = 6.2 元，便宜 9.3 − 6.2 = 3.1 元。', source: '香港教材 第四批 czrqeoxrec #19' },
    { id: 'HK-U2-03', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U2', topic: 'EX-HK-U2', relatedUnit: 'U2', type: 'WP', diff: 'L3', unitLabel: '元',
      prompt: '【洗衣店分段計費】首 3 kg 收費 $42.5，其後每 0.5 kg（不足 0.5 kg 也當 0.5 kg 算）收費 $8.1。洗 4.8 kg 衣物需付多少元？', answer: '74.9', aliases: ['74.90', '74.9元'],
      errorHint: '超出 1.8 kg，進一成 4 個 0.5 kg：42.5 + 4 × 8.1 = 42.5 + 32.4 = 74.9 元。', source: '香港教材 第四批 czrqeoxrec #25' },
    { id: 'HK-U2-04', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U2', topic: 'EX-HK-U2', relatedUnit: 'U2', type: 'MC', diff: 'L2',
      prompt: '把 15.8 ÷ 0.7 的結果錯看成 15.8 ÷ 7，得到的商會是正確商的幾倍？', answer: 'B',
      options: ['A. 10 倍', 'B. 0.1 倍（縮小 10 倍）', 'C. 100 倍', 'D. 不變'],
      errorHint: '除數擴大 10 倍，商會縮小 10 倍（變成原來的 0.1）。', source: '香港教材 第四批 pwaowix5ek #94' },

    // ==================== EX-HK-U3 ====================
    { id: 'HK-U3-01', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U3', topic: 'EX-HK-U3', relatedUnit: 'U3', type: 'ALG', diff: 'L2',
      prompt: '每張貼紙售 y 元，文心買了 4 張，付了 $50，應找回多少元？（用代數式表示）', answer: '50-4y', aliases: ['50-4*y'],
      errorHint: '總價 4y 元，找回 50 − 4y 元。', source: '香港教材 第二批' },
    { id: 'HK-U3-02', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U3', topic: 'EX-HK-U3', relatedUnit: 'U3', type: 'ALG', diff: 'L2',
      prompt: '化簡：8a − 3 + 5a + 7', answer: '13a+4', aliases: ['4+13a'],
      errorHint: '同類項合併：8a+5a=13a，常數 −3+7=+4。', source: '香港教材 第二批' },

    // ==================== EX-HK-U4 (Verified EMF recovered equations!) ====================
    { id: 'HK-U4-01', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U4', topic: 'EX-HK-U4', relatedUnit: 'U4', type: 'EQ', diff: 'L2',
      prompt: '【EMF 還原】解方程：x + [[9/17]] = [[16/17]]，x = ？', answer: '7/17', aliases: ['x=7/17'],
      errorHint: '兩邊同減 9/17：x = 16/17 − 9/17 = 7/17。', source: '香港教材 第四批 qovd7zkzzs #1' },
    { id: 'HK-U4-02', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U4', topic: 'EX-HK-U4', relatedUnit: 'U4', type: 'MC', diff: 'L2',
      prompt: '【EMF 還原】以下哪個是方程 3z + [[3/4]] = 2[[1/4]] 的解？', answer: 'A',
      options: ['A. 1/2', 'B. 1', 'C. 1 1/6', 'D. 4 1/2'],
      errorHint: '3z = 2 1/4 − 3/4 = 1 1/2 = 3/2，所以 z = 1/2。', source: '香港教材 第四批 qovd7zkzzs #86' },
    { id: 'HK-U4-03', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U4', topic: 'EX-HK-U4', relatedUnit: 'U4', type: 'ALG', diff: 'L1',
      prompt: '【EMF 還原】填寫合併係數：6x + 2x = {{8}}x；9M + M = {{10}}M。',
      blanks: ['8', '10'], aliases: {},
      errorHint: 'M 前面省略了係數 1，所以 9M + 1M = 10M。', source: '香港教材 第四批 zmwu3s5smt #58, #62' },
    { id: 'HK-U4-04', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U4', topic: 'EX-HK-U4', relatedUnit: 'U4', type: 'EQ', diff: 'L2',
      prompt: '【EMF 還原】解方程：2x + 3x = 45，x = ？', answer: '9', aliases: ['x=9'],
      errorHint: '合併同類項：5x = 45 → x = 45 ÷ 5 = 9。', source: '香港教材 第四批 zmwu3s5smt #68' },
    { id: 'HK-U4-05', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U4', topic: 'EX-HK-U4', relatedUnit: 'U4', type: 'WP', diff: 'L2', unitLabel: '粒',
      prompt: '【EMF 還原】曾先生買了黑朱古力 4 盒和牛奶朱古力 5 盒（每盒數量相同），共得 108 粒，每盒有多少粒？', answer: '12', aliases: ['12粒', 'y=12'],
      errorHint: '設每盒 y 粒：4y + 5y = 108 → 9y = 108 → y = 12 粒。', source: '香港教材 第四批 y2rv7udfzj #1' },
    { id: 'HK-U4-06', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U4', topic: 'EX-HK-U4', relatedUnit: 'U4', type: 'WP', diff: 'L2',
      prompt: '【EMF 還原】某數乘以 0.9 後加 8 的結果是 53。某數是多少？', answer: '50', aliases: ['y=50'],
      errorHint: '0.9y + 8 = 53 → 0.9y = 45 → y = 50。', source: '香港教材 第四批 y2rv7udfzj #9' },

    // ==================== EX-HK-U5 (Average + Errata E-HK8 fixed!) ====================
    { id: 'HK-U5-01', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U5', topic: 'EX-HK-U5', relatedUnit: 'U5', type: 'AVG', diff: 'L2', unitLabel: '杯',
      prompt: '某茶飲店一星期內其中一天休息沒開門，其餘 6 天共賣出 1680 杯飲品。該店**營業日**平均每天賣出多少杯？', answer: '280', aliases: ['280杯'],
      errorHint: '問的是「營業日」平均，所以除以 6 天：1680 ÷ 6 = 280 杯。', source: '香港教材 第四批 cbj7rmyfp8 #81' },
    { id: 'HK-U5-02', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U5', topic: 'EX-HK-U5', relatedUnit: 'U5', type: 'AVG', diff: 'L2', unitLabel: 'm',
      prompt: '跳遠選手試跳 6 次，有 1 次犯規記作 0 m，其餘 5 次分別為 3.1, 3.0, 2.9, 3.2, 3.1 m。他的平均成績是多少 m？', answer: '2.55', aliases: ['2.55m'],
      errorHint: '犯規 0 m 須計入 6 次：(3.1+3.0+2.9+3.2+3.1+0) ÷ 6 = 15.3 ÷ 6 = 2.55 m。', source: '香港教材 第四批 cbj7rmyfp8 #82' },
    { id: 'HK-U5-03', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U5', topic: 'EX-HK-U5', relatedUnit: 'U5', type: 'MC', diff: 'L2',
      prompt: '【E-HK8 已勘誤】一星期每日閱讀時間棒形圖讀數為 7, 3, 2, 1, 3, 2, 4（小時），平均每日閱讀約多少小時？', answer: 'B',
      options: ['A. 2.8 小時', 'B. 3.1 小時', 'C. 3.4 小時', 'D. 3.6 小時'],
      errorHint: '總和 22 小時，22 ÷ 7 ≈ 3.14 ≈ 3.1 小時（已更正原卷紅圈誤標 D）。', source: '香港教材 第四批 cbj7rmyfp8 #87' },
    { id: 'HK-U5-04', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U5', topic: 'EX-HK-U5', relatedUnit: 'U5', type: 'MC', diff: 'L3',
      prompt: '【極值上限論證】小朗考 5 科，已知前 4 科總分 335 分，第 5 科滿分 100 分。他 5 科的平均分最高能否達到 88 分？', answer: 'B',
      options: ['A. 可以，剛達 88 分', 'B. 不可以，滿分上限只有 87 分', 'C. 可以，超過 88 分'],
      errorHint: '即使第 5 科拿滿分 100，總分上限也只有 435，平均上限 435 ÷ 5 = 87 分 < 88 分。', source: '香港教材 第四批 cbj7rmyfp8 #97(b)' },

    // ==================== EX-HK-U6 ====================
    { id: 'HK-U6-01', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U6', topic: 'EX-HK-U6', relatedUnit: 'U6', type: 'GEO', diff: 'L3', unitLabel: 'cm²',
      prompt: '一個平行四邊形由一個等腰三角形和一個梯形拼成，總底邊長 13.8 cm，高為 7.2 cm，這個平行四邊形的面積是多少 cm²？', answer: '99.36', aliases: ['99.36cm²', '99.36cm2'],
      errorHint: '直接用拼接後的平行四邊形面積公式：13.8 × 7.2 = 99.36 cm²。', source: '香港教材 第四批 czrqeoxrec #4' },

    // ==================== EX-HK-U3 (Batch Expansion) ====================
    { id: 'HK-U3-03', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U3', topic: 'EX-HK-U3', relatedUnit: 'U3', type: 'ALG', diff: 'L2',
      prompt: '某長方形長是 k cm，闊比長短 3 cm，它的周長是多少 cm？（用最簡代數式表示）', answer: '4k-6', aliases: ['2(2k-3)'],
      errorHint: '闊 = k − 3，周長 = (k + k − 3) × 2 = (2k − 3) × 2 = 4k − 6 cm。', source: '香港教材 第二批' },
    { id: 'HK-U3-04', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U3', topic: 'EX-HK-U3', relatedUnit: 'U3', type: 'ALG', diff: 'L1',
      prompt: '一盒糖果有 m 粒，陳老師買了 3 盒，分給學生 14 粒後，還剩下多少粒？（用代數式表示）', answer: '3m-14', aliases: ['3*m-14'],
      errorHint: '3 盒共 3m 粒，減去分出的 14 粒得 3m − 14 粒。', source: '香港教材 第二批' },
    { id: 'HK-U3-05', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U3', topic: 'EX-HK-U3', relatedUnit: 'U3', type: 'ALG', diff: 'L2',
      prompt: '當 x = 6 時，代數式 5x − 11 的值是多少？', answer: '19', aliases: [],
      errorHint: '將 x = 6 代入：5 × 6 − 11 = 30 − 11 = 19。', source: '香港教材 第二批' },
    { id: 'HK-U3-06', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U3', topic: 'EX-HK-U3', relatedUnit: 'U3', type: 'EQ', diff: 'L2',
      prompt: '某填數遊戲中，直橫行算式結果相同：a + 12 = 15，求 a。', answer: '3', aliases: ['a=3'],
      errorHint: 'a = 15 − 12 = 3。', source: '香港教材 第二批 khssx0ubik #32-35' },

    // ==================== EX-HK-U4 (Batch Expansion) ====================
    { id: 'HK-U4-07', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U4', topic: 'EX-HK-U4', relatedUnit: 'U4', type: 'EQ', diff: 'L2',
      prompt: '【EMF 同類】解方程：4x − 1.5x = 15，求 x。', answer: '6', aliases: ['x=6'],
      errorHint: '合併同類項：2.5x = 15，x = 15 ÷ 2.5 = 6。', source: '香港教材 第四批' },
    { id: 'HK-U4-08', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U4', topic: 'EX-HK-U4', relatedUnit: 'U4', type: 'WP', diff: 'L3', unitLabel: '元',
      prompt: '【方程應用】小欣買了 3 支相同的原子筆和一本售 $18 的筆記簿，共付了 $54。每支原子筆售多少元？', answer: '12', aliases: ['12元'],
      errorHint: '設每支 x 元：3x + 18 = 54 → 3x = 36 → x = 12 元。', source: '香港教材 第四批' },
    { id: 'HK-U4-09', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U4', topic: 'EX-HK-U4', relatedUnit: 'U4', type: 'EQ', diff: 'L3', unitLabel: 'cm',
      prompt: '【周界方程】一個長方形的周界是 48 cm，闊是 9 cm，長是多少 cm？', answer: '15', aliases: ['15cm'],
      errorHint: '設長為 x cm：2(x + 9) = 48 → x + 9 = 24 → x = 15 cm。', source: '香港教材 第四批' },

    // ==================== EX-HK-U5 (Batch Expansion) ====================
    { id: 'HK-U5-05', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U5', topic: 'EX-HK-U5', relatedUnit: 'U5', type: 'AVG', diff: 'L2', unitLabel: '分',
      prompt: '小明 5 次默書的平均分是 84 分，其中 4 次分別為 80、88、76、92 分，餘下 1 次是多少分？', answer: '84', aliases: ['84分'],
      errorHint: '總分 = 84 × 5 = 420；已知 4 次和 = 336；餘下 1 次 = 420 − 336 = 84 分。', source: '香港教材 第四批' },
    { id: 'HK-U5-06', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U5', topic: 'EX-HK-U5', relatedUnit: 'U5', type: 'AVG', diff: 'L3', unitLabel: '元',
      prompt: '【分組平均】甲組 4 人平均捐款 $35，乙組 6 人平均捐款 $45，兩組 10 人平均每人捐款多少元？', answer: '41', aliases: ['41元'],
      errorHint: '總額 = 4×35 + 6×45 = 140 + 270 = 410；平均 = 410 ÷ 10 = 41 元。', source: '香港教材 第四批' },

    // ==================== EX-HK-U6 (Batch Expansion) ====================
    { id: 'HK-U6-02', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U6', topic: 'EX-HK-U6', relatedUnit: 'U6', type: 'GEO', diff: 'L2', unitLabel: 'm',
      prompt: '【三角形反求高】一塊三角形花圃面積是 36 m²，底長 9 m，對應的高是多少 m？', answer: '8', aliases: ['8m'],
      errorHint: '高 = 面積 × 2 ÷ 底 = 36 × 2 ÷ 9 = 8 m。', source: '香港教材 第二批 h2pfwcj7u4' },
    { id: 'HK-U6-03', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U6', topic: 'EX-HK-U6', relatedUnit: 'U6', type: 'GEO', diff: 'L2', unitLabel: '元',
      prompt: '【圍欄費用】一塊平行四邊形草地底長 14 m、高 10 m、斜邊長 12 m。若種植草皮每 m² 收費 $40，共需多少元？', answer: '5600', aliases: ['5600元'],
      errorHint: '面積 = 14 × 10 = 140 m²（斜邊 12 m 是干擾項），費用 = 140 × 40 = 5600 元。', source: '香港教材 第二批 uyf5t7bvuf' },
    { id: 'HK-U6-04', scope: 'ext', sourceType: 'hk', unit: 'EX-HK-U6', topic: 'EX-HK-U6', relatedUnit: 'U6', type: 'GEO', diff: 'L3', unitLabel: 'cm²',
      prompt: '一塊等腰梯形木板上底 12 cm、下底 18 cm、高 10 cm，它的面積是多少 cm²？', answer: '150', aliases: ['150cm²', '150cm2'],
      errorHint: '(12 + 18) × 10 ÷ 2 = 30 × 10 ÷ 2 = 150 cm²。', source: '香港教材 第二批 dv0pw3kcgp' },

    // ==================== L1 概念與 L3 壓軸補強 =====================
    {"id": "HK-U1-L1-01", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U1", "topic": "EX-HK-U1", "relatedUnit": "U1", "type": "MC", "diff": "L1", "prompt": "【概念】異分母分數相加減前，必須先做哪一步？", "answer": "B", "options": ["A. 直接將分子分母分別相加", "B. 找出公分母並通分", "C. 把分數化成小數", "D. 將分母相乘後不再改變分子"], "errorHint": "異分母分數的單位不同，必須先通分母後才能加減分子。", "source": "香港教材 第一批（L1 概念）"},
    {"id": "HK-U1-L1-02", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U1", "topic": "EX-HK-U1", "relatedUnit": "U1", "type": "MC", "diff": "L1", "prompt": "【概念】下列哪一個分數已經是「最簡分數」？", "answer": "C", "options": ["A. 6/9", "B. 8/12", "C. 7/15", "D. 10/14"], "errorHint": "7 與 15 的最大公因數為 1，無法再約分。", "source": "香港教材 第一批（L1 概念）"},
    {"id": "HK-U1-L1-03", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U1", "topic": "EX-HK-U1", "relatedUnit": "U1", "type": "MC", "diff": "L1", "prompt": "【概念】要將分母 4 和 6 的分數通分，最小的公分母是多少？", "answer": "A", "options": ["A. 12", "B. 24", "C. 10", "D. 2"], "errorHint": "LCM(4, 6) = 12。", "source": "香港教材 第一批（L1 概念）"},
    {"id": "HK-U1-L1-04", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U1", "topic": "EX-HK-U1", "relatedUnit": "U1", "type": "MC", "diff": "L1", "prompt": "【概念】判斷 [[3/5]] 與 [[2/3]] 哪一個較大？", "answer": "B", "options": ["A. 3/5 較大", "B. 2/3 較大", "C. 兩者相等", "D. 無法比較"], "errorHint": "通分至 15：3/5 = 9/15，2/3 = 10/15，故 2/3 較大。", "source": "香港教材 第一批（L1 概念）"},
    {"id": "HK-U1-L3-01", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U1", "topic": "EX-HK-U1", "relatedUnit": "U1", "type": "WP", "diff": "L3", "unitLabel": "米", "prompt": "【應用】一條彩帶長 3 米，包裝禮盒用去 [[5/6]] 米，綁花束用去 [[3/4]] 米，還剩下多少米？（以最簡分數作答）", "answer": "1 5/12", "aliases": ["17/12"], "errorHint": "通分母 12：36/12 − 10/12 − 9/12 = 17/12 = 1 5/12 米。", "source": "香港教材 第一批（L3 壓軸）"},
    {"id": "HK-U1-L3-02", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U1", "topic": "EX-HK-U1", "relatedUnit": "U1", "type": "WP", "diff": "L3", "unitLabel": "升", "prompt": "【應用】一桶油重 2[[1/2]] 升，第一天用去 [[3/4]] 升，第二天用去 [[2/5]] 升，餘下多少升？", "answer": "1 7/20", "aliases": ["27/20"], "errorHint": "通分母 20：50/20 − 15/20 − 8/20 = 27/20 = 1 7/20 升。", "source": "香港教材 第一批（L3 壓軸）"},
    {"id": "HK-U1-L3-03", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U1", "topic": "EX-HK-U1", "relatedUnit": "U1", "type": "FR", "diff": "L3", "prompt": "【簡便】計算：1[[3/4]] + [[5/6]] − 1[[1/2]]（最簡分數）", "answer": "1 1/12", "aliases": ["13/12"], "errorHint": "通分母 12：21/12 + 10/12 − 18/12 = 13/12 = 1 1/12。", "source": "香港教材 第一批（L3 壓軸）"},
    {"id": "HK-U1-L3-04", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U1", "topic": "EX-HK-U1", "relatedUnit": "U1", "type": "WP", "diff": "L3", "prompt": "【應用】一本書，小明第一天看了全書的 [[1/2]]，第二天看了全書的 [[1/3]]，第三天看了全書的 [[1/6]]，這三天共看了全書的幾分之幾？", "answer": "1", "aliases": ["6/6"], "errorHint": "通分母 6：3/6 + 2/6 + 1/6 = 6/6 = 1（整本看完）。", "source": "香港教材 第一批（L3 壓軸）"},
    {"id": "HK-U2-L1-01", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U2", "topic": "EX-HK-U2", "relatedUnit": "U2", "type": "MC", "diff": "L1", "prompt": "【概念】計算 3.25 × 1.4 時，積最多會有幾位小數？", "answer": "C", "options": ["A. 1 位", "B. 2 位", "C. 3 位", "D. 4 位"], "errorHint": "兩個因數的小數位數總和為 2 + 1 = 3 位。", "source": "香港教材 第三批（L1 概念）"},
    {"id": "HK-U2-L1-02", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U2", "topic": "EX-HK-U2", "relatedUnit": "U2", "type": "MC", "diff": "L1", "prompt": "【概念】一個大於 0 的數除以 0.5，結果會比原來的數怎樣？", "answer": "A", "options": ["A. 變大（是原數的 2 倍）", "B. 變小（是原數的一半）", "C. 不變", "D. 無法判斷"], "errorHint": "除數小於 1（且大於 0）時，商會比被除數大。", "source": "香港教材 第四批（L1 概念）"},
    {"id": "HK-U2-L3-01", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U2", "topic": "EX-HK-U2", "relatedUnit": "U2", "type": "CAL", "diff": "L3", "prompt": "【簡算】計算：2.5 × 0.37 × 4", "answer": "3.7", "aliases": ["3.70"], "errorHint": "先算 2.5 × 4 = 10，再乘 0.37 得 3.7。", "source": "香港教材 第三批（L3 壓軸）"},
    {"id": "HK-U2-L3-02", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U2", "topic": "EX-HK-U2", "relatedUnit": "U2", "type": "WP", "diff": "L3", "unitLabel": "元", "prompt": "【應用】文具店買一枝筆 $1.8，買 3 個擦膠每個 $0.6，共付多少元？", "answer": "3.6", "aliases": ["3.60", "3.6元"], "errorHint": "1.8 + 0.6 × 3 = 1.8 + 1.8 = 3.6 元。", "source": "香港教材 第四批（L3 壓軸）"},
    {"id": "HK-U3-L1-01", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U3", "topic": "EX-HK-U3", "relatedUnit": "U3", "type": "MC", "diff": "L1", "prompt": "【概念】在代數式 7m 中，數字 7 與字母 m 之間代表什麼運算？", "answer": "C", "options": ["A. 加法", "B. 減法", "C. 乘法", "D. 除法"], "errorHint": "數字與字母並列代表相乘：7m = 7 × m。", "source": "香港教材 第二批（L1 概念）"},
    {"id": "HK-U3-L1-02", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U3", "topic": "EX-HK-U3", "relatedUnit": "U3", "type": "MC", "diff": "L1", "prompt": "【概念】下列哪一組是「同類項」，可以合併加減？", "answer": "A", "options": ["A. 5x 與 2x", "B. 5x 與 2y", "C. 5x 與 2", "D. x² 與 x"], "errorHint": "只有含相同字母且次數相同的項才是同類項。", "source": "香港教材 第二批（L1 概念）"},
    {"id": "HK-U3-L1-03", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U3", "topic": "EX-HK-U3", "relatedUnit": "U3", "type": "MC", "diff": "L1", "prompt": "【概念】「a 的 3 倍減去 5」寫成代數式是？", "answer": "B", "options": ["A. 5 − 3a", "B. 3a − 5", "C. 3(a − 5)", "D. a + 3 − 5"], "errorHint": "「3 倍」是 3a，「減去 5」是 3a − 5。", "source": "香港教材 第二批（L1 概念）"},
    {"id": "HK-U3-L3-01", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U3", "topic": "EX-HK-U3", "relatedUnit": "U3", "type": "ALG", "diff": "L3", "prompt": "【化簡求值】當 n = 3 時，6(n + 2) − 4 的值是多少？", "answer": "26", "errorHint": "代入 n = 3：6 × (3 + 2) − 4 = 30 − 4 = 26。", "source": "香港教材 第二批（L3 壓軸）"},
    {"id": "HK-U3-L3-02", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U3", "topic": "EX-HK-U3", "relatedUnit": "U3", "type": "ALG", "diff": "L3", "prompt": "【代數式應用】甲有 x 顆糖，乙比甲的 2 倍多 3 顆，丙比甲少 3 顆。三人合共有多少顆？（化簡）", "answer": "4x", "aliases": ["4*x"], "errorHint": "x + (2x + 3) + (x − 3) = 4x 顆。", "source": "香港教材 第二批（L3 壓軸）"},
    {"id": "HK-U3-L3-03", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U3", "topic": "EX-HK-U3", "relatedUnit": "U3", "type": "ALG", "diff": "L3", "prompt": "【周界與代數】三個相同的長方形拼在一起，每個長 12 cm、闊 a cm。若並排成大長方形，用代數式表示最大可能面積（cm²）。", "answer": "36a", "aliases": ["36*a"], "errorHint": "總面積 = 3 × (12 × a) = 36a cm²。", "source": "香港教材 第二批（L3 壓軸）"},
    {"id": "HK-U4-L1-01", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U4", "topic": "EX-HK-U4", "relatedUnit": "U4", "type": "MC", "diff": "L1", "prompt": "【概念】下列哪一個不是方程？", "answer": "D", "options": ["A. x + 3 = 8", "B. 2y = 14", "C. m − 5 = 1", "D. 6x + 4"], "errorHint": "D 項沒有等號（=），只是代數式而非方程。", "source": "香港教材 第四批（L1 概念）"},
    {"id": "HK-U4-L1-02", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U4", "topic": "EX-HK-U4", "relatedUnit": "U4", "type": "MC", "diff": "L1", "prompt": "【概念】解方程 x − 7 = 15 時，根據天平原則兩邊應該怎麼做？", "answer": "A", "options": ["A. 同時加 7", "B. 同時減 7", "C. 同時乘 7", "D. 同時除以 7"], "errorHint": "左邊是減 7，兩邊同加 7 即可抵消求出 x。", "source": "香港教材 第四批（L1 概念）"},
    {"id": "HK-U4-L1-03", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U4", "topic": "EX-HK-U4", "relatedUnit": "U4", "type": "MC", "diff": "L1", "prompt": "【概念】x = 4 是哪一個方程的解？", "answer": "B", "options": ["A. x + 2 = 5", "B. 3x = 12", "C. 2x − 1 = 9", "D. x ÷ 2 = 4"], "errorHint": "將 x = 4 代入 B 項：3 × 4 = 12，左右相等。", "source": "香港教材 第四批（L1 概念）"},
    {"id": "HK-U4-L3-01", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U4", "topic": "EX-HK-U4", "relatedUnit": "U4", "type": "WP", "diff": "L3", "unitLabel": "元", "prompt": "【應用】小明買 3 本相同的書，付了 $40，找回 $4。每本書售多少元？", "answer": "12", "aliases": ["12元"], "errorHint": "3x + 4 = 40 → 3x = 36 → x = 12 元。", "source": "香港教材 第四批（L3 壓軸）"},
    {"id": "HK-U5-L1-01", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U5", "topic": "EX-HK-U5", "relatedUnit": "U5", "type": "MC", "diff": "L1", "prompt": "【概念】求一組數據的平均數，正確公式是？", "answer": "A", "options": ["A. 總數 ÷ 項數", "B. 總數 × 項數", "C. 最大值 − 最小值", "D. 總數 + 項數"], "errorHint": "平均數 = 數據總和 ÷ 數據個數（項數）。", "source": "香港教材 第四批（L1 概念）"},
    {"id": "HK-U5-L1-02", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U5", "topic": "EX-HK-U5", "relatedUnit": "U5", "type": "MC", "diff": "L1", "prompt": "【概念】計算一組包含「0」的數據的平均數時，「0」應該如何處理？", "answer": "B", "options": ["A. 忽略不計，項目減 1", "B. 仍當作 1 項計入項數", "C. 改為 1 再計算", "D. 只在最大值時計算"], "errorHint": "0 也是一筆真實數據，計算平均數時分母必須計入。", "source": "香港教材 第四批（L1 概念）"},
    {"id": "HK-U5-L1-03", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U5", "topic": "EX-HK-U5", "relatedUnit": "U5", "type": "AVG", "diff": "L1", "prompt": "求 4、8、12 這三個數的平均數。", "answer": "8", "errorHint": "(4 + 8 + 12) ÷ 3 = 24 ÷ 3 = 8。", "source": "香港教材 第四批（L1 概念）"},
    {"id": "HK-U5-L1-04", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U5", "topic": "EX-HK-U5", "relatedUnit": "U5", "type": "AVG", "diff": "L1", "prompt": "【基礎】三天分別讀書 20、25、30 頁，平均每天讀書多少頁？", "answer": "25", "unitLabel": "頁", "errorHint": "(20 + 25 + 30) ÷ 3 = 75 ÷ 3 = 25 頁。", "source": "香港教材 第四批（L1 概念）"},
    {"id": "HK-U6-L1-01", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U6", "topic": "EX-HK-U6", "relatedUnit": "U6", "type": "MC", "diff": "L1", "prompt": "【概念】平行四邊形的「高」與「底」必須滿足什麼關係？", "answer": "C", "options": ["A. 互相平行", "B. 長度相等", "C. 互相垂直（90°）", "D. 互為斜邊"], "errorHint": "從對邊向底邊作的垂線才是對應的高。", "source": "香港教材 第二批（L1 概念）"},
    {"id": "HK-U6-L1-02", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U6", "topic": "EX-HK-U6", "relatedUnit": "U6", "type": "MC", "diff": "L1", "prompt": "【概念】計算梯形面積時，正確公式是？", "answer": "B", "options": ["A. (上底 + 下底) × 高", "B. (上底 + 下底) × 高 ÷ 2", "C. 上底 × 下底 ÷ 2", "D. 底 × 高 ÷ 2"], "errorHint": "梯形面積 = (上底 + 下底) × 高 ÷ 2。", "source": "香港教材 第二批（L1 概念）"},
    {"id": "HK-U6-L3-01", "scope": "ext", "sourceType": "hk", "unit": "EX-HK-U6", "topic": "EX-HK-U6", "relatedUnit": "U6", "type": "GEO", "diff": "L3", "unitLabel": "cm²", "prompt": "【應用】一塊三角形玻璃底 18 cm，高 12 cm，面積是多少 cm²？", "answer": "108", "aliases": ["108cm²", "108cm2"], "errorHint": "18 × 12 ÷ 2 = 108 cm²。", "source": "香港教材 第二批（L3 壓軸）"},
    // ==================== EX-HK-FRMUL (Cross-Topic Grade 5 — Beyond P5A Core) ====================
    { id: 'HK-FR-01', scope: 'ext', crossTopic: true, curriculumScope: 'beyond_p5a', outOfP5ACore: true, sourceType: 'hk', unit: 'EX-HK-FRMUL', topic: 'EX-HK-FRMUL', type: 'FR', diff: 'L2',
      prompt: '【跨課題・分數乘法】計算：2[[1/3]] × [[3/7]]', answer: '1', aliases: ['21/21'],
      errorHint: '先化為假分數：7/3 × 3/7 = 1。', source: '香港教材 第一批' },
    { id: 'HK-FR-02', scope: 'ext', crossTopic: true, curriculumScope: 'beyond_p5a', outOfP5ACore: true, sourceType: 'hk', unit: 'EX-HK-FRMUL', topic: 'EX-HK-FRMUL', type: 'FR', diff: 'L2',
      prompt: '【跨課題・分數除法】計算：[[5/6]] ÷ [[10/9]]', answer: '3/4', aliases: ['45/60'],
      errorHint: '除分數等於乘倒數：5/6 × 9/10 = 45/60 = 3/4。', source: '香港教材 第三批' },
    { id: 'HK-FR-03', scope: 'ext', crossTopic: true, curriculumScope: 'beyond_p5a', outOfP5ACore: true, sourceType: 'hk', unit: 'EX-HK-FRMUL', topic: 'EX-HK-FRMUL', type: 'FR', diff: 'L3',
      prompt: '【跨課題・分數四則】計算：[[3/4]] + [[1/2]] × [[2/5]]', answer: '19/20', aliases: [],
      errorHint: '先乘後加：1/2 × 2/5 = 1/5，再算 3/4 + 1/5 = 15/20 + 4/20 = 19/20。', source: '香港教材 第三批' },

    // ==================== EX-LL-CORE (Pan Lloyds / 樂思) ====================
    { id: 'LL-01', scope: 'ext', sourceType: 'lloyds', unit: 'EX-LL-CORE', topic: 'EX-LL-CORE', relatedUnit: 'U2', type: 'WP', diff: 'L3', unitLabel: '元',
      prompt: '【樂思高階】的士首 2 公里收費 $27，其後每 0.2 公里跳錶收 $1.9（不足 0.2 km 亦作 0.2 km 計）。乘搭 3.5 公里需付多少元？', answer: '42.2', aliases: ['42.20', '42.2元'],
      errorHint: '超出 1.5 km，1.5 ÷ 0.2 = 7.5，進一成 8 次跳錶：27 + 8 × 1.9 = 27 + 15.2 = 42.2 元。', source: '樂思 5上 同步練習' },
    { id: 'LL-02', scope: 'ext', sourceType: 'lloyds', unit: 'EX-LL-CORE', topic: 'EX-LL-CORE', relatedUnit: 'U5', type: 'AVG', diff: 'L3', unitLabel: '分',
      prompt: '【樂思齊闖關】6 位同學的平均分是 82 分，後來發現其中一位的 76 分誤登記為 64 分，更正後真正的平均分是多少分？', answer: '84', aliases: ['84分'],
      errorHint: '少算了 76 − 64 = 12 分，平分給 6 人每人 +2 分：82 + 2 = 84 分。', source: '樂思 輕鬆齊闖關 5年級' }
  ];

  global.MATH_EX_HK_MODULES = MATH_EX_HK_MODULES;
  global.MATH_EX_HK_BANK = MATH_EX_HK_BANK;
})(typeof window !== 'undefined' ? window : globalThis);
