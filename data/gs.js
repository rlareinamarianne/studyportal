/* 小學常識科（小五）核心動態題庫 — data/gs.js
 * 範圍：澳門小五上冊 U1–U4（T1–T11），共 86 題。
 * 與 gs.html、data/gs_ex.js 完全解耦；本檔只存放純資料。
 */
(function (global) {
  'use strict';

  const GS_META = {
    version: '2026.12.27-p0',
    gradeLabel: '常識科',
    gradeLabels: { P5: '五年級', P6: '六年級' },
    termLabels: { 1: '上學期', 2: '下學期' },
    periodLabels: { 1: '第一段', 2: '第二段' },
    coreUnits: [
      {
        id: 'U1', grade: 'P5', term: 1, period: 1,
        title: '第一單元：人之初',
        topics: [
          { id: 'T1', title: '課題 1：青春期的生理變化' },
          { id: 'T2', title: '課題 2：青春期的身心健康' },
          { id: 'T3', title: '課題 3：兩性相處' }
        ]
      },
      {
        id: 'U2', grade: 'P5', term: 1, period: 1,
        title: '第二單元：祖國面面觀',
        topics: [
          { id: 'T4', title: '課題 4：地球上的中國' },
          { id: 'T5', title: '課題 5：中國的地理面貌' },
          { id: 'T6', title: '課題 6：中國的行政區域' }
        ]
      },
      {
        id: 'U3', grade: 'P5', term: 1, period: 2,
        title: '第三單元：生物的繁殖（二）',
        topics: [
          { id: 'T7', title: '課題 7：動物的分類' },
          { id: 'T8', title: '課題 8：動物的繁殖' }
        ]
      },
      {
        id: 'U4', grade: 'P5', term: 1, period: 2,
        title: '第四單元：地球秘密',
        topics: [
          { id: 'T9', title: '課題 9：地表' },
          { id: 'T10', title: '課題 10：地球內部的秘密' },
          { id: 'T11', title: '課題 11：自然災害' }
        ]
      }
    ],
    typeLabels: {
      FB: '供詞填充',
      OF: '不供詞填充',
      CL: '分類／配對',
      MS: '多選題',
      MC: '單選題',
      OR: '順序排列',
      TF: '判斷／改錯',
      SA: '情境／簡答',
      DG: '看圖填圖',
      TF_FIX: '是非改錯',
      IJ: '看圖判斷',
      IO: '看圖排序'
    },
    errataNotes: [
      '受孕排序（T1）：依課本 p.9 修正為「相遇 → 包圍 → 結合 → 著床」。',
      '中國人口世界排名（T4）：截至 2026 年，中國是世界第二大人口國。',
      '澳門位於珠江口方位（T5）：修正為「西岸」（日常用水取自西江）。',
      '四大高原／基本地形（T5）：統一為「雲貴高原」；五種基本地形不含「沙漠」（屬乾旱地貌）。',
      '沿海省級清單（T6）：僅列 11 省市區＋2 特區。'
    ]
  };

  const GS_CORE_BANK = [
    // ==================== U1T1 ====================
    {
      id: 'U1T1-01', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T1', type: 'FB', difficulty: 'L1',
      prompt: '{{青春期}} 是由兒童逐漸發育成長為大人的過渡時期，約在 {{10歲}} 開始，一般 {{女孩}} 的發育時間較 {{男孩}} 早。',
      answer: ['青春期', '10歲', '女孩', '男孩'],
      aliases: { 1: ['10 歲', '十歲'] },
      distractors: ['成年期', '嬰兒期', '8歲', '12歲'],
      errorHint: '留意女孩一般比男孩較早踏入青春期，起點約 10 歲。',
      source: '課本 p.5'
    },
    {
      id: 'U1T1-02', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T1', type: 'FB', difficulty: 'L1',
      prompt: '進入青春期後，男孩子的聲線會變得 {{沙啞低沉}}，喉結突出；女生臀部因皮下脂肪增加而變得 {{渾圓}}。',
      answer: ['沙啞低沉', '渾圓'],
      aliases: { 0: ['低沉', '沙啞', '低沉沙啞'] },
      distractors: ['高亢清脆', '尖銳', '消瘦', '扁平'],
      errorHint: '男生聲音變「沙啞低沉」，女生臀部因脂肪增加變得「渾圓」。',
      source: '課本 p.5、12'
    },
    {
      id: 'U1T1-03', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T1', type: 'OF', difficulty: 'L2',
      prompt: '女生的卵巢約每月排出一顆卵子，同時子宮內膜會 {{增厚}}，準備迎接 {{受精卵}}。若卵子沒有受精，內膜剝落經陰道排出體外，這就是 {{月經}}，排經時間一般約 {{3至7日}}。',
      answer: ['增厚', '受精卵', '月經', '3至7日'],
      aliases: { 3: ['3-7日', '3至7天', '3-7天', '三至七日', '三至七天'] },
      unitWarnings: { 0: { match: '變大', message: '易錯提醒：子宮內膜應寫「增厚」，不可只寫「變大」。' } },
      errorHint: '子宮內膜每月會「增厚」以保護受精卵；未受精則剝落成月經（約 3 至 7 日）。',
      source: '課本 p.6'
    },
    {
      id: 'U1T1-04', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T1', type: 'OF', difficulty: 'L2',
      prompt: '男生的 {{睪丸}} 開始製造精子，當精子量達到飽和就會排出體外，這種通常在睡覺時發生的現象稱為 {{夢遺}}。',
      answer: ['睪丸', '夢遺'],
      aliases: { 0: ['睾丸'] },
      errorHint: '製造精子的器官是「睪丸」，睡夢中自然排出稱為「夢遺」。',
      source: '作業 p.104；課本 p.8'
    },
    {
      id: 'U1T1-05', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T1', type: 'OF', difficulty: 'L2',
      prompt: '男性 {{陰囊}} 作用為保護睪丸及 {{調節溫度}}，以利精子製造；{{包皮}} 容易藏污納垢，須定期翻起清洗；{{尿道}} 既是精液射出的管道，也是排出 {{尿液}} 的管道。',
      answer: ['陰囊', '調節溫度', '包皮', '尿道', '尿液'],
      aliases: { 1: ['控制溫度', '保持適當溫度'], 4: ['小便'] },
      errorHint: '陰囊負責保護睪丸與調節溫度；尿道同時排出精液與尿液。',
      source: '課本 p.8'
    },
    {
      id: 'U1T1-06', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T1', type: 'OF', difficulty: 'L2',
      prompt: '胎兒在母體子宮內發育成長，所需營養經 {{臍帶}} 輸送，大約 {{四十}} 周後發育完成，經陰道離開母體。',
      answer: ['臍帶', '四十'],
      aliases: { 1: ['40'] },
      unitWarnings: { 1: { match: '十', message: '易錯提醒：懷孕期約「四十／40」周，切勿漏寫「四」或寫成「十周」。' } },
      errorHint: '營養經「臍帶」輸送給胎兒，發育完成需約 40 周。',
      source: '課本 p.12；作業 p.105'
    },
    {
      id: 'U1T1-07', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T1', type: 'OF', difficulty: 'L2',
      prompt: '嬰兒的性別主要由 {{爸爸的精子}} 決定。',
      answer: ['爸爸的精子'],
      aliases: { 0: ['精子', '父親的精子', '男性的精子'] },
      errorHint: '胎兒的性別是由爸爸的精子所決定。',
      source: '課本 p.9'
    },
    {
      id: 'U1T1-08', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T1', type: 'CL', difficulty: 'L1',
      mode: 'classify',
      svg: 'reproductive_overview',
      prompt: '【動態分類】分辨女性內生殖器與男性生殖器。',
      categories: ['女性內生殖器', '男性生殖器'],
      items: [
        { text: '陰道', cat: '女性內生殖器' },
        { text: '子宮', cat: '女性內生殖器' },
        { text: '輸卵管', cat: '女性內生殖器' },
        { text: '卵巢', cat: '女性內生殖器' },
        { text: '陰莖', cat: '男性生殖器' },
        { text: '包皮', cat: '男性生殖器' },
        { text: '陰囊', cat: '男性生殖器' },
        { text: '睪丸', cat: '男性生殖器' },
        { text: '輸精管', cat: '男性生殖器' },
        { text: '尿道', cat: '男性生殖器' }
      ],
      sampleSize: 8,
      errorHint: '易漏「子宮」，亦容易把「陰莖」與「包皮」混淆。',
      source: '課本 p.6、8'
    },
    {
      id: 'U1T1-09', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T1', type: 'CL', difficulty: 'L1',
      mode: 'classify',
      prompt: '【動態分類】區分青春期男孩、女孩及共同的身體變化。',
      categories: ['男孩', '女孩', '男女共同'],
      items: [
        { text: '胸部發育隆起', cat: '女孩' },
        { text: '私處長出毛髮', cat: '男女共同' },
        { text: '長出喉結', cat: '男孩' },
        { text: '臀部變得渾圓', cat: '女孩' },
        { text: '聲音沙啞低沉', cat: '男孩' },
        { text: '陰莖和陰囊變大', cat: '男孩' },
        { text: '肌肉結實強壯', cat: '男孩' },
        { text: '身高體重明顯增加', cat: '男女共同' }
      ],
      sampleSize: 8,
      errorHint: '私處長毛髮和身高體重明顯增加屬男女共同變化。',
      source: '課本 p.5'
    },
    {
      id: 'U1T1-10', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T1', type: 'OR', difficulty: 'L3',
      prompt: '【排序】把人類受孕過程由先至後正確排列（已勘誤）。',
      steps: [
        '男性勃起陰莖進入女性陰道',
        '精液從尿道射出進入陰道及子宮',
        '精子游到輸卵管與卵子相遇',
        '精子包圍卵子',
        '一條精子與卵子結合形成受精卵',
        '受精卵移向子宮於子宮內膜著床'
      ],
      errorHint: '勘誤關鍵：必須先「游到輸卵管與卵子相遇」，才會「包圍卵子」，最後「結合 → 著床」。',
      source: '課本 p.9（已修正作業 p.104 標號）'
    },
    {
      id: 'U1T1-11', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T1', type: 'TF', difficulty: 'L2',
      prompt: '判斷下列句子是否正確（錯誤者須寫出正確改法）。',
      statements: [
        { text: '男性夢遺是正常的生理現象。', isTrue: true, reason: '青春期後精子量達飽和會在睡夢中自然排出。' },
        { text: '經期時，女性一定會感到不適。', isTrue: false, wrong: '一定', fix: '不一定／因人而異', reason: '經期反應因人而異，並非每位女性都會感到不適。' },
        { text: '青春期女性的聲音會變沙啞。', isTrue: false, wrong: '女性', fix: '男性', reason: '青春期男生喉結突出，聲線會變得沙啞低沉。' },
        { text: '性是不可告人的禁忌話題。', isTrue: false, wrong: '不可告人的禁忌話題', fix: '個人隱私，但不是禁忌', reason: '有疑問應循正當途徑向父母、師長或醫生請教。' }
      ],
      errorHint: '分辨「生理常態」與「絕對字眼（如一定）」，並記住性屬個人隱私而非禁忌。',
      source: '作業 p.105；課本 p.4、7'
    },
    {
      id: 'U1T1-12', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T1', type: 'SA', difficulty: 'L2',
      prompt: '若對性與青春期變化有疑問，可以透過哪些正確途徑了解？並舉出一項月經期間應注意的事項。',
      keywords: [
        ['父母', '家長', '老師', '師長', '醫生', '科普', '書籍'],
        ['均衡飲食', '足夠休息', '休息', '衛生用品', '衛生巾', '清潔', '適量運動', '舒適衣物']
      ],
      modelAnswer: '正確途徑：請教父母、老師、醫生或閱讀科普書籍。經期注意（任選一項）：均衡飲食、足夠休息、選用合適衛生用品、穿著舒適衣物、保持身體清潔、適量運動。',
      errorHint: '答題要同時涵蓋「查詢途徑」與「經期注意事項」兩部分。',
      source: '課本 p.4、7'
    },

    // ==================== U1T2 ====================
    {
      id: 'U1T2-01', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T2', type: 'OF', difficulty: 'L1',
      prompt: '青春期的發育受先天及後天因素影響，當中 {{遺傳}} 是先天（不可控）因素；{{飲食}}、{{運動}} 及 {{休息}} 屬於後天（可控）因素。',
      answer: ['遺傳', '飲食', '運動', '休息'],
      aliases: { 1: ['營養', '飲食習慣'], 3: ['睡眠'] },
      errorHint: '遺傳影響身高、膚色、血型，屬先天不可控因素。',
      source: '課本 p.14–15'
    },
    {
      id: 'U1T2-02', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T2', type: 'FB', difficulty: 'L1',
      prompt: '少吃 {{刺激性}} 的食物有助防止 {{暗瘡}} 惡化；保持身體清潔有助預防暗瘡和 {{體臭}}。',
      answer: ['刺激性', '暗瘡', '體臭'],
      distractors: ['清淡', '營養', '發燒', '濕疹'],
      errorHint: '辛辣煎炸等「刺激性」食物會加重油脂分泌與暗瘡。',
      source: '作業 p.106；課本 p.16'
    },
    {
      id: 'U1T2-03', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T2', type: 'OF', difficulty: 'L1',
      prompt: '每個人的外貌、身型、性格都是 {{獨一無二}} 的，所以我們要懂得 {{欣賞}} 自己，不必與其他人作比較。',
      answer: ['獨一無二', '欣賞'],
      errorHint: '舊卷易錯：曾誤寫「思想」；應填「獨一無二、欣賞」。',
      source: '作業 p.106；課本 p.19'
    },
    {
      id: 'U1T2-04', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T2', type: 'OF', difficulty: 'L2',
      prompt: '遇到學習問題時，應跟 {{師長}} 一起討論，了解自己不足，制定 {{學習計劃}}；持續運動除了強健體魄，更能減少 {{壓力}}。',
      answer: ['師長', '學習計劃', '壓力'],
      aliases: { 0: ['老師', '父母'], 1: ['學習計畫'] },
      errorHint: '遇學業困難可請教師長並制定學習計劃；運動有助減壓。',
      source: '作業 p.106；課本 p.21、24'
    },
    {
      id: 'U1T2-05', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T2', type: 'OF', difficulty: 'L2',
      prompt: '為維持身體健康，一個星期最少要做 {{三次}} 運動，每次最少 {{20分鐘}}。',
      answer: ['三次', '20分鐘'],
      aliases: { 0: ['3次', '3 次'], 1: ['20 分鐘', '二十分鐘'] },
      unitWarnings: { 1: { match: '20', message: '易錯提醒：漏寫單位「分鐘」，應填「20分鐘」。' } },
      errorHint: '記住口訣：每週至少 3 次，每次至少 20 分鐘。',
      source: '課本 p.24'
    },
    {
      id: 'U1T2-06', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T2', type: 'CL', difficulty: 'L3',
      mode: 'classify',
      prompt: '【動態分類】分辨暗瘡與體臭的主要成因。',
      categories: ['暗瘡成因', '體臭成因'],
      items: [
        { text: '睡眠不足', cat: '暗瘡成因' },
        { text: '沒有保持身體清潔', cat: '體臭成因' },
        { text: '不換洗衣服', cat: '體臭成因' },
        { text: '經常進食刺激性食物', cat: '暗瘡成因' },
        { text: '精神緊張、壓力大', cat: '暗瘡成因' }
      ],
      sampleSize: 5,
      errorHint: '睡眠不足、刺激性食物與壓力主要引發暗瘡；清潔不足與不換衣服容易造成體臭。',
      source: '課本 p.16'
    },
    {
      id: 'U1T2-07', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T2', type: 'MS', difficulty: 'L2',
      prompt: '以下哪些是青春期男女共同的心理變化？（可多選）',
      options: [
        { key: 'A', text: '注重外表及穿著' },
        { key: 'B', text: '重視朋輩認同' },
        { key: 'C', text: '情緒易波動' },
        { key: 'D', text: '尋求獨立自主' },
        { key: 'E', text: '容易自滿驕傲' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      errorHint: '「容易自滿驕傲」並非青春期的普遍共同心理變化。',
      source: '作業 p.106；課本 p.17'
    },
    {
      id: 'U1T2-08', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T2', type: 'MS', difficulty: 'L2',
      prompt: '我們可以如何培養運動習慣？（可多選）',
      options: [
        { key: 'A', text: '尋找運動同伴' },
        { key: 'B', text: '定立目標' },
        { key: 'C', text: '遇到困難就放棄' },
        { key: 'D', text: '定立運動時間表' }
      ],
      answer: ['A', 'B', 'D'],
      errorHint: '培養運動習慣需要持之以恆，不可遇到困難就放棄。',
      source: '課本 p.24；作業 p.106'
    },
    {
      id: 'U1T2-09', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T2', type: 'MS', difficulty: 'L2',
      prompt: '以下哪些是沉迷上網、玩電動遊戲的害處？（可多選）',
      options: [
        { key: 'A', text: '上課精神不集中' },
        { key: 'B', text: '眼睛疲勞' },
        { key: 'C', text: '胃痛' },
        { key: 'D', text: '不能上網時煩躁不安' }
      ],
      answer: ['A', 'B', 'D'],
      errorHint: '「胃痛」不是課本列出的沉迷上網主要害處。',
      source: '課本 p.23'
    },
    {
      id: 'U1T2-10', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T2', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【情境配對】把青春期困擾與適當解決方法配對起來。',
      pairs: [
        { left: '擔心長得不夠好看', right: '發掘優點，內在美勝外在美' },
        { left: '與家人發生衝突', right: '坦誠溝通，互相尊重' },
        { left: '擔心學業成績', right: '尋求老師幫助，做運動放鬆' },
        { left: '不懂得交友', right: '參加群體活動，主動關懷別人' },
        { left: '對性感到好奇疑惑', right: '參加性教育活動，詢問師長' }
      ],
      errorHint: '面對不同困擾，都應採取積極溝通或尋求正當支援的方法。',
      source: '課本 p.18–19'
    },
    {
      id: 'U1T2-11', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T2', type: 'SA', difficulty: 'L2',
      prompt: '青春期男女若沒有保持良好衛生習慣，身體容易出現哪兩種問題？',
      keywords: [['體臭'], ['暗瘡']],
      modelAnswer: '體臭、暗瘡。',
      errorHint: '記住兩項最常見的青春期衛生問題：體臭與暗瘡。',
      source: '舊卷 p.3 簡答原題'
    },

    // ==================== U1T3 ====================
    {
      id: 'U1T3-01', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T3', type: 'MS', difficulty: 'L1',
      prompt: '以下哪些性格特質較容易受人喜歡？（可多選）',
      options: [
        { key: 'A', text: '溫柔' },
        { key: 'B', text: '大方' },
        { key: 'C', text: '自私' },
        { key: 'D', text: '善良' }
      ],
      answer: ['A', 'B', 'D'],
      errorHint: '自私會損害人際關係；溫柔、大方、善良皆為受歡迎特質。',
      source: '課本 p.31'
    },
    {
      id: 'U1T3-02', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T3', type: 'MS', difficulty: 'L2',
      prompt: '以下哪些是「愛」的表現？（可多選）',
      options: [
        { key: 'A', text: '妒忌' },
        { key: 'B', text: '無私奉獻' },
        { key: 'C', text: '寬恕' },
        { key: 'D', text: '關懷' }
      ],
      answer: ['B', 'C', 'D'],
      errorHint: '真正的愛包括無私奉獻、寬恕與關懷，而非妒忌。',
      source: '課本 p.32'
    },
    {
      id: 'U1T3-03', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T3', type: 'MS', difficulty: 'L2',
      prompt: '未成年發生性行為會導致甚麼後果？（可多選）',
      options: [
        { key: 'A', text: '影響學業' },
        { key: 'B', text: '可能會被判監禁' },
        { key: 'C', text: '令家人擔心' },
        { key: 'D', text: '可能導致懷孕' }
      ],
      answer: ['A', 'B', 'C', 'D'],
      errorHint: '以上四項均為課本列舉的潛在後果。',
      source: '作業 p.107；課本 p.34'
    },
    {
      id: 'U1T3-04', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T3', type: 'FB', difficulty: 'L2',
      prompt: '由於青春期男女心理發育還不成熟，較缺乏 {{判斷}} 能力，因此在求學階段應先以學業為重。',
      answer: ['判斷'],
      distractors: ['觀察', '運動', '表達'],
      errorHint: '青春期仍較缺乏「判斷」能力，求學階段應先以學業為重。',
      source: '舊卷一原題'
    },
    {
      id: 'U1T3-05', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T3', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【情境配對】選擇與異性相處的正確態度。',
      pairs: [
        { left: '異性朋友致電相約單獨約會', right: '提議約多位朋友同行，避免經常單獨相處' },
        { left: '需要與異性單獨傾談', right: '保持適當距離' },
        { left: '男女雙方持不同意見', right: '彼此尊重，認真聆聽，互補不足' }
      ],
      distractors: ['立即報警求助'],
      errorHint: '日常正常互動不需報警，應以尊重、適當距離與群體同行處理。',
      source: '舊卷三連線配對'
    },
    {
      id: 'U1T3-06', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T3', type: 'TF', difficulty: 'L3',
      prompt: '判斷是否認同下列說法，並留意原因。',
      statements: [
        { text: '對異性產生好感。', isTrue: true, reason: '這是青春期正常的心理表現。' },
        { text: '男孩子不應該玩洋娃娃。', isTrue: false, wrong: '不應該', fix: '可以', reason: '性格與喜好沒有性別之分。' },
        { text: '男女相愛就等於要有性行為。', isTrue: false, wrong: '就等於', fix: '不等於', reason: '性行為不等於愛，愛是尊重、關懷與負責任。' },
        { text: '有性經驗就等於成熟。', isTrue: false, wrong: '就等於', fix: '不等於', reason: '成熟是指心理、判斷與負責任的能力，不是性經驗。' }
      ],
      errorHint: '破除性別刻板印象與對「愛／成熟」的誤解。',
      source: '作業 p.108；課本 p.29、32、34'
    },
    {
      id: 'U1T3-07', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T3', type: 'MS', difficulty: 'L1',
      prompt: '【安全辨識】以下哪些情境或環境具有潛在危險、應該遠離？（可多選）',
      options: [
        { key: 'A', text: '約陌生網友見面' },
        { key: 'B', text: '陌生人冒稱父母朋友要求開門' },
        { key: 'C', text: '暗處被跟蹤' },
        { key: 'D', text: '初次見面被請喝酒' },
        { key: 'E', text: '與異性單獨共處一室' },
        { key: 'F', text: '和同學在學校圖書館溫習' }
      ],
      answer: ['A', 'B', 'C', 'D', 'E'],
      errorHint: '和同學在學校圖書館溫習屬於安全的公開學習環境。',
      source: '作業 p.107；課本 p.35–36'
    },
    {
      id: 'U1T3-08', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T3', type: 'SA', difficulty: 'L2',
      prompt: '列舉兩種保護自己、遠離性侵害的做法。',
      keywords: [
        ['網友', '陌生人', '開門', '深夜', '獨自', '飲酒', '陰暗', '呼救', '報警', '告訴家人', '告知家人']
      ],
      modelAnswer: '任選兩項：不約網友見面、不隨便跟陌生人回家、成人不在家不開門、被非禮大聲呼救／報警、不深夜獨自回家、不與陌生人搭訕、外出告知家人回家時間、遠離飲酒與陰暗環境。',
      errorHint: '重點在於遠離高風險情境及懂得求救與告知家人。',
      source: '課本 p.35–36'
    },

    // ==================== U2T4 ====================
    {
      id: 'U2T4-01', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T4', type: 'OF', difficulty: 'L1',
      prompt: '中國有 {{960萬}} 平方公里的陸地面積，是全球陸地面積第 {{三}} 大的國家（僅次於俄羅斯與加拿大）。',
      answer: ['960萬', '三'],
      aliases: { 0: ['960 萬'], 1: ['3'] },
      unitWarnings: { 0: { match: '960', message: '漏寫單位提醒：應填「960萬」，不可漏寫「萬」！' } },
      errorHint: '陸地面積切勿漏「萬」字；全球排第三（俄、加、中）。',
      source: '課本 p.41、47；作業 p.108'
    },
    {
      id: 'U2T4-02', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T4', type: 'OF', difficulty: 'L1',
      prompt: '中國位於 {{亞洲}} 東部，東臨 {{太平洋}}；截至 2026 年，中國是世界第 {{二}} 大人口國。',
      answer: ['亞洲', '太平洋', '二'],
      aliases: { 2: ['2'] },
      errorHint: '時效勘誤：2018 舊版寫第一，截至 2026 年中國為世界「第二」大人口國。',
      source: '2026 年校內測驗卷；課本 p.41'
    },
    {
      id: 'U2T4-03', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T4', type: 'OF', difficulty: 'L1',
      prompt: '中華民族是以 {{漢}} 族為主體的 {{56}} 個民族的統稱；中國最大島嶼是 {{台灣島}}，第二大島嶼是 {{海南島}}。',
      answer: ['漢', '56', '台灣島', '海南島'],
      aliases: { 0: ['漢族'], 2: ['臺灣島', '台灣'], 3: ['海南'] },
      errorHint: '56 個民族包括漢族與 55 個少數民族；第一大島台灣島、第二大島海南島。',
      source: '課本 p.42–45；作業 p.108'
    },
    {
      id: 'U2T4-04', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T4', type: 'OF', difficulty: 'L2',
      prompt: '澳門特別行政區管轄的土地面積為 {{30.5}} 平方公里（2020 年 9 月統計）。',
      answer: ['30.5'],
      errorHint: '依教材 2020 年 9 月統計數據，填 30.5。',
      source: '作業 p.108'
    },
    {
      id: 'U2T4-05', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T4', type: 'FB', difficulty: 'L2',
      prompt: '中國的陸上鄰國共有 {{14}} 個，東面有 {{朝鮮}}，西面有 {{阿富汗}}，南面有越南、{{緬甸}}、老撾等；北面有俄羅斯和 {{蒙古}}（邊界線最長）。',
      answer: ['14', '朝鮮', '阿富汗', '緬甸', '蒙古'],
      distractors: ['日本', '南韓', '菲律賓', '汶萊'],
      errorHint: '干擾詞「日本、南韓、菲律賓、汶萊」皆為隔海相望國家，不是陸上鄰國。',
      source: '課本 p.46–47'
    },
    {
      id: 'U2T4-06', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T4', type: 'SA', difficulty: 'L2',
      prompt: '寫出兩個與中國隔海相望的國家（共有 6 個）。',
      keywords: [['韓國', '南韓', '日本', '菲律賓', '汶萊', '馬來西亞', '印度尼西亞', '印尼']],
      modelAnswer: '任選兩個：韓國（南韓）、日本、菲律賓、汶萊、馬來西亞、印度尼西亞。',
      errorHint: '注意與「陸上鄰國（14 個）」區分。',
      source: '課本 p.46–47'
    },
    {
      id: 'U2T4-07', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T4', type: 'MC', difficulty: 'L1',
      prompt: '中國版圖的形狀與哪種動物最為相似？',
      options: [
        { key: 'A', text: '翹首報曉的雄雞' },
        { key: 'B', text: '憨態可掬的熊貓' },
        { key: 'C', text: '聰敏靈活的金猴' },
        { key: 'D', text: '縱橫馳騁的駿馬' }
      ],
      answer: 'A',
      errorHint: '中國版圖形狀像一隻昂首報曉的雄雞。',
      source: '課本 p.40；作業 p.109'
    },
    {
      id: 'U2T4-08', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T4', type: 'MC', difficulty: 'L1',
      prompt: '澳門在中國版圖的哪個部位？',
      options: [
        { key: 'A', text: '東北部' },
        { key: 'B', text: '東南部' },
        { key: 'C', text: '西南部' },
        { key: 'D', text: '正東部' }
      ],
      answer: 'B',
      errorHint: '澳門位於中國東南部沿海、珠江口西岸。',
      source: '作業 p.109；課本 p.41'
    },
    {
      id: 'U2T4-09', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T4', type: 'MC', difficulty: 'L2',
      prompt: '中國陸上相鄰國家最多的省級行政區是：',
      options: [
        { key: 'A', text: '雲南省' },
        { key: 'B', text: '黑龍江省' },
        { key: 'C', text: '西藏自治區' },
        { key: 'D', text: '新疆維吾爾自治區' }
      ],
      answer: 'D',
      errorHint: '新疆維吾爾自治區位於西北邊陲，與 8 個國家接壤。',
      source: '作業 p.109'
    },
    {
      id: 'U2T4-10', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T4', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【民族配對池】把少數民族與其主要聚居地／特色配對。',
      pairs: [
        { left: '蒙古族', right: '內蒙古（住蒙古包）' },
        { left: '回族', right: '寧夏（清真寺）' },
        { left: '壯族', right: '廣西（人口最多之少數民族）' },
        { left: '藏族', right: '西藏' },
        { left: '維吾爾族', right: '新疆' },
        { left: '高山族', right: '台灣省' }
      ],
      errorHint: '人口最多的少數民族是廣西的「壯族」。',
      source: '課本 p.42–43'
    },
    {
      id: 'U2T4-11', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T4', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【四至點配對】把中國領土四至點與所在省級行政區配對。',
      pairs: [
        { left: '最北端', right: '黑龍江省（漠河以北）' },
        { left: '最東端', right: '黑龍江省（黑瞎子島）' },
        { left: '最南端', right: '海南省（南沙群島）' },
        { left: '最西端', right: '新疆維吾爾自治區（帕米爾高原）' }
      ],
      errorHint: '最北端與最東端都在黑龍江省。',
      source: '課本 p.47；作業 p.109'
    },

    // ==================== U2T5 ====================
    {
      id: 'U2T5-01', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T5', type: 'FB', difficulty: 'L1',
      svg: 'china_terrain',
      prompt: '中國的地勢特點為 {{西高東低}}，自西向東呈 {{三}} 級階梯狀分佈，令主要大江大河向 {{東}} 流入大海。',
      answer: ['西高東低', '三', '東'],
      aliases: { 1: ['3'] },
      distractors: ['南高北低', '東高西低', '北高南低', '四', '西'],
      errorHint: '須寫完整四字「西高東低」，舊卷只寫「西高」會扣分。',
      source: '課本 p.52'
    },
    {
      id: 'U2T5-02', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T5', type: 'OF', difficulty: 'L1',
      prompt: '中國瀕臨的四個主要海域，由北往南依次為 {{渤海}}、{{黃海}}、{{東海}} 和 {{南海}}。',
      answer: ['渤海', '黃海', '東海', '南海'],
      errorHint: '記住由北到南口訣：渤、黃、東、南。',
      source: '課本 p.53；作業 p.110'
    },
    {
      id: 'U2T5-03', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T5', type: 'OF', difficulty: 'L2',
      prompt: '中國第一大河是 {{長江}}（全長約 {{6300}} 公里，世界第三長河）；第二大河是 {{黃河}}（全長約 {{5500}} 公里，稱為「{{母親河}}」）。',
      answer: ['長江', '6300', '黃河', '5500', '母親河'],
      aliases: { 1: ['6300公里', '約6300'], 3: ['5500公里', '約5500'] },
      errorHint: '長江約 6300 公里；黃河約 5500 公里，被稱為「母親河」。',
      source: '課本 p.53、55'
    },
    {
      id: 'U2T5-04', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T5', type: 'OF', difficulty: 'L2',
      prompt: '中國南方最大的河流是 {{珠江}}（全長 {{2210}} 公里），由西江、北江、東江匯集而成。澳門位於珠江口 {{西}} 岸，日常用水取自 {{西江}}。',
      answer: ['珠江', '2210', '西', '西江'],
      aliases: { 1: ['2210公里'], 2: ['西岸'] },
      errorHint: '重大勘誤：澳門位於珠江口「西」岸（不是南岸），日常用水取自西江。',
      source: '課本 p.54–55（已勘誤）'
    },
    {
      id: 'U2T5-05', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T5', type: 'OF', difficulty: 'L2',
      prompt: '中國最大的湖泊是 {{青海湖}}；世界上最高的山脈是 {{喜馬拉雅山脈}}。',
      answer: ['青海湖', '喜馬拉雅山脈'],
      aliases: { 1: ['喜馬拉雅山'] },
      errorHint: '易錯提醒：中國最大湖泊是「青海湖」，不是鄱陽湖。',
      source: '課本 p.53、55'
    },
    {
      id: 'U2T5-06', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T5', type: 'CL', difficulty: 'L3',
      mode: 'match',
      prompt: '【特徵配對】分辨中國五種基本地形特徵及乾旱地貌「沙漠」。',
      pairs: [
        { left: '平原', right: '海拔較低（多 500 米以下），平坦適耕' },
        { left: '高原', right: '高而頂面平坦（多 1000 米以上）' },
        { left: '山地', right: '高聳陡峭，起伏大' },
        { left: '盆地', right: '四周高而中間低' },
        { left: '丘陵', right: '低而緩（500 米以內）' },
        { left: '沙漠（乾旱地貌）', right: '雨水極少，氣候乾燥' }
      ],
      errorHint: '注意：五種基本地形不含「沙漠」，沙漠屬於乾旱地貌。',
      source: '課本 p.51、86'
    },
    {
      id: 'U2T5-07', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T5', type: 'TF', difficulty: 'L3',
      prompt: '圈錯改錯：下列句子均有錯誤，請判斷並改正。',
      statements: [
        { text: '中國的第一級階梯上有廣闊的平原，適合耕作。', isTrue: false, wrong: '平原', fix: '高原', reason: '第一級階梯以青藏高原為主，海拔最高。' },
        { text: '鄱陽湖是中國最大的湖泊。', isTrue: false, wrong: '鄱陽湖', fix: '青海湖', reason: '青海湖是中國最大的湖泊（鹹水湖）。' },
        { text: '中國四大高原包括內蒙古高原、青藏高原、黃土高原和雲貴川高原。', isTrue: false, wrong: '雲貴川高原', fix: '雲貴高原', reason: '標準名稱為「雲貴高原」。' },
        { text: '澳門位於珠江口南岸。', isTrue: false, wrong: '南岸', fix: '西岸', reason: '澳門位於珠江口西岸，香港位於東岸。' }
      ],
      errorHint: '四項皆為舊卷與作業勘誤高頻陷阱，建議逐句記熟改正詞。',
      source: '舊卷＋課本勘誤'
    },
    {
      id: 'U2T5-08', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T5', type: 'SA', difficulty: 'L2',
      prompt: '簡述為甚麼黃河被稱為中華民族的「母親河」？',
      keywords: [['華夏', '搖籃', '繁衍', '形成', '文明', '中下游']],
      modelAnswer: '黃河中下游地區是華夏族形成、繁衍之地，是中華民族的搖籃。',
      errorHint: '答出「華夏族形成／繁衍」或「中華民族的搖籃」即可。',
      source: '作業 p.110'
    },

    // ==================== U2T6 ====================
    {
      id: 'U2T6-01', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T6', type: 'OF', difficulty: 'L1',
      prompt: '中國共有 {{34}} 個省級行政區，包括 {{23}} 個省、{{5}} 個自治區、{{4}} 個直轄市和 {{2}} 個特別行政區。',
      answer: ['34', '23', '5', '4', '2'],
      errorHint: '核對總數：23 + 5 + 4 + 2 = 34。',
      source: '課本 p.59；作業 p.111'
    },
    {
      id: 'U2T6-02', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T6', type: 'OF', difficulty: 'L1',
      prompt: '中華人民共和國的首都是 {{北京}}（簡稱 {{京}}）；廣東省的省會是 {{廣州}}（簡稱 {{粵}}）；澳門特別行政區的簡稱是 {{澳}}。',
      answer: ['北京', '京', '廣州', '粵', '澳'],
      errorHint: '切記廣東省會是廣州，不是珠海。',
      source: '課本 p.59–60；作業 p.111'
    },
    {
      id: 'U2T6-03', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T6', type: 'OF', difficulty: 'L2',
      prompt: '北回歸線從東到西依次穿過我國的 {{台灣省}}、{{廣東省}}、{{廣西壯族自治區}} 和 {{雲南省}}。',
      answer: ['台灣省', '廣東省', '廣西壯族自治區', '雲南省'],
      aliases: { 0: ['台灣', '臺灣省'], 1: ['廣東'], 2: ['廣西'], 3: ['雲南'] },
      errorHint: '記住從東到西順序：台、粵、桂、雲。',
      source: '作業 p.111'
    },
    {
      id: 'U2T6-04', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T6', type: 'CL', difficulty: 'L2',
      mode: 'classify',
      prompt: '【動態分類池】把下列省級行政區歸類（每次隨機抽樣）。',
      categories: ['省', '直轄市', '自治區', '特別行政區'],
      items: [
        { text: '廣東', cat: '省' },
        { text: '陝西', cat: '省' },
        { text: '黑龍江', cat: '省' },
        { text: '四川', cat: '省' },
        { text: '福建', cat: '省' },
        { text: '浙江', cat: '省' },
        { text: '北京', cat: '直轄市' },
        { text: '上海', cat: '直轄市' },
        { text: '天津', cat: '直轄市' },
        { text: '重慶', cat: '直轄市' },
        { text: '西藏', cat: '自治區' },
        { text: '廣西', cat: '自治區' },
        { text: '內蒙古', cat: '自治區' },
        { text: '寧夏', cat: '自治區' },
        { text: '新疆', cat: '自治區' },
        { text: '澳門', cat: '特別行政區' },
        { text: '香港', cat: '特別行政區' }
      ],
      sampleSize: 10,
      errorHint: '直轄市只有 4 個：北京、上海、天津、重慶。',
      source: '舊卷大測＋課本 p.59'
    },
    {
      id: 'U2T6-05', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T6', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【省會與簡稱配對池】把省級行政區與其省會（首府）及簡稱配對。',
      pairs: [
        { left: '內蒙古自治區', right: '呼和浩特（內蒙古）' },
        { left: '浙江省', right: '杭州（浙）' },
        { left: '廣東省', right: '廣州（粵）' },
        { left: '黑龍江省', right: '哈爾濱（黑）' },
        { left: '新疆維吾爾自治區', right: '烏魯木齊（新）' },
        { left: '西藏自治區', right: '拉薩（藏）' },
        { left: '寧夏回族自治區', right: '銀川（寧）' },
        { left: '廣西壯族自治區', right: '南寧（桂）' }
      ],
      errorHint: '舊卷易錯：黑龍江簡稱是「黑」，不是「哈」。',
      source: '課本 p.59、64'
    },
    {
      id: 'U2T6-06', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T6', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【著名景點配對池】把城市／地區與代表景點或美譽配對。',
      pairs: [
        { left: '北京市', right: '天安門、萬里長城、故宮、鳥巢' },
        { left: '上海市', right: '「東方明珠」、東方明珠塔' },
        { left: '四川成都', right: '大熊貓繁育研究基地、都江堰' },
        { left: '西藏拉薩', right: '布達拉宮' },
        { left: '台灣省', right: '日月潭' },
        { left: '山東省', right: '泰山' },
        { left: '浙江省', right: '杭州西湖（三潭印月）' },
        { left: '澳門', right: '媽祖廟、大三巴、澳門國際機場' }
      ],
      errorHint: '留心成都的大熊貓基地、拉薩布達拉宮及杭州西湖。',
      source: '課本 p.60–65'
    },
    {
      id: 'U2T6-07', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T6', type: 'CL', difficulty: 'L3',
      mode: 'match',
      prompt: '【拓展配對】紙幣上的中國與澳門景點。',
      pairs: [
        { left: '1 元人民幣', right: '杭州西湖三潭印月' },
        { left: '5 元人民幣', right: '山東泰山' },
        { left: '50 元人民幣', right: '西藏布達拉宮' },
        { left: '10 元澳門幣', right: '澳門媽祖廟' },
        { left: '20 元澳門幣（大西洋銀行）', right: '澳門國際機場' }
      ],
      errorHint: '澳門國際機場是中國首個完全填海造陸建成的機場。',
      source: '課本 p.65'
    },
    {
      id: 'U2T6-08', scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T6', type: 'SA', difficulty: 'L2',
      prompt: '任選一個中國行政區域，寫出其全稱、簡稱、省會（首府）及一個著名景點。',
      keywords: [
        ['北京', '廣東', '黑龍江', '浙江', '四川', '西藏', '澳門', '上海', '新疆', '台灣']
      ],
      modelAnswer: '範例：北京市／京／北京／天安門；或廣東省／粵／廣州／廣州塔；或黑龍江省／黑／哈爾濱／冰雪大世界。',
      errorHint: '須齊備「全稱、簡稱、省會／首府、著名景點」四項。',
      source: '舊卷原題'
    },

    // ==================== U3T7 ====================
    {
      id: 'U3T7-01', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T7', type: 'OF', difficulty: 'L2',
      prompt: '科學家根據動物有無 {{內骨骼}} 把動物分為脊椎動物和無脊椎動物。蝦和蝸牛體外的硬殼屬於 {{外骨骼}}，因此牠們屬於 {{無脊椎}} 動物。',
      answer: ['內骨骼', '外骨骼', '無脊椎'],
      aliases: { 0: ['脊椎', '內骨骼（脊椎）', '脊柱'] },
      errorHint: '有內骨骼（脊椎）才是脊椎動物；外骨骼如蝦殼屬無脊椎。',
      source: '課本 p.70–71'
    },
    {
      id: 'U3T7-02', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T7', type: 'FB', difficulty: 'L1',
      prompt: '魚類用 {{鰓}} 呼吸，用 {{鰭}} 游泳；哺乳類多為 {{胎生}} 動物，雌性用 {{乳汁}} 哺育下一代；鳥類長有 {{羽毛}}、堅硬的 {{喙}} 和一對 {{翅膀}}。',
      answer: ['鰓', '鰭', '胎生', '乳汁', '羽毛', '喙', '翅膀'],
      distractors: ['肺', '毛髮', '鱗片', '濕潤', '腳'],
      errorHint: '易錯提醒：鳥類長有「羽毛」（不可填毛髮），哺乳類才是毛髮。',
      source: '課本 p.72'
    },
    {
      id: 'U3T7-03', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T7', type: 'FB', difficulty: 'L1',
      prompt: '昆蟲類身體分為頭、胸、腹，有一對 {{觸角}} 和 {{三對足}}；爬行類皮膚 {{乾燥}}、有 {{乾硬}} 的鱗片；兩棲類幼時用 {{鰓}} 呼吸，長大後用 {{肺和皮膚}} 呼吸。',
      answer: ['觸角', '三對足', '乾燥', '乾硬', '鰓', '肺和皮膚'],
      aliases: { 1: ['六隻腳', '6隻腳', '3對足'] },
      distractors: ['四對足', '濕潤', '軟毛', '鰭'],
      errorHint: '昆蟲一定是三對足（六隻腳）；兩棲類成體用肺和濕潤皮膚呼吸。',
      source: '課本 p.72'
    },
    {
      id: 'U3T7-04', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T7', type: 'CL', difficulty: 'L2',
      mode: 'classify',
      prompt: '【動物動態分類池】把下列動物歸入正確類別（每次隨機抽樣）。',
      categories: ['魚類', '哺乳類', '鳥類', '昆蟲類', '爬行類', '兩棲類'],
      items: [
        { text: '鯨鯊', cat: '魚類' },
        { text: '海馬', cat: '魚類' },
        { text: '小丑魚', cat: '魚類' },
        { text: '鯊魚', cat: '魚類' },
        { text: '蝙蝠', cat: '哺乳類' },
        { text: '大熊貓', cat: '哺乳類' },
        { text: '袋鼠', cat: '哺乳類' },
        { text: '海豚', cat: '哺乳類' },
        { text: '鴨子', cat: '鳥類' },
        { text: '企鵝', cat: '鳥類' },
        { text: '雞', cat: '鳥類' },
        { text: '孔雀', cat: '鳥類' },
        { text: '螳螂', cat: '昆蟲類' },
        { text: '蚊子', cat: '昆蟲類' },
        { text: '蝴蝶', cat: '昆蟲類' },
        { text: '蜜蜂', cat: '昆蟲類' },
        { text: '鱷魚', cat: '爬行類' },
        { text: '海龜', cat: '爬行類' },
        { text: '蜥蜴', cat: '爬行類' },
        { text: '蛇', cat: '爬行類' },
        { text: '蠑螈', cat: '兩棲類' },
        { text: '青蛙', cat: '兩棲類' }
      ],
      sampleSize: 9,
      errorHint: '常見陷阱：蝙蝠與海豚屬哺乳類；企鵝屬鳥類；海馬與鯨鯊屬魚類。',
      source: '課本 p.73；作業 p.112'
    },
    {
      id: 'U3T7-05', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T7', type: 'OF', difficulty: 'L2',
      prompt: '比較兩棲類與爬行類：(1) {{爬行類}} 有鱗片，{{兩棲類}} 皮膚裸露；(2) {{兩棲類}} 需濕潤皮膚輔助呼吸，{{爬行類}} 肺功能發達。',
      answer: ['爬行類', '兩棲類', '兩棲類', '爬行類'],
      errorHint: '爬行類有乾硬鱗片、肺發達；兩棲類皮膚裸露濕潤以輔助呼吸。',
      source: '作業 p.113'
    },
    {
      id: 'U3T7-06', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T7', type: 'TF', difficulty: 'L3',
      prompt: '圈錯改錯／判斷下列動物分類說法。',
      statements: [
        { text: '蝙蝠長有翅膀會飛，屬於鳥類。', isTrue: false, wrong: '鳥類', fix: '哺乳類', reason: '蝙蝠是胎生並以乳汁哺育幼崽的哺乳類。' },
        { text: '蜘蛛有八隻腳，因此屬於昆蟲類。', isTrue: false, wrong: '屬於', fix: '不屬於', reason: '昆蟲有六隻腳並分頭胸腹三部；蜘蛛有八隻腳。' },
        { text: '企鵝不會飛，所以不屬於鳥類。', isTrue: false, wrong: '不屬於', fix: '屬於', reason: '企鵝有羽毛、喙和翅膀，屬於鳥類。' },
        { text: '海馬形狀特別，不屬於魚類。', isTrue: false, wrong: '不屬於', fix: '屬於', reason: '海馬用鰓呼吸、用鰭游泳，屬於魚類。' }
      ],
      errorHint: '判斷類別要看呼吸、體表、腳數與繁殖方式，而非只看外型或是否會飛。',
      source: '作業 p.112–113；課本 p.73'
    },

    // ==================== U3T8 ====================
    {
      id: 'U3T8-01', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T8', type: 'FB', difficulty: 'L1',
      prompt: '許多動物在繁殖前會有求偶行為：獅子會 {{吼叫}}、蝴蝶會 {{跳舞}}、孔雀會 {{展示體色}}、麋鹿／羚羊會 {{打鬥}}。',
      answer: ['吼叫', '跳舞', '展示體色', '打鬥'],
      aliases: { 2: ['開屏', '展示羽毛'] },
      distractors: ['築巢', '冬眠', '遷徙'],
      errorHint: '築巢、冬眠、遷徙不屬於求偶行為。',
      source: '課本 p.78；舊卷'
    },
    {
      id: 'U3T8-02', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T8', type: 'OF', difficulty: 'L1',
      prompt: '繁殖過程中，動物的身體特徵會 {{遺傳}} 給後代。',
      answer: ['遺傳'],
      errorHint: '親子間身體特徵的傳遞稱為「遺傳」。',
      source: '課本 p.82；舊卷'
    },
    {
      id: 'U3T8-03', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T8', type: 'OF', difficulty: 'L3',
      prompt: '胎生動物的胎兒在母體內吸取母體的 {{營養}}，發育 {{成熟}} 後從母體產下；卵生動物的 {{胚胎}} 在母體外發育成長，經 {{孵化}} 後破卵而出。',
      answer: ['營養', '成熟', '胚胎', '孵化'],
      unitWarnings: {
        0: { match: '母乳', message: '易錯提醒：胎兒在母體內吸取的是「營養」，不是「母乳」。' },
        1: { match: '成長', message: '易錯提醒：應填發育「成熟」後產下，不是「成長」。' }
      },
      errorHint: '舊卷高頻陷阱：營養（非母乳）、成熟（非成長）、胚胎、孵化。',
      source: '舊卷二原題；課本 p.78–79、82'
    },
    {
      id: 'U3T8-04', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T8', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【繁殖活動配對】把動物行為與對應的繁殖階段配對。',
      pairs: [
        { left: '蜻蜓點水', right: '產卵' },
        { left: '蝴蝶交尾', right: '交配' },
        { left: '小鳥依偎在一起', right: '求偶' },
        { left: '小雞出殼', right: '出生' }
      ],
      errorHint: '蜻蜓點水其實是在水面「產卵」。',
      source: '課本 p.77'
    },
    {
      id: 'U3T8-05', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T8', type: 'OR', difficulty: 'L2',
      prompt: '【排序】把胎生動物的繁殖過程由先至後排列。',
      steps: ['求偶', '精子卵子結合', '懷孕', '出生'],
      errorHint: '順序：求偶 → 精子卵子結合 → 懷孕 → 出生。',
      source: '課本 p.78'
    },
    {
      id: 'U3T8-06', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T8', type: 'OR', difficulty: 'L2',
      prompt: '【排序】把卵生動物的繁殖過程由先至後排列。',
      steps: ['求偶交配', '精子卵子結合', '產卵', '卵內發育', '破卵而出'],
      errorHint: '順序：求偶交配 → 精子卵子結合 → 產卵 → 卵內發育 → 破卵而出。',
      source: '課本 p.79'
    },
    {
      id: 'U3T8-07', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T8', type: 'OR', difficulty: 'L2',
      prompt: '【變態發育排序】排列青蛙的一生（由最初階段到成年）。',
      steps: ['青蛙卵', '蝌蚪', '長出後肢', '長出前肢', '成年'],
      errorHint: '青蛙變態順序：先長出後肢，再長出前肢。蝴蝶則為：卵期 → 幼蟲期 → 蛹期 → 成蟲期。',
      source: '課本 p.81–82'
    },
    {
      id: 'U3T8-08', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T8', type: 'TF', difficulty: 'L2',
      prompt: '判斷下列關於動物繁殖的說法是否正確。',
      statements: [
        { text: '一般市場出售的雞蛋都能孵出小雞。', isTrue: false, reason: '大多並非受精卵，因此不能孵出小雞。' },
        { text: '胎生動物通常生產數量少，但存活率較大。', isTrue: true, reason: '母體內發育較安全，出生後亦會哺育照顧。' },
        { text: '所有動物都有雄性和雌性之分。', isTrue: false, reason: '部分動物屬雌雄同體，例如大西洋扁貝、藤壺。' }
      ],
      errorHint: '注意：只有受精卵才能孵化；部分動物屬雌雄同體。',
      source: '課本 p.78–79；作業 p.113–114'
    },
    {
      id: 'U3T8-09', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T8', type: 'SA', difficulty: 'L2',
      prompt: '比較胎生動物與卵生動物在繁殖過程中的一項主要分別；另說明若動物不能繁殖後代會造成甚麼影響。',
      keywords: [
        ['母體內', '母體外', '卵內', '孵化', '營養'],
        ['絕種', '滅絕', '食物鏈', '生態系統']
      ],
      modelAnswer: '分別：胎生在母體內發育並由母體供應營養；卵生在母體外（卵內）發育並需孵化。影響：動物會絕種，令食物鏈與整個生態系統受破壞。',
      errorHint: '記得同時回答「分別」及「不能繁殖的影響」。',
      source: '作業 p.114'
    },

    // ==================== U4T9 ====================
    {
      id: 'U4T9-01', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T9', type: 'OF', difficulty: 'L1',
      prompt: '地球表面大部分是海洋，約佔 {{71%}}，陸地約佔 {{29%}}。',
      answer: ['71%', '29%'],
      aliases: { 0: ['71％', '71'], 1: ['29％', '29'] },
      errorHint: '地球表面約「七分海洋、三分陸地」（71% 與 29%）。',
      source: '課本 p.85'
    },
    {
      id: 'U4T9-02', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T9', type: 'OF', difficulty: 'L2',
      prompt: '澳門的山絕對高度最高不到 {{200}} 米，因此只屬於 {{丘陵}}；澳門的地貌由低丘陵和平地組成，地勢 {{南高北低}}；澳門保存天然石景最多的地方是 {{路環}}。',
      answer: ['200', '丘陵', '南高北低', '路環'],
      aliases: { 0: ['200米', '二百'] },
      errorHint: '澳門地勢與中國大勢不同，澳門是「南高北低」，最高點在路環。',
      source: '課本 p.87–89；作業 p.115'
    },
    {
      id: 'U4T9-03', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T9', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【五種基本地形＋口訣＋世界之最配對】',
      pairs: [
        { left: '平原（低廣平，多 500 米以下）', right: '亞馬遜平原' },
        { left: '高原（高廣平，多 1000 米以上）', right: '青藏高原' },
        { left: '山地（高而陡）', right: '珠穆朗瑪峰' },
        { left: '盆地（四周高中間低）', right: '柴達木盆地（「聚寶盆」）' },
        { left: '丘陵（低而緩，500 米以下）', right: '哈薩克丘陵' }
      ],
      errorHint: '柴達木盆地礦產豐富，被稱為「聚寶盆」。',
      source: '課本 p.86'
    },
    {
      id: 'U4T9-04', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T9', type: 'SA', difficulty: 'L1',
      prompt: '有遊人在景區石景上塗鴉，這種行為正確嗎？我們應該怎樣保育澳門的石景與石文化？',
      keywords: [
        ['不正確', '不對', '破壞'],
        ['立法', '規管', '教育', '宣傳']
      ],
      modelAnswer: '不正確，會破壞環境、景觀與文物。保育方法：立法規管、加強教育宣傳。',
      errorHint: '先判斷對錯及影響，再寫出至少一項保育方法。',
      source: '作業 p.115；課本 p.90'
    },

    // ==================== U4T10 ====================
    {
      id: 'U4T10-01', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T10', type: 'FB', difficulty: 'L1',
      svg: 'earth_layers',
      prompt: '地球的內部結構由外到內分為三層，分別是 {{地殼}}、{{地幔}} 和 {{地核}}。當中 {{地殼}} 最薄，屬於 {{固態}}；地核的外核為 {{液態}}，內核為 {{固態}}。',
      answer: ['地殼', '地幔', '地核', '地殼', '固態', '液態', '固態'],
      distractors: ['地表', '岩層', '氣態', '軟流層'],
      errorHint: '可類比「溫泉蛋」記憶：外薄地殼（固態）、地幔、外核（液態）、內核（固態）。',
      source: '課本 p.92–94'
    },
    {
      id: 'U4T10-02', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T10', type: 'OF', difficulty: 'L2',
      prompt: '岩漿主要來自地幔上部的 {{軟流層}}。地殼與地幔頂部合稱為 {{岩石圈}}，全球被分割為 {{六大板塊}}，澳門位於 {{歐亞板塊}}。',
      answer: ['軟流層', '岩石圈', '六大板塊', '歐亞板塊'],
      aliases: { 2: ['6大板塊', '六塊板塊'] },
      errorHint: '澳門位於「歐亞板塊」內部，因此相對較少大地震。',
      source: '課本 p.93–94'
    },
    {
      id: 'U4T10-03', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T10', type: 'TF', difficulty: 'L2',
      prompt: '判斷下列關於板塊運動的說法。',
      statements: [
        { text: '全球火山和地震大多分佈在板塊的內部。', isTrue: false, wrong: '內部', fix: '交界處／邊界上', reason: '板塊交界處碰撞或張裂頻繁，故火山與地震較多。' },
        { text: '所有板塊都浮在軟流層上並不斷運動。', isTrue: true, reason: '軟流層呈緩慢流動狀態，帶動岩石圈板塊移動。' }
      ],
      errorHint: '火山和地震多在板塊「交界處」，不是內部。',
      source: '課本 p.94'
    },

    // ==================== U4T11 ====================
    {
      id: 'U4T11-01', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T11', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【板塊運動實例配對】',
      pairs: [
        { left: '東非大裂谷', right: '板塊張裂' },
        { left: '喜馬拉雅山', right: '板塊碰撞' },
        { left: '日本群島', right: '板塊碰撞' }
      ],
      errorHint: '裂谷由張裂形成；高大山脈與海島弧多由板塊碰撞形成。',
      source: '課本 p.97'
    },
    {
      id: 'U4T11-02', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T11', type: 'CL', difficulty: 'L2',
      mode: 'match',
      prompt: '【火山三大類型配對】',
      pairs: [
        { left: '阿空加瓜山（阿根廷）', right: '死火山' },
        { left: '富士山（日本）', right: '休眠火山' },
        { left: '維蘇威火山（意大利）', right: '活火山' }
      ],
      errorHint: '維蘇威火山曾埋葬龐貝古城，屬活火山；富士山屬休眠火山。',
      source: '課本 p.99'
    },
    {
      id: 'U4T11-03', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T11', type: 'OF', difficulty: 'L2',
      prompt: '課堂模擬火山爆發實驗中，把 {{小蘇打}}（鹼性）與 {{白醋}}（酸性）混合，會產生化學反應生成 {{二氧化碳}} 氣體。',
      answer: ['小蘇打', '白醋', '二氧化碳'],
      aliases: { 0: ['梳打粉', '小蘇打粉', '蘇打粉'], 1: ['醋'] },
      errorHint: '酸鹼反應產生大量「二氧化碳」氣泡模擬岩漿噴發。',
      source: '課本 p.100–101'
    },
    {
      id: 'U4T11-04', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T11', type: 'OF', difficulty: 'L2',
      prompt: '引發災害性海嘯最常見的原因是 {{海底地震}}；龍捲風是自 {{雷雨雲}} 伸展至地面的一團快速旋轉空氣，澳門多在 {{夏秋之交}} 西南灣海面出現。',
      answer: ['海底地震', '雷雨雲', '夏秋之交'],
      errorHint: '海嘯最常見原因是海底地震；澳門水龍捲多在夏秋之交出現。',
      source: '課本 p.98–99'
    },
    {
      id: 'U4T11-05', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T11', type: 'MC', difficulty: 'L1',
      prompt: '【地震避難判斷】遇到地震時，以下哪項做法較安全？',
      subItems: [
        {
          prompt: '(1) 室內突然震動時，應該：',
          options: [
            { key: 'A', text: '馬上關玻璃窗' },
            { key: 'B', text: '躲在堅固的桌子下' }
          ],
          answer: 'B'
        },
        {
          prompt: '(2) 震動停止需要離開樓宇時，應該：',
          options: [
            { key: 'A', text: '使用樓梯逃生' },
            { key: 'B', text: '使用升降機逃生' }
          ],
          answer: 'A'
        },
        {
          prompt: '(3) 若身在室外遇上地震，應該：',
          options: [
            { key: 'A', text: '逃入室內' },
            { key: 'B', text: '走到空曠地方' }
          ],
          answer: 'B'
        }
      ],
      errorHint: '地震保命三原則：躲堅固桌下、走樓梯不搭升降機、室外到空曠處。',
      source: '作業 p.116'
    },
    {
      id: 'U4T11-06', scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T11', type: 'SA', difficulty: 'L2',
      prompt: '簡述海嘯與地震有甚麼關係？並寫出一個地震頻生城市仍有大量市民居住的原因。',
      keywords: [
        ['海底地震', '地形', '升降', '擾動', '海水'],
        ['祖先', '感情', '經濟', '生活條件', '工作', '遷離']
      ],
      modelAnswer: '關係：海底地震令海底地形急遽升降變動、擾動海水，就有機會形成海嘯。原因：祖先年代已居住有感情，或因經濟及生活條件難以遷離。',
      errorHint: '需同時說明海嘯成因與市民留居原因。',
      source: '作業 p.116'
    }
  ];

  global.GS_META = GS_META;
  global.GS_CORE_BANK = GS_CORE_BANK;
})(typeof window !== 'undefined' ? window : globalThis);
