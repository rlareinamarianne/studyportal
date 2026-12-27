/* 2026–2027 學年第二段中文科詞問紙一 & 二（校內測驗必考）
 * 涵蓋：第 11、12 課（U4）、第 14、15 課（U5）、第 17、18、19 課（U6）
 * 共 32 個必考詞解（雙向：32 題填詞語＋32 題寫解釋＋7 組配對）及 9 題課文問答（共 80 題）
 * 另附 1 組「詞解雙向」動態生成器（給解釋填詞語／給詞語選解釋）
 */
(function () {
  const VOCAB_QA = [
    // U4 第十一課《高錕與光纖》
    { id: 'QA-W01', unit: 'U4', lesson: '第 11 課《高錕與光纖》', word: '切磋', def: '比喻互相研究、討論。' },
    { id: 'QA-W02', unit: 'U4', lesson: '第 11 課《高錕與光纖》', word: '貢獻', def: '對社會公眾有所助益的行為。' },
    { id: 'QA-W03', unit: 'U4', lesson: '第 11 課《高錕與光纖》', word: '按部就班', def: '按照一定的條理，遵循一定的程序。' },
    { id: 'QA-W04', unit: 'U4', lesson: '第 11 課《高錕與光纖》', word: '鍥而不捨', def: '比喻堅持到底，奮勉不懈。' },
    { id: 'QA-W05', unit: 'U4', lesson: '第 11 課《高錕與光纖》', word: '不以為然', def: '不認為是對的，多用來表示不同意。' },
    // U4 第十二課《籃球明星姚明》
    { id: 'QA-W06', unit: 'U4', lesson: '第 12 課《籃球明星姚明》', word: '得天獨厚', def: '獨得上天的厚愛，具有特別優越的天然條件。' },
    { id: 'QA-W07', unit: 'U4', lesson: '第 12 課《籃球明星姚明》', word: '枯燥', def: '單調、沒有趣味。' },
    { id: 'QA-W08', unit: 'U4', lesson: '第 12 課《籃球明星姚明》', word: '違背', def: '違反、不遵守。' },
    { id: 'QA-W09', unit: 'U4', lesson: '第 12 課《籃球明星姚明》', word: '淘汰', def: '經由選擇或競爭，剔除不好或不合適的人或物。' },
    { id: 'QA-W10', unit: 'U4', lesson: '第 12 課《籃球明星姚明》', word: '氣餒', def: '喪失鬥志，失去勇氣和信心。' },
    // U6 第十七課《豆腐頌》
    { id: 'QA-W11', unit: 'U6', lesson: '第 17 課《豆腐頌》', word: '隨心所欲', def: '完全順隨自己的心情去做事。' },
    { id: 'QA-W12', unit: 'U6', lesson: '第 17 課《豆腐頌》', word: '象徵', def: '以有形的事物來表現無形的觀念。' },
    // U6 第十八課《色香味俱全的中國菜》
    { id: 'QA-W13', unit: 'U6', lesson: '第 18 課《色香味俱全的中國菜》', word: '輝煌', def: '成績出色、顯著。' },
    { id: 'QA-W14', unit: 'U6', lesson: '第 18 課《色香味俱全的中國菜》', word: '垂涎三尺', def: '比喻看見別人的好東西很想得到。' },
    { id: 'QA-W15', unit: 'U6', lesson: '第 18 課《色香味俱全的中國菜》', word: '不勝枚舉', def: '事物太多，不能一一舉出。' },
    { id: 'QA-W16', unit: 'U6', lesson: '第 18 課《色香味俱全的中國菜》', word: '講究', def: '講求、重視。' },
    { id: 'QA-W17', unit: 'U6', lesson: '第 18 課《色香味俱全的中國菜》', word: '博大精深', def: '思想、學識廣博深遠。' },
    // U6 第十九課《春卷的故事》
    { id: 'QA-W18', unit: 'U6', lesson: '第 19 課《春卷的故事》', word: '祈求', def: '深切地盼望得到。' },
    { id: 'QA-W19', unit: 'U6', lesson: '第 19 課《春卷的故事》', word: '小巧玲瓏', def: '形容細緻精巧。' },
    { id: 'QA-W20', unit: 'U6', lesson: '第 19 課《春卷的故事》', word: '傳統', def: '世代相傳，有傳承延續性質、具有特點的社會因素。' },
    { id: 'QA-W21', unit: 'U6', lesson: '第 19 課《春卷的故事》', word: '記載', def: '把事情寫下來。' },
    { id: 'QA-W22', unit: 'U6', lesson: '第 19 課《春卷的故事》', word: '滋味', def: '泛指食物的味道；也比喻感覺。' },
    // U5 第十四課《老藤椅》
    { id: 'QA-W23', unit: 'U5', lesson: '第 14 課《老藤椅》', word: '協調', def: '配合得適當。' },
    { id: 'QA-W24', unit: 'U5', lesson: '第 14 課《老藤椅》', word: '安詳', def: '平靜、從容不迫、穩重。' },
    { id: 'QA-W25', unit: 'U5', lesson: '第 14 課《老藤椅》', word: '美輪美奐', def: '房屋裝飾得極為華美。' },
    { id: 'QA-W26', unit: 'U5', lesson: '第 14 課《老藤椅》', word: '自作主張', def: '未徵求他人意見，便自己作主張、作決定。' },
    { id: 'QA-W27', unit: 'U5', lesson: '第 14 課《老藤椅》', word: '不知所措', def: '形容人惶恐不安，不知道怎麼辦才好。' },
    // U5 第十五課《桂花雨》
    { id: 'QA-W28', unit: 'U5', lesson: '第 15 課《桂花雨》', word: '故鄉', def: '家鄉，自己出生或長期居住過的地方。' },
    { id: 'QA-W29', unit: 'U5', lesson: '第 15 課《桂花雨》', word: '無論', def: '表示在任何條件下結果都不會改變。' },
    { id: 'QA-W30', unit: 'U5', lesson: '第 15 課《桂花雨》', word: '迷人', def: '令人陶醉和迷戀。' },
    { id: 'QA-W31', unit: 'U5', lesson: '第 15 課《桂花雨》', word: '成熟', def: '植物的果實等長到可以收穫的程度，泛指生物發育到完備階段。' },
    { id: 'QA-W32', unit: 'U5', lesson: '第 15 課《桂花雨》', word: '趕緊', def: '抓緊時機，毫不拖延。' }
  ];

  // 1. 32 題給解釋填詞語（仿照校內測驗卷「四、詞語解釋」）
  const fbQuestions = VOCAB_QA.map(v => ({
    id: v.id,
    unit: v.unit,
    type: 'fb',
    level: 'L2',
    tag: '校內必考・詞解',
    isEx: false,
    prompt: `【詞語解釋】根據解釋寫出對應的詞語（${v.lesson}）：\n＿＿＿＿：${v.def}`,
    answer: v.word,
    aliases: [v.word],
    explain: `${v.word}：${v.def}`
  }));

  // 2. 7 組每課詞解配對題
  const lessonOrder = [
    '第 11 課《高錕與光纖》',
    '第 12 課《籃球明星姚明》',
    '第 14 課《老藤椅》',
    '第 15 課《桂花雨》',
    '第 17 課《豆腐頌》',
    '第 18 課《色香味俱全的中國菜》',
    '第 19 課《春卷的故事》'
  ];
  const matchQuestions = lessonOrder.map((lesson, idx) => {
    const items = VOCAB_QA.filter(v => v.lesson === lesson);
    const left = items.map(v => v.def);
    const right = items.map(v => v.word);
    // Shift right array deterministically so choices aren't aligned in row order
    const shift = items.length > 2 ? 2 : 1;
    const rightShuffled = right.map((_, i) => right[(i + shift) % right.length]);
    const answerMap = right.map(w => rightShuffled.indexOf(w));
    return {
      id: `QA-M0${idx + 1}`,
      unit: items[0].unit,
      type: 'match',
      level: 'L2',
      tag: '校內必考・詞解配對',
      isEx: false,
      prompt: `【詞解配對】把${lesson}的詞語解釋與正確詞語配對起來：`,
      left,
      right: rightShuffled,
      answerMap,
      answer: items.map(v => `${v.word}：${v.def}`).join('；'),
      explain: `來自第二段中文科詞問紙（${lesson}）。`
    };
  });

  // 3. 9 題課文必考問答（自評核對參考答案）
  const qaQuestions = [
    {
      id: 'QA-Q01', unit: 'U4', type: 'rewrite', level: 'L3', tag: '校內必考・問答', isEx: false,
      prompt: '《高錕與光纖》的開頭和結尾都引用了他人的話語，有甚麼作用？',
      subhint: '提示：留意開頭吸引讀者與結尾增強說服力，以及結構手法。',
      modelAnswer: '課文首段用名人的話突出__高錕__的貢獻，吸引讀者猜測和追看。尾段再次引用他人的話來說明__高錕__的貢獻，增強說服力，在內容和表達手法上都運用了首尾呼應的方法。',
      answer: '課文首段用名人的話突出__高錕__的貢獻，吸引讀者猜測和追看。尾段再次引用他人的話來說明__高錕__的貢獻，增強說服力，在內容和表達手法上都運用了首尾呼應的方法。',
      explain: '答題重點：① 首段突出貢獻、吸引追看；② 尾段再次說明貢獻、增強說服力；③ 首尾呼應。'
    },
    {
      id: 'QA-Q02', unit: 'U4', type: 'rewrite', level: 'L2', tag: '校內必考・問答', isEx: false,
      prompt: '__高錕__的發明對人類生活有甚麼貢獻？',
      subhint: '提示：從光纖帶來的生活改變與日後研究兩方面作答。',
      modelAnswer: '__高錕__發明了光纖，為人類生活和娛樂習慣帶來重大改變，而且為後來的研究提供了堅實的基石。',
      answer: '__高錕__發明了光纖，為人類生活和娛樂習慣帶來重大改變，而且為後來的研究提供了堅實的基石。',
      explain: '答題重點：發明光纖 → 改變生活和娛樂習慣 ＋ 為後來研究提供堅實基石。'
    },
    {
      id: 'QA-Q03', unit: 'U4', type: 'rewrite', level: 'L2', tag: '校內必考・問答', isEx: false,
      prompt: '__姚明__在每個新階段的開頭，技術總是落後於人，他怎樣面對挫折？這反映了他的甚麼性格？',
      subhint: '提示：寫出他的具體行動＋性格特點。',
      modelAnswer: '__姚明__面對挫折時沒有放棄，不斷努力練習，以便迎頭趕上，這反映了他堅毅不屈的性格特點。',
      answer: '__姚明__面對挫折時沒有放棄，不斷努力練習，以便迎頭趕上，這反映了他堅毅不屈的性格特點。',
      explain: '答題重點：不放棄、不斷努力練習迎頭趕上 → 反映「堅毅不屈」的性格。'
    },
    {
      id: 'QA-Q04', unit: 'U6', type: 'rewrite', level: 'L3', tag: '校內必考・問答', isEx: false,
      prompt: '《豆腐頌》最後一段說豆腐是「含有深遠意義的食品」，「深遠意義」是指甚麼？',
      subhint: '提示：從豆腐的象徵意義與價錢對象兩方面作答。',
      modelAnswer: '豆腐是貧苦老實和勤勞的象徵。因為豆腐價錢便宜，是貧苦大眾喜歡的食物。',
      answer: '豆腐是貧苦老實和勤勞的象徵。因為豆腐價錢便宜，是貧苦大眾喜歡的食物。',
      explain: '答題重點：象徵貧苦老實和勤勞；價錢便宜，受貧苦大眾喜歡。'
    },
    {
      id: 'QA-Q05', unit: 'U6', type: 'rewrite', level: 'L3', tag: '校內必考・問答', isEx: false,
      prompt: '《豆腐頌》的作者寫這篇文章有甚麼目的？',
      subhint: '提示：說明特點＋讚頌豆腐平民與不平凡之處。',
      modelAnswer: '作者通過這篇文章，說明豆腐的特點，讚頌豆腐既是平民化的食品，也可以代表__中國__文化精神的一些特徵，也是不平凡的。',
      answer: '作者通過這篇文章，說明豆腐的特點，讚頌豆腐既是平民化的食品，也可以代表__中國__文化精神的一些特徵，也是不平凡的。',
      explain: '答題重點：說明豆腐特點、讚頌平民化且代表__中國__文化精神特徵（不平凡）。'
    },
    {
      id: 'QA-Q06', unit: 'U6', type: 'rewrite', level: 'L3', tag: '校內必考・問答', isEx: false,
      prompt: '《春卷的故事》一文中，為甚麼「潰不成卷」要加上引號？',
      subhint: '提示：先說引號作用（特殊含義），再解釋源自哪個成語。',
      modelAnswer: '這裏加引號是為了標明具有特殊含義的詞語，因為「潰不成卷」來自成語「潰不成軍」，意思是軍隊被打敗後，士兵到處逃跑，不成隊伍。這裏借用了部分意思，指餅皮破損，包不了餡，成不了春卷。',
      answer: '這裏加引號是為了標明具有特殊含義的詞語，因為「潰不成卷」來自成語「潰不成軍」，意思是軍隊被打敗後，士兵到處逃跑，不成隊伍。這裏借用了部分意思，指餅皮破損，包不了餡，成不了春卷。',
      explain: '答題重點：標明特殊含義 → 改自「潰不成軍」 → 指餅皮破損包不了餡。'
    },
    {
      id: 'QA-Q07', unit: 'U5', type: 'rewrite', level: 'L2', tag: '校內必考・問答', isEx: false,
      prompt: '《老藤椅》中，__婷婷__對老藤椅的看法有所轉變，是甚麼促使她改變想法？',
      subhint: '提示：寫出小女孩的話，以及她明白了媽媽怎樣的情感。',
      modelAnswer: '她改變想法主要是因為她聽到小女孩說坐在老藤椅上「就像奶奶抱着我」，才明白媽媽珍視老藤椅的原因是由於對外婆的深切思念。',
      answer: '她改變想法主要是因為她聽到小女孩說坐在老藤椅上「就像奶奶抱着我」，才明白媽媽珍視老藤椅的原因是由於對外婆的深切思念。',
      explain: '答題重點：小女孩的話「就像奶奶抱着我」→ 明白媽媽對外婆的深切思念。'
    },
    {
      id: 'QA-Q08', unit: 'U5', type: 'rewrite', level: 'L3', tag: '校內必考・問答', isEx: false,
      prompt: '《老藤椅》中運用了多種修辭手法，有甚麼好處？',
      subhint: '提示：從描寫事物、情感表達與節奏感三方面作答。',
      modelAnswer: '運用多種修辭手法，可使文章裏的事物描寫得更具體傳神，情感表達更動人，讀起來更有節奏感。',
      answer: '運用多種修辭手法，可使文章裏的事物描寫得更具體傳神，情感表達更動人，讀起來更有節奏感。',
      explain: '答題重點：事物更具體傳神、情感更動人、讀起來更有節奏感。'
    },
    {
      id: 'QA-Q09', unit: 'U5', type: 'rewrite', level: 'L3', tag: '校內必考・問答', isEx: false,
      prompt: '《桂花雨》最後一段，寫「我又想起了在故鄉童年時代的『搖花樂』，還有那搖落的陣陣桂花雨。」這句有甚麼深意？',
      subhint: '提示：特別分析句中的「又」字代表甚麼情感。',
      modelAnswer: '句子中的「又」字，說明了「我」不是第一次想起故鄉童年時代的「搖花樂」和桂花雨，簡單的一句話，表達了「我」對故鄉深深的思念之情。',
      answer: '句子中的「又」字，說明了「我」不是第一次想起故鄉童年時代的「搖花樂」和桂花雨，簡單的一句話，表達了「我」對故鄉深深的思念之情。',
      explain: '答題重點：「又」字表示不止一次想起 → 表達對故鄉深深的思念之情。'
    }
  ];

  // 1b. 32 題給詞語寫解釋（仿照校內測驗卷「四、詞語解釋」反向考法，含參考解釋自評）
  const defQuestions = VOCAB_QA.map((v, idx) => ({
    id: `QA-D${String(idx + 1).padStart(2, '0')}`,
    unit: v.unit,
    type: 'rewrite',
    level: 'L2',
    tag: '校內必考・寫解釋',
    isEx: false,
    prompt: `【詞語解釋】寫出以下詞語的意思（${v.lesson}）：\n${v.word}：＿＿＿＿＿＿＿＿`,
    subhint: '寫出意思後，點擊「查看參考答案」核對詞問紙標準解釋並自評。',
    modelAnswer: v.def,
    answer: v.def,
    explain: `${v.word}：${v.def}`
  }));

  window.CHI_QA_CORE_QUESTIONS = [].concat(fbQuestions, defQuestions, matchQuestions, qaQuestions);
  window.CHI_QA_VOCAB = VOCAB_QA;

  // 4. 動態詞解雙向生成器（給解釋寫詞語／給詞語選解釋）
  window.CHI_QA_TEMPLATE = function (allowedUnits) {
    const uSet = new Set(allowedUnits && allowedUnits.length ? allowedUnits : ['U4', 'U5', 'U6']);
    const pool = VOCAB_QA.filter(v => uSet.has(v.unit));
    if (!pool.length) return null;
    const item = pool[Math.floor(Math.random() * pool.length)];
    const modeRoll = Math.random();
    if (modeRoll < 0.34) {
      return {
        id: 'QAGEN-W-' + item.id + '-' + Math.floor(Math.random() * 10000),
        unit: item.unit,
        type: 'fb',
        level: 'L2',
        tag: '詞解雙向・動態',
        isGen: true,
        prompt: `【詞解雙向】根據解釋寫出詞語（${item.lesson}）：\n＿＿＿＿：${item.def}`,
        answer: item.word,
        aliases: [item.word],
        explain: `${item.word}：${item.def}`
      };
    }
    if (modeRoll < 0.67) {
      return {
        id: 'QAGEN-R-' + item.id + '-' + Math.floor(Math.random() * 10000),
        unit: item.unit,
        type: 'rewrite',
        level: 'L2',
        tag: '詞解雙向・動態',
        isGen: true,
        prompt: `【詞解雙向】寫出以下詞語的解釋（${item.lesson}）：\n${item.word}：＿＿＿＿＿＿＿＿`,
        subhint: '寫出意思後，點擊「查看參考答案」核對標準解釋並自評。',
        modelAnswer: item.def,
        answer: item.def,
        explain: `${item.word}：${item.def}`
      };
    }
    const distractors = VOCAB_QA.filter(v => v.id !== item.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(v => v.def);
    const options = [item.def].concat(distractors).sort(() => Math.random() - 0.5);
    return {
      id: 'QAGEN-D-' + item.id + '-' + Math.floor(Math.random() * 10000),
      unit: item.unit,
      type: 'mc',
      level: 'L2',
      tag: '詞解雙向・動態',
      isGen: true,
      prompt: `【詞解雙向】「${item.word}」在${item.lesson}中的正確解釋是甚麼？`,
      options,
      answer: item.def,
      explain: `${item.word}：${item.def}`
    };
  };
})();
