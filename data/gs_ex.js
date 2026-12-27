/* 小學常識科（小五）課外延伸模組題庫 — data/gs_ex.js
 * 範圍：整合自 14 份課外教材／模擬試卷之 10 個獨立 EX 延伸模組，共 48 題。
 * 與上冊核心題庫（data/gs.js）完全分離；所有科學／錯字／安全／法例／在地化勘誤已修正。
 * 第三層不適宜內容（過時時事、香港專屬法例與機構、高風險敏感案例）已全數排除。
 */
(function (global) {
  'use strict';

  const GS_EX_META = {
    version: '2026.12.25-ex',
    modules: [
      { id: 'EX-U1', relatedUnit: 'U1', title: 'EX-U1：青春期進階、情緒壓力與網安', desc: '來源：PDF #3、#8、#12（已在地化與去敏）' },
      { id: 'EX-U2', relatedUnit: 'U2', title: 'EX-U2：中國地理深化與多元民族', desc: '來源：PDF #6、#11、#13、#14' },
      { id: 'EX-U3', relatedUnit: 'U3', title: 'EX-U3：動物繁殖延伸與易混淆圖鑑', desc: '來源：PDF #2、#5、#9、#11' },
      { id: 'EX-U4', relatedUnit: 'U4', title: 'EX-U4：地層板塊、地震演練與風暴防災', desc: '來源：PDF #1、#10（澳門氣象局語境）' },
      { id: 'EX-BIO', title: 'EX-BIO：生物適應與植物分類', desc: '來源：PDF #2、#9' },
      { id: 'EX-ENV', title: 'EX-ENV：世界環境與生態', desc: '來源：PDF #1' },
      { id: 'EX-WX', title: 'EX-WX：氣象與四季基礎', desc: '來源：PDF #10（澳門四季語境）' },
      { id: 'EX-BODY', title: 'EX-BODY：人體系統與遠離煙酒毒', desc: '來源：PDF #4、#11' },
      { id: 'EX-HIST', title: 'EX-HIST：中國歷史文化', desc: '來源：PDF #5、#11（重大史實已勘誤）' },
      { id: 'EX-ASTRO', title: 'EX-ASTRO：太陽系與天文', desc: '來源：PDF #7、#11（安全與科學已勘誤）' }
    ]
  };

  const GS_EX_BANK = [
    // ==================== EX-U1 ====================
    {
      id: 'EX-U1-01', scope: 'ext', unit: 'EX-U1', topic: 'EX-U1', type: 'FB', difficulty: 'L2',
      svg: 'reproductive_overview',
      prompt: '【生殖系統填圖概念】男性生殖系統主要器官包括輸精管、陰莖、陰囊及 {{睪丸}}；女性內生殖器包括 {{輸卵管}}、{{卵巢}}、{{子宮}} 及 {{陰道}}。',
      answer: ['睪丸', '輸卵管', '卵巢', '子宮', '陰道'],
      aliases: { 0: ['睾丸'] },
      distractors: ['尿道', '包皮', '內膜'],
      errorHint: '已統一填「器官名稱」，而非功能「製造精子」。',
      source: 'PDF #12（已修正）'
    },
    {
      id: 'EX-U1-02', scope: 'ext', unit: 'EX-U1', topic: 'EX-U1', type: 'OF', difficulty: 'L2',
      prompt: '女生月經週期一般約 {{28}} 天（21 至 35 天皆屬正常）；男生 {{夢遺}} 後應清潔身體並更換內衣褲，毋須刻意「避免」。',
      answer: ['28', '夢遺'],
      aliases: { 0: ['28天', '二十八'] },
      errorHint: '已修正舊講義「避免夢遺」之不當措辭：夢遺屬正常生理現象，做好清潔即可。',
      source: 'PDF #3（已修正）'
    },
    {
      id: 'EX-U1-03', scope: 'ext', unit: 'EX-U1', topic: 'EX-U1', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【青春期心理變化情境配對】',
      pairs: [
        { left: '注重自我形象', right: '「這件衣服不流行了，我不想穿」' },
        { left: '渴求獨立自主', right: '「我長大了，不要再甚麼都管我」' },
        { left: '重視朋輩認同', right: '「雖然不太喜歡，但還是跟朋友一起去」' },
        { left: '對異性產生興趣', right: '「上課時會常常想起某位異性同學」' }
      ],
      errorHint: '按行為背後的核心心理需要作一對一配對。',
      source: 'PDF #12 p.3 #3（已修正漏字）'
    },
    {
      id: 'EX-U1-04', scope: 'ext', unit: 'EX-U1', topic: 'EX-U1', type: 'OR', difficulty: 'L2',
      prompt: '【排序】面對壓力與困難的正確解決步驟。',
      steps: ['辨識問題', '構思方法', '評估方案', '採取行動'],
      errorHint: '解難四步曲：辨識問題 → 構思方法 → 評估方案 → 採取行動。',
      source: 'PDF #8 p.30、p.53'
    },
    {
      id: 'EX-U1-05', scope: 'ext', unit: 'EX-U1', topic: 'EX-U1', type: 'CL', difficulty: 'L2',
      mode: 'classify',
      prompt: '【分類】分辨「積極」與「消極」的情緒及壓力應對行為。',
      categories: ['積極應對', '消極應對'],
      items: [
        { text: '尋求師長協助', cat: '積極應對' },
        { text: '制定溫習時間表', cat: '積極應對' },
        { text: '自我鼓勵', cat: '積極應對' },
        { text: '逃避問題', cat: '消極應對' },
        { text: '發洩情緒傷害自己', cat: '消極應對' },
        { text: '沉迷上網麻醉自己', cat: '消極應對' }
      ],
      sampleSize: 6,
      errorHint: '積極方法能真正解決問題或健康紓壓。',
      source: 'PDF #8 p.24、p.29、p.51–52'
    },
    {
      id: 'EX-U1-06', scope: 'ext', unit: 'EX-U1', topic: 'EX-U1', type: 'SA', difficulty: 'L2',
      prompt: '【人際邊界與網安情境】陌生網友約小美於校外私下見面，小美應如何處理？',
      keywords: [
        ['拒絕', '不見面', '不去'],
        ['保留', '證據', '截圖', '不透露', '個人資料'],
        ['父母', '老師', '成人', '告知', '報警']
      ],
      modelAnswer: '堅決拒絕 → 保留對話證據、不透露個人資料 → 離開並告知父母、老師等可信成人。',
      errorHint: '切勿單獨赴約；記住「拒絕、留證、告知成人」。',
      source: 'PDF #8 p.68 #1'
    },
    {
      id: 'EX-U1-07', scope: 'ext', unit: 'EX-U1', topic: 'EX-U1', type: 'TF', difficulty: 'L3',
      prompt: '判斷與修正下列青春期敘述（PDF #3 勘誤題）。',
      statements: [
        { text: '月經最後階段是子宮內膜剝落並經陰道排出。', isTrue: true, reason: '已修正 PDF #3 p.38 #2 錯誤排序答案。' },
        { text: '「長出腿毛」是青春期男女典型第二性徵辨識題。', isTrue: false, wrong: '長出腿毛', fix: '臉上長出鬍鬚（男生典型特徵）', reason: '男女都可能長腿毛，應改以典型特徵如鬍鬚或喉結辨識。' }
      ],
      errorHint: '辨識題應採用最具區分度的典型第二性徵。',
      source: 'PDF #3（已勘誤）'
    },

    // ==================== EX-U2 ====================
    {
      id: 'EX-U2-01', scope: 'ext', unit: 'EX-U2', topic: 'EX-U2', type: 'CL', difficulty: 'L2',
      mode: 'classify',
      prompt: '【地理元素分類】區分中國主要山脈與主要河流。',
      categories: ['主要山脈', '主要河流'],
      items: [
        { text: '喜馬拉雅山脈', cat: '主要山脈' },
        { text: '太行山脈', cat: '主要山脈' },
        { text: '大興安嶺', cat: '主要山脈' },
        { text: '崑崙山脈', cat: '主要山脈' },
        { text: '秦嶺', cat: '主要山脈' },
        { text: '天山山脈', cat: '主要山脈' },
        { text: '長江', cat: '主要河流' },
        { text: '黃河', cat: '主要河流' },
        { text: '珠江', cat: '主要河流' }
      ],
      sampleSize: 9,
      errorHint: '已統一用字為「喜馬拉雅山脈」；三條大河均自西向東流入海洋。',
      source: 'PDF #6 p.87–92（已勘誤）'
    },
    {
      id: 'EX-U2-02', scope: 'ext', unit: 'EX-U2', topic: 'EX-U2', type: 'OR', difficulty: 'L2',
      svg: 'china_terrain',
      prompt: '【排序】把下列中國地區地勢由高至低排列（按教材高度下限）。',
      steps: ['青藏高原', '內蒙古高原', '山東丘陵', '華北平原'],
      errorHint: '青藏高原（第一級階梯）＞ 內蒙古高原（第二級）＞ 山東丘陵 ＞ 華北平原。',
      source: 'PDF #11 p.21 七 #1'
    },
    {
      id: 'EX-U2-03', scope: 'ext', unit: 'EX-U2', topic: 'EX-U2', type: 'TF', difficulty: 'L3',
      prompt: '【易錯陷阱判斷】判斷下列敘述是否正確。',
      statements: [
        { text: '廣東省的省會是珠海。', isTrue: false, wrong: '珠海', fix: '廣州', reason: '廣東省省會是廣州，珠海是鄰近澳門的城市。' }
      ],
      errorHint: '澳門學生高鑑別度陷阱題：省會是「廣州」。',
      source: 'PDF #11 p.18 三 #5'
    },
    {
      id: 'EX-U2-04', scope: 'ext', unit: 'EX-U2', topic: 'EX-U2', type: 'CL', difficulty: 'L2',
      mode: 'classify',
      prompt: '【南北方與青藏生活對比】把下列特徵歸入對應地區。',
      categories: ['南方地區', '北方／西北地區', '青藏地區'],
      items: [
        { text: '人口稠密', cat: '南方地區' },
        { text: '主食吃米飯', cat: '南方地區' },
        { text: '寒冷少雨', cat: '北方／西北地區' },
        { text: '放牧羊群', cat: '北方／西北地區' },
        { text: '日夜溫差大穿易脫袍子（藏族）', cat: '青藏地區' }
      ],
      sampleSize: 5,
      errorHint: '青藏高原日夜溫差極大，故藏袍寬鬆易脫便於調節體溫。',
      source: 'PDF #11 p.20、PDF #13'
    },
    {
      id: 'EX-U2-05', scope: 'ext', unit: 'EX-U2', topic: 'EX-U2', type: 'OF', difficulty: 'L2',
      prompt: '海拔高度每上升 {{1000米}}，氣溫約下降 {{6°C}}。',
      answer: ['1000米', '6°C'],
      aliases: { 0: ['1000 米', '一千米', '1公里'], 1: ['6℃', '6度', '6'] },
      unitWarnings: { 0: { match: '1000', message: '漏單位提醒：應填「1000米」，不可漏寫「米」。' } },
      errorHint: '海拔每升高 1000 米，氣溫平均下降約 6°C。',
      source: 'PDF #13 p.3（已修正漏單位）'
    },
    {
      id: 'EX-U2-06', scope: 'ext', unit: 'EX-U2', topic: 'EX-U2', type: 'SA', difficulty: 'L2',
      prompt: '【資料閱讀】為甚麼青藏高原又被稱為「地球第三極」？當地較適合耕種還是畜牧？',
      keywords: [
        ['4000', '海拔', '低溫', '寒冷', '南北極'],
        ['畜牧', '草原']
      ],
      modelAnswer: '平均海拔 4000 米以上、全年低溫寒冷（如南北極）；當地草原廣闊且低溫乾燥，整體較適合畜牧（耐寒耐旱作物如青稞／小麥次之）。',
      errorHint: '回答兩點：高寒特徵＋較適合畜牧業。',
      source: 'PDF #11 p.24'
    },
    {
      id: 'EX-U2-07', scope: 'ext', unit: 'EX-U2', topic: 'EX-U2', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【少數民族文化配對池】把民族與代表文化、文字、節慶或建築配對。',
      pairs: [
        { left: '苗族', right: '蘆笙舞、吊腳樓' },
        { left: '蒙古族', right: '那達慕大會、蒙古包' },
        { left: '傣族', right: '潑水節、竹樓' },
        { left: '納西族', right: '東巴文' },
        { left: '藏族', right: '酥油茶、藏曆新年' }
      ],
      errorHint: '已修正錯字：「蘆笙舞」（非蘆生舞）及「東巴文」（非巴東文）。',
      source: 'PDF #14（已勘誤）'
    },
    {
      id: 'EX-U2-08', scope: 'ext', unit: 'EX-U2', topic: 'EX-U2', type: 'FB', difficulty: 'L2',
      prompt: '中國特色景觀有 {{雲南石林}}、梯田等；新疆吐魯番因夏季極炎熱有「{{火洲}}」之稱；鄰近澳門的內地城市是 {{珠海}}。',
      answer: ['雲南石林', '火洲', '珠海'],
      distractors: ['香港', '深圳', '桂林'],
      errorHint: '已在地化為鄰近澳門之「珠海」（原教材深圳）。',
      source: 'PDF #6 p.30（已在地化與勘誤）'
    },

    // ==================== EX-U3 ====================
    {
      id: 'EX-U3-01', scope: 'ext', unit: 'EX-U3', topic: 'EX-U3', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【特殊繁殖與育幼配對】',
      pairs: [
        { left: '雄海馬', right: '育兒袋（卵在雄性體內孵化）' },
        { left: '袋鼠', right: '育兒袋（有袋哺乳類）' },
        { left: '蝴蝶', right: '會結蛹（完全變態）' },
        { left: '蜻蜓／蝗蟲', right: '不會結蛹' },
        { left: '蛋黃', right: '為胚胎提供營養' }
      ],
      errorHint: '已修正 PDF #2 p.45 答案誤印為「貓」：在育兒袋孵化卵的是雄海馬。',
      source: 'PDF #2（已勘誤）'
    },
    {
      id: 'EX-U3-02', scope: 'ext', unit: 'EX-U3', topic: 'EX-U3', type: 'OF', difficulty: 'L2',
      prompt: '人類胎兒在母體內的懷孕期一般約為 {{40}} 周。',
      answer: ['40'],
      aliases: { 0: ['四十'] },
      errorHint: '已統一為課本標準「40 周」（非 38 周）。',
      source: 'PDF #2 p.25（已統一）'
    },
    {
      id: 'EX-U3-03', scope: 'ext', unit: 'EX-U3', topic: 'EX-U3', type: 'MC', difficulty: 'L2',
      prompt: '古人養蠶取絲，主要是在蠶生命週期的哪個階段進行？',
      options: [
        { key: 'A', text: '卵' },
        { key: 'B', text: '幼蟲' },
        { key: 'C', text: '結繭（蛹）' },
        { key: 'D', text: '成蟲破繭而出' }
      ],
      answer: 'C',
      errorHint: '蠶會在準備化蛹時吐絲結繭，人們於此時取絲。',
      source: 'PDF #5、PDF #11 p.20 五 #4'
    },
    {
      id: 'EX-U3-04', scope: 'ext', unit: 'EX-U3', topic: 'EX-U3', type: 'CL', difficulty: 'L3',
      mode: 'classify',
      prompt: '【易混淆動物分類池】',
      categories: ['哺乳類', '魚類', '鳥類', '爬行類', '非昆蟲（蛛形／多足）'],
      items: [
        { text: '蝙蝠', cat: '哺乳類' },
        { text: '海豚', cat: '哺乳類' },
        { text: '鯨', cat: '哺乳類' },
        { text: '海馬', cat: '魚類' },
        { text: '鯊魚', cat: '魚類' },
        { text: '飛魚', cat: '魚類' },
        { text: '企鵝', cat: '鳥類' },
        { text: '龜', cat: '爬行類' },
        { text: '鱷魚', cat: '爬行類' },
        { text: '蜘蛛', cat: '非昆蟲（蛛形／多足）' },
        { text: '蠍子', cat: '非昆蟲（蛛形／多足）' },
        { text: '蜈蚣', cat: '非昆蟲（蛛形／多足）' }
      ],
      sampleSize: 9,
      errorHint: '用「鰓」呼吸（非「腮」）；蜘蛛、蠍子、蜈蚣腳數多於 6 隻，皆非昆蟲。',
      source: 'PDF #9 p.32–42（已修正錯字）'
    },
    {
      id: 'EX-U3-05', scope: 'ext', unit: 'EX-U3', topic: 'EX-U3', type: 'FB', difficulty: 'L2',
      svg: 'bee_anatomy',
      prompt: '【蜜蜂身體結構填圖】對照示意圖，標註昆蟲 5 個部位：A 為 {{觸角}}、B 為 {{頭}}、C 為 {{胸}}、D 為 {{腹}}、E 為 {{口器}}。',
      answer: ['觸角', '頭', '胸', '腹', '口器'],
      distractors: ['鰓', '鱗片', '脊柱'],
      errorHint: '昆蟲主要分頭、胸、腹三部分，頭部有觸角與口器。',
      source: 'PDF #9 p.63 #1'
    },
    {
      id: 'EX-U3-06', scope: 'ext', unit: 'EX-U3', topic: 'EX-U3', type: 'OR', difficulty: 'L1',
      prompt: '【腳數量排序】把下列動物的腳數量由多至少排列。',
      steps: ['蜈蚣', '蜜蜂（6 隻）', '老虎（4 隻）', '鴨（2 隻）'],
      errorHint: '多足的蜈蚣 ＞ 昆蟲蜜蜂（6 隻）＞ 哺乳類老虎（4 隻）＞ 鳥類鴨（2 隻）。',
      source: 'PDF #9 p.43 #1'
    },
    {
      id: 'EX-U3-07', scope: 'ext', unit: 'EX-U3', topic: 'EX-U3', type: 'SA', difficulty: 'L2',
      prompt: '【生活情境辨析】(1) 蜘蛛和蜈蚣是昆蟲嗎？為甚麼？ (2) 龜可在水陸生活，是兩棲類嗎？',
      keywords: [
        ['不是', '三對', '四對', '多對', '六隻', '6隻'],
        ['爬行類', '肺', '乾燥', '硬鱗', '不是']
      ],
      modelAnswer: '(1) 不是；昆蟲只有三對腳，蜘蛛有四對、蜈蚣多對。(2) 不是；龜皮膚乾燥有硬鱗且只用肺呼吸，屬爬行類。',
      errorHint: '必須同時回答「不是」以及科學特徵原因。',
      source: 'PDF #9 p.48–49'
    },

    // ==================== EX-U4 ====================
    {
      id: 'EX-U4-01', scope: 'ext', unit: 'EX-U4', topic: 'EX-U4', type: 'CL', difficulty: 'L2',
      mode: 'classify',
      prompt: '【地震應變分類】分辨「地震前／地震時／地震後」的正確做法。',
      categories: ['地震前（預防）', '地震時（避險）', '地震後（撤離與檢查）'],
      items: [
        { text: '準備應急包', cat: '地震前（預防）' },
        { text: '加固高大家具', cat: '地震前（預防）' },
        { text: '躲在堅固桌下', cat: '地震時（避險）' },
        { text: '遠離玻璃窗', cat: '地震時（避險）' },
        { text: '關閉燃氣並切勿乘升降機', cat: '地震後（撤離與檢查）' },
        { text: '在空曠處檢查傷勢', cat: '地震後（撤離與檢查）' }
      ],
      sampleSize: 6,
      errorHint: '已修正錯字「岩漿」（非岩槳）；記清震前、震時、震後三階段。',
      source: 'PDF #1 p.26–27（已勘誤）'
    },
    {
      id: 'EX-U4-02', scope: 'ext', unit: 'EX-U4', topic: 'EX-U4', type: 'OR', difficulty: 'L2',
      prompt: '【排序】學校地震避難演練的正確次序。',
      steps: [
        '就地蹲下掩護',
        '保護頭部並抓住桌腳',
        '震動停止後聽從老師指示疏散',
        '有序走往空曠操場'
      ],
      errorHint: '口訣：趴下、掩護、穩住 → 等震動停止再疏散到空曠處。',
      source: 'PDF #1 p.27'
    },
    {
      id: 'EX-U4-03', scope: 'ext', unit: 'EX-U4', topic: 'EX-U4', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【惡劣天氣應對分類】（澳門地球物理氣象局語境）',
      pairs: [
        { left: '熱帶氣旋（颱風）', right: '固定室外物件、遠離岸邊，玻璃貼膠紙以減低碎裂飛散傷人風險' },
        { left: '暴雨與山泥傾瀉', right: '遠離斜坡及護土牆' },
        { left: '雷暴', right: '立即停止水上活動、遠離導電體' }
      ],
      errorHint: '澳門另設五級風暴潮警告（藍／黃／橙／紅／黑）；貼膠紙是減低飛散傷人風險，非防爆。',
      source: 'PDF #10（澳門在地化與已勘誤）'
    },

    // ==================== EX-BIO ====================
    {
      id: 'EX-BIO-01', scope: 'ext', unit: 'EX-BIO', topic: 'EX-BIO', type: 'CL', difficulty: 'L2',
      mode: 'classify',
      prompt: '【植物分類】分辨「有花植物」與「無花植物」。',
      categories: ['有花植物', '無花植物'],
      items: [
        { text: '蓮花', cat: '有花植物' },
        { text: '向日葵', cat: '有花植物' },
        { text: '水仙', cat: '有花植物' },
        { text: '松樹', cat: '無花植物' },
        { text: '蕨類', cat: '無花植物' },
        { text: '苔蘚', cat: '無花植物' }
      ],
      sampleSize: 6,
      errorHint: '已刪除 PDF #9 誤列之蘑菇／靈芝（屬真菌，不是無花植物）。',
      source: 'PDF #9 p.21、p.40（已勘誤）'
    },
    {
      id: 'EX-BIO-02', scope: 'ext', unit: 'EX-BIO', topic: 'EX-BIO', type: 'CL', difficulty: 'L2',
      mode: 'classify',
      prompt: '【植物適應環境分類】把構造特徵對應到植物生長環境。',
      categories: ['沙漠', '熱帶雨林', '濕地'],
      items: [
        { text: '刺狀葉、肥厚莖', cat: '沙漠' },
        { text: '深根／淺廣根吸水', cat: '沙漠' },
        { text: '板狀根支撐高大樹身', cat: '熱帶雨林' },
        { text: '闊大光滑葉、藤本莖', cat: '熱帶雨林' },
        { text: '直立氣根協助呼吸', cat: '濕地' },
        { text: '蓮藕洞孔幫助通氣', cat: '濕地' }
      ],
      sampleSize: 6,
      errorHint: '沙漠植物重在儲水減蒸發；雨林重在爭光排水；濕地重在通氣。',
      source: 'PDF #9 p.4–5、p.11–12、p.17–18、p.22、p.26'
    },
    {
      id: 'EX-BIO-03', scope: 'ext', unit: 'EX-BIO', topic: 'EX-BIO', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【動物適應與防衛配對】',
      pairs: [
        { left: '北極熊', right: '厚毛與脂肪保暖' },
        { left: '企鵝', right: '厚羽毛與脂肪保暖' },
        { left: '駱駝', right: '濃縮尿液省水' },
        { left: '沙漠棉尾兔', right: '大耳散熱' },
        { left: '草蜢', right: '保護色' },
        { left: '枯葉蝶', right: '擬態' },
        { left: '箭毒蛙', right: '警戒色' },
        { left: '豪豬', right: '尖刺防衛' }
      ],
      errorHint: '已修正：企鵝覆蓋的是「厚羽毛」，不是「厚毛」。',
      source: 'PDF #9 p.12、p.27、p.33（已勘誤）'
    },
    {
      id: 'EX-BIO-04', scope: 'ext', unit: 'EX-BIO', topic: 'EX-BIO', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【植物繁殖延伸】種子傳播方式配對。',
      pairs: [
        { left: '櫻桃', right: '動物傳播' },
        { left: '銀合歡', right: '彈射傳播' },
        { left: '蒲公英', right: '風力傳播' },
        { left: '椰子', right: '水流傳播' }
      ],
      errorHint: '已修正 PDF #2 答案對調（櫻桃＝動物、銀合歡＝彈射）；註：蝙蝠可協助熱帶植物授粉。',
      source: 'PDF #2 p.22 #5（已勘誤）'
    },

    // ==================== EX-ENV ====================
    {
      id: 'EX-ENV-01', scope: 'ext', unit: 'EX-ENV', topic: 'EX-ENV', type: 'OF', difficulty: 'L1',
      prompt: '地球表面分為七大洲與 {{五}} 大洋（包括太平洋、大西洋、印度洋、北冰洋及 {{南冰洋}}）。',
      answer: ['五', '南冰洋'],
      aliases: { 0: ['5'] },
      errorHint: '已廢除舊說法「四大洋」，現代地理劃分為五大洋（含南冰洋）。',
      source: 'PDF #1 p.1（已更新）'
    },
    {
      id: 'EX-ENV-02', scope: 'ext', unit: 'EX-ENV', topic: 'EX-ENV', type: 'OF', difficulty: 'L2',
      prompt: '首次率隊完成環球航行的航海家是 {{麥哲倫}}；在極地雪地常用的傳統運輸工具是 {{雪橇}}。',
      answer: ['麥哲倫', '雪橇'],
      errorHint: '已修正 PDF #1 p.59 錯印為「海鮮」之誤。',
      source: 'PDF #1 p.50、p.59（已勘誤）'
    },
    {
      id: 'EX-ENV-03', scope: 'ext', unit: 'EX-ENV', topic: 'EX-ENV', type: 'MC', difficulty: 'L3',
      prompt: '根據森林／生態區面積統計表，面積佔比最大（45.0%）的生態區是：',
      options: [
        { key: 'A', text: '新熱帶' },
        { key: 'B', text: '埃塞俄比亞／非洲區' },
        { key: 'C', text: '東洋界' },
        { key: 'D', text: '古北界' }
      ],
      answer: 'A',
      errorHint: '已修正 PDF #1 p.71 答案誤植為非洲區（30.0%）；正確為新熱帶（45.0%）。',
      source: 'PDF #1 p.71（已勘誤）'
    },

    // ==================== EX-WX ====================
    {
      id: 'EX-WX-01', scope: 'ext', unit: 'EX-WX', topic: 'EX-WX', type: 'OR', difficulty: 'L1',
      svg: 'water_cycle',
      prompt: '【水循環排序】把水循環過程由起點依序排列。',
      steps: ['海洋湖泊水蒸發', '水蒸氣遇冷凝結成雲', '雲中小水點積聚變重', '降雨與匯流'],
      errorHint: '蒸發 → 凝結成雲 → 積聚變重 → 降雨與匯流。',
      source: 'PDF #10 p.40、p.52'
    },
    {
      id: 'EX-WX-02', scope: 'ext', unit: 'EX-WX', topic: 'EX-WX', type: 'CL', difficulty: 'L2',
      mode: 'classify',
      prompt: '【雲 vs 霧比較】分辨雲和霧的特徵（相同點：皆由水蒸氣遇冷凝結而成，主要為液態，高空冷雲含冰晶）。',
      categories: ['雲', '霧'],
      items: [
        { text: '形成於高空', cat: '雲' },
        { text: '四季皆有', cat: '雲' },
        { text: '遮蔽陽光令天色陰暗', cat: '雲' },
        { text: '接近地面形成', cat: '霧' },
        { text: '多見於春季', cat: '霧' },
        { text: '降低地面能見度', cat: '霧' }
      ],
      sampleSize: 6,
      errorHint: '已修正 PDF #10 矛盾：雲主要為液態小水滴，高空冷雲亦含固態冰晶。',
      source: 'PDF #10 p.56（已勘誤）'
    },
    {
      id: 'EX-WX-03', scope: 'ext', unit: 'EX-WX', topic: 'EX-WX', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【澳門四季天氣表】配對季節與主要天氣特徵。',
      pairs: [
        { left: '春季（3–4 月）', right: '溫暖潮濕多霧' },
        { left: '夏季（5–9 月）', right: '炎熱多雨多颱風' },
        { left: '秋季（10–11 月）', right: '清涼乾爽易火災' },
        { left: '冬季（12–次年 2 月）', right: '寒冷乾燥' }
      ],
      errorHint: '已在地化為澳門氣候語境。',
      source: 'PDF #10（澳門在地化）'
    },

    // ==================== EX-BODY ====================
    {
      id: 'EX-BODY-01', scope: 'ext', unit: 'EX-BODY', topic: 'EX-BODY', type: 'CL', difficulty: 'L2',
      mode: 'classify',
      prompt: '【隨意 vs 反射動作判斷】按控制中樞分類。',
      categories: ['隨意動作（大腦）', '反射動作（脊髓）', '反射動作（腦幹）'],
      items: [
        { text: '舉手發問', cat: '隨意動作（大腦）' },
        { text: '打羽毛球', cat: '隨意動作（大腦）' },
        { text: '觸熱縮手', cat: '反射動作（脊髓）' },
        { text: '膝跳反射', cat: '反射動作（脊髓）' },
        { text: '眨眼反射', cat: '反射動作（腦幹）' }
      ],
      sampleSize: 5,
      errorHint: '重大勘誤：眨眼反射由「腦幹」控制（已修正 PDF #4 錯歸脊髓）。',
      source: 'PDF #4 p.19 #7、PDF #11 p.11（已勘誤）'
    },
    {
      id: 'EX-BODY-02', scope: 'ext', unit: 'EX-BODY', topic: 'EX-BODY', type: 'OF', difficulty: 'L2',
      prompt: '泌尿系統主要器官是 {{腎}}，負責過濾血液中的廢物與多餘水分；尿液經 {{輸尿管}} 送到 {{膀胱}} 暫存，再經 {{尿道}} 排出體外。',
      answer: ['腎', '輸尿管', '膀胱', '尿道'],
      aliases: { 0: ['腎臟'] },
      errorHint: '已修正 PDF #4 漏寫「廢物」：腎負責過濾血液中的廢物與多餘水分。',
      source: 'PDF #4 p.6、PDF #11（已勘誤）'
    },
    {
      id: 'EX-BODY-03', scope: 'ext', unit: 'EX-BODY', topic: 'EX-BODY', type: 'SA', difficulty: 'L2',
      prompt: '【生活情境】踢足球大量流汗後喝汽水且長期憋尿，會有甚麼健康風險？',
      keywords: [
        ['糖分', '開水', '白開水', '補充水分'],
        ['泌尿系統', '膀胱炎', '腎結石']
      ],
      modelAnswer: '流汗有助調節體溫，但汽水糖分高不宜代替開水補充水分；長期憋尿容易損害泌尿系統（如膀胱炎、腎結石）。',
      errorHint: '應分別回應「喝汽水」和「長期憋尿」兩方面的風險。',
      source: 'PDF #11 p.15'
    },
    {
      id: 'EX-BODY-04', scope: 'ext', unit: 'EX-BODY', topic: 'EX-BODY', type: 'FB', difficulty: 'L2',
      prompt: '吸煙釋出 {{尼古丁}}（致癮）與焦油；殘留在衣物／家具上的有害殘餘物稱為 {{三手煙}}；長期過量飲酒會影響判斷力並損害肝臟（如 {{肝硬化}}）。',
      answer: ['尼古丁', '三手煙', '肝硬化'],
      distractors: ['一手煙', '二手煙', '酒精'],
      errorHint: '殘留在衣物與家具表面的是「三手煙」，與飄在空氣中的二手煙不同。',
      source: 'PDF #11 p.2–3、p.12'
    },

    // ==================== EX-HIST ====================
    {
      id: 'EX-HIST-01', scope: 'ext', unit: 'EX-HIST', topic: 'EX-HIST', type: 'OR', difficulty: 'L2',
      prompt: '【歷史事件排序】把下列中國歷史事件由先至後排列。',
      steps: ['張騫出使西域', '鐵木真建大蒙古國', '忽必烈滅宋', '鄭和首次下西洋'],
      errorHint: '漢代（張騫）→ 蒙古／元前（鐵木真）→ 元滅宋（忽必烈）→ 明代（鄭和）。',
      source: 'PDF #11 p.21 七 #2'
    },
    {
      id: 'EX-HIST-02', scope: 'ext', unit: 'EX-HIST', topic: 'EX-HIST', type: 'CL', difficulty: 'L2',
      mode: 'classify',
      prompt: '【絲路交流分類】區分由中國傳入西域與由西域傳入中國的物產。',
      categories: ['中國 → 西域', '西域 → 中國'],
      items: [
        { text: '茶葉', cat: '中國 → 西域' },
        { text: '瓷器', cat: '中國 → 西域' },
        { text: '絲綢', cat: '中國 → 西域' },
        { text: '胡琴', cat: '西域 → 中國' },
        { text: '葡萄', cat: '西域 → 中國' }
      ],
      sampleSize: 5,
      errorHint: '絲綢、瓷器、茶葉由中國傳出；葡萄、胡琴等由西域傳入。',
      source: 'PDF #11 p.21 六 #2'
    },
    {
      id: 'EX-HIST-03', scope: 'ext', unit: 'EX-HIST', topic: 'EX-HIST', type: 'TF', difficulty: 'L3',
      prompt: '【重大史實勘誤】判斷下列歷史敘述正誤。',
      statements: [
        { text: '宋朝人蔡倫改良造紙術。', isTrue: false, wrong: '宋朝', fix: '東漢', reason: '蔡倫是東漢人，負責改良造紙術。' },
        { text: '宋朝設立了科舉制度。', isTrue: false, wrong: '宋朝設立', fix: '隋朝設立（宋朝完善擴大）', reason: '科舉制度創始於隋朝；另已修正 PDF #11 錯字「科學考試」→「科舉考試」。' },
        { text: '北宋畢昇發明了活字印刷術。', isTrue: true, reason: '北宋畢昇發明泥活字印刷術。' }
      ],
      errorHint: '記熟三個朝代：東漢蔡倫、隋朝科舉、北宋畢昇。',
      source: 'PDF #5、PDF #11（重大勘誤已修正）'
    },
    {
      id: 'EX-HIST-04', scope: 'ext', unit: 'EX-HIST', topic: 'EX-HIST', type: 'SA', difficulty: 'L2',
      prompt: '【史實 vs 文學】說明《西遊記》與歷史上玄奘西行取經的一項不同之處。',
      keywords: [
        ['徒弟', '神怪', '孫悟空', '獨自', '天竺', '印度', '翻譯', '佛經']
      ],
      modelAnswer: '例如：《西遊記》有三位徒弟與神怪情節，正史中玄奘是獨自前往天竺（印度）取經並翻譯佛經。',
      errorHint: '區分文學創作情節與真實歷史紀錄。',
      source: 'PDF #11 p.23'
    },

    // ==================== EX-ASTRO ====================
    {
      id: 'EX-ASTRO-01', scope: 'ext', unit: 'EX-ASTRO', topic: 'EX-ASTRO', type: 'CL', difficulty: 'L2',
      mode: 'classify',
      prompt: '【地球自轉 vs 公轉分類】把下列天文現象歸類。',
      categories: ['地球自轉', '地球公轉（配地軸傾斜）'],
      items: [
        { text: '晝夜交替', cat: '地球自轉' },
        { text: '時區差異', cat: '地球自轉' },
        { text: '四季變化', cat: '地球公轉（配地軸傾斜）' },
        { text: '太陽光直射與斜射交替', cat: '地球公轉（配地軸傾斜）' }
      ],
      sampleSize: 4,
      errorHint: '自轉一日引起晝夜與時差；公轉一年配地軸傾斜引起四季。',
      source: 'PDF #7、PDF #11 p.29–30'
    },
    {
      id: 'EX-ASTRO-02', scope: 'ext', unit: 'EX-ASTRO', topic: 'EX-ASTRO', type: 'MC', difficulty: 'L3',
      prompt: '【安全紅線】觀看日蝕時，下列哪種做法才安全正確？',
      options: [
        { key: 'A', text: '直接用肉眼看' },
        { key: 'B', text: '用普通望遠鏡看' },
        { key: 'C', text: '戴太陽眼鏡看' },
        { key: 'D', text: '使用太陽濾光片或把影像投射到白紙板上觀看' }
      ],
      answer: 'D',
      errorHint: '重大安全修正：肉眼、太陽眼鏡及普通望遠鏡直視太陽均會嚴重傷眼。',
      source: 'PDF #7（已修正重大安全錯誤）'
    },
    {
      id: 'EX-ASTRO-03', scope: 'ext', unit: 'EX-ASTRO', topic: 'EX-ASTRO', type: 'FB', difficulty: 'L2',
      prompt: '八大行星中，體積最大的是 {{木星}}；目前確認衞星數目最多的是 {{土星}}；距離太陽最近的是 {{水星}}。',
      answer: ['木星', '土星', '水星'],
      distractors: ['火星', '金星', '海王星'],
      errorHint: '重大科學更新：目前確認衞星最多的是「土星」（非舊教材木星）。',
      source: 'PDF #7 p.25／p.57（已更新）'
    },
    {
      id: 'EX-ASTRO-04', scope: 'ext', unit: 'EX-ASTRO', topic: 'EX-ASTRO', type: 'SA', difficulty: 'L2',
      prompt: '【生活情境】無雲的夜晚整晚看不到月亮，這是發生月蝕嗎？',
      keywords: [
        ['不是'],
        ['初一', '新月', '朔'],
        ['背面', '滿月']
      ],
      modelAnswer: '不是；這是農曆初一（新月／朔），太陽照在月球背面，整晚看不見月光。月蝕只在滿月前後發生，且不會整晚維持。',
      errorHint: '分清「新月（農曆初一）」與「月蝕（滿月前後）」。',
      source: 'PDF #11 p.32'
    },
    {
      id: 'EX-ASTRO-05', scope: 'ext', unit: 'EX-ASTRO', topic: 'EX-ASTRO', type: 'TF', difficulty: 'L3',
      prompt: '判斷下列天文與科學敘述正誤。',
      statements: [
        { text: '月蝕分為半影月蝕、月偏蝕、月全蝕（進階）。', isTrue: true, reason: '基礎先掌握偏蝕／全蝕，進階加上半影月蝕。' },
        { text: '氣球向後噴氣推動小車前進，是反作用力。', isTrue: true, reason: '符合作用力與反作用力原理（氣球車實驗）。' },
        { text: '滿月只能在晚上看到。', isTrue: false, wrong: '只能', fix: '主要／最清晰', reason: '傍晚或清晨有時也能在天空看見滿月，不應寫絕對詞「只能」。' }
      ],
      errorHint: '留心判斷題中的絕對字眼「只能」。',
      source: 'PDF #7 p.5／p.30、PDF #11 p.31'
    }
  ];

  GS_EX_META.version = '2026.12.27-p0';
  GS_EX_BANK.forEach((q) => {
    const isCoreUnitExt = /^EX-U[1-4]$/.test(q.unit);
    q.grade = q.grade || 'P5';
    q.term = q.term || 1;
    q.period = q.period || 'ext';
    q.curriculumScope = q.curriculumScope || (isCoreUnitExt ? 'p5a_ext' : 'beyond_p5a');
    q.outOfP5ACore = !isCoreUnitExt;
  });

  global.GS_EX_META = GS_EX_META;
  global.GS_EX_BANK = GS_EX_BANK;
})(typeof window !== 'undefined' ? window : globalThis);
