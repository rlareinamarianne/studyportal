/* 小學中文科五上 動態題型生成器（全部 11 個模組，對應 data/chi_gen.js）
 * 1. GEN-INTJ       歎詞情感辨析
 * 2. GEN-CONJ       承接與條件複句
 * 3. GEN-RHET       修辭手法辨識（含對比 vs 襯托）
 * 4. GEN-IDIOM      成語褒貶與歇後語配對
 * 5. GEN-EXPL       說明方法判斷
 * 6. GEN-ANCIENT    古詩文譯解（增添法／注釋法）
 * 7. GEN-SYN        近義詞辨析選填
 * 8. GEN-PUNCT      標點與專名號矯正
 * 9. GEN-IDIOM-NUM  數詞成語「成語之最」
 * 10. GEN-HIST      歷史事件與人物配對
 * 11. GEN-PROV      諺語上下句配對
 */
(function () {
  const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const NAMES = ['志明', '小華', '詠怡', '家樂', '雅雯', '軒仔'];

  const INTJ_POOL = [
    { q: (n) => `${n}看見桌上放着一本從沒見過的筆記本，好奇地問：「＿＿？這是誰留在這裏的？」`, ans: '咦', opts: ['咦', '哼', '哈哈', '唉'], exp: '「咦」用來表示疑問、驚奇。' },
    { q: (n) => `${n}考試忘了帶直尺，無奈地說：「＿＿！真希望下次不要再粗心了。」`, ans: '唉', opts: ['唉', '哇', '咦', '嗯'], exp: '「唉」表示嘆息、無奈、懊悔。' },
    { q: (n) => `${n}聽完老師解釋後恍然大悟：「＿＿，原來這道題應該這樣算！」`, ans: '哦', opts: ['哦', '哼', '唉', '呸'], exp: '「哦」配合領悟語氣表示明白。' },
    { q: (n) => `被誤會的${n}有點不滿地說：「＿＿！我明明沒有說過那句話！」`, ans: '哼', opts: ['哼', '哈哈', '哇', '嗯'], exp: '「哼」用來表示不滿、輕蔑或生氣。' },
    { q: (n) => `${n}看著壯麗的日出，忍不住讚歎：「＿＿！眼前的景色真是太美了！」`, ans: '哇', opts: ['哇', '唉', '哼', '咦'], exp: '「哇」表示驚訝、讚歎。' },
    { q: (n) => `老師問是否聽明白了，${n}低頭小聲答：「＿＿，我好像還不太懂。」`, ans: '嗯', opts: ['嗯', '哈哈', '哼', '哇'], exp: '「嗯」表示應答或帶點猶豫的回應。' }
  ];

  const CONJ_POOL = [
    { s: '＿＿你肯按部就班地溫習，＿＿能慢慢進步。（非唯一條件）', ans: '只要……就……', opts: ['只要……就……', '只有……才……', '雖然……但是……', '因為……所以……'], exp: '充分條件（非唯一途徑）用「只要……就……」。' },
    { s: '＿＿不斷改進方法，＿＿能解決這個難題。（唯一必要條件）', ans: '只有……才……', opts: ['只有……才……', '只要……就……', '不但……而且……', '與其……不如……'], exp: '唯一必要條件必須用「只有……才……」。' },
    { s: '放學回家後，我＿＿放下書包，＿＿去洗手，＿＿開始做功課。', ans: '先……再……然後……', opts: ['先……再……然後……', '雖然……但是……', '不是……就是……', '即使……也……'], exp: '表示連續動作先後順序屬於承接複句。' },
    { s: '＿＿外面刮起大風，＿＿比賽仍按原定時間舉行。', ans: '雖然……但是……', opts: ['雖然……但是……', '因為……所以……', '只要……就……', '先……再……'], exp: '前後意思轉折，屬於轉折複句。' }
  ];

  const RHET_POOL = [
    { s: '太陽公公笑瞇瞇地把溫暖的陽光灑向大地。', ans: '擬人', exp: '把太陽當作「笑瞇瞇的公公」，賦予人的動作與神態。' },
    { s: '書本是人類進步的階梯。', ans: '暗喻', exp: '使用喻詞「是」直接將書本比作階梯。' },
    { s: '寬闊的湖面像一面大鏡子，映照出對岸的山色。', ans: '明喻', exp: '使用喻詞「像」，屬明喻。' },
    { s: '虛心使人進步，驕傲使人落後。', ans: '對比', exp: '正反兩方面並列對照，屬對比。' },
    { s: '滿桌都是名菜，卻只有媽媽熬的那碗湯最叫人回味。', ans: '襯托', exp: '以次要事物烘托主要事物，屬襯托。' },
    { s: '難道我們不應該愛護身邊的環境嗎？', ans: '反問', exp: '以問句表達強烈肯定語氣，只問不答。' },
    { s: '成功需要甚麼？需要堅持不懈的努力。', ans: '設問', exp: '自問自答，引起讀者注意與思考。' },
    { s: '今天的陽光熱得彷彿能把柏油路融化了。', ans: '誇張', exp: '故意擴大描寫事物特徵以加深印象。' },
    { s: '愛心是冬日裏的暖陽，是黑夜裏的明燈，是沙漠裏的甘泉。', ans: '排比', exp: '三個結構相同的短句並列，增強語勢。' }
  ];

  const IDIOM_SENTIMENT = [
    { w: '遠見卓識', s: '褒義（↑）', exp: '指眼光遠大、見識卓越。' },
    { w: '勝人一籌', s: '褒義（↑）', exp: '比別人高出一籌，含讚美意味。' },
    { w: '嫉惡如仇', s: '褒義（↑）', exp: '憎恨壞人壞事像仇人一樣。' },
    { w: '垂頭喪氣', s: '貶義（↓）', exp: '形容失望頹喪的消極神態。' },
    { w: '江郎才盡', s: '貶義（↓）', exp: '指才思枯竭，寫不出好文章。' },
    { w: '魚目混珠', s: '貶義（↓）', exp: '用假的冒充真的，含貶抑意味。' },
    { w: '不約而同', s: '中性（→）', exp: '沒有事先約定而行動一致，無褒貶傾向。' },
    { w: '筋疲力盡', s: '中性（→）', exp: '純粹描述體力極度疲倦的狀態。' }
  ];

  const XIEHOUYU = [
    ['鐵公雞', '一毛不拔'],
    ['熱鍋上的螞蟻', '走投無路'],
    ['穿着雨衣打傘', '多此一舉'],
    ['螃蟹過街', '橫行霸道'],
    ['魯班門前弄斧', '不自量力'],
    ['包公斷案', '鐵面無私'],
    ['和尚打傘', '無法無天'],
    ['狐狸吵架', '一派胡言'],
    ['貓哭老鼠', '假慈悲'],
    ['老鼠過街', '人人喊打'],
    ['狗咬呂洞賓', '不識好人心'],
    ['斷了線的風箏', '無牽無掛']
  ];

  const EXPL_POOL = [
    { s: '中國菜分佈廣泛，例如廣東菜清淡鮮美，四川菜麻辣濃郁。', ans: '舉例說明', exp: '關鍵標誌詞：「例如」。' },
    { s: '所謂「春卷」，就是指用薄麵皮捲上餡料炸至香脆的傳統點心。', ans: '定義說明', exp: '關鍵標誌詞：「所謂……就是指……」。' },
    { s: '把天上的雲比喻作大自然的文字，讀懂它便能預知天氣變化。', ans: '比喻說明', exp: '藉熟悉事物（文字）解釋抽象概念（雲的徵兆）。' },
    { s: '寶船長約一百多米，闊約六十米，能容納數百名船員。', ans: '列數字', exp: '運用具體數字說明大小規模，使內容準確可信。' },
    { s: '大自然的文字可以分為「天上的」和「地上的」兩大類。', ans: '分類說明', exp: '按標準將對象劃分為不同類別逐一介紹。' }
  ];

  const ANCIENT_POOL = [
    { q: '《觀書有感》：「為有源頭活水來」中的「為」字是什麼意思？', ans: '因為', opts: ['因為', '為了', '作為', '行為'], exp: '此處「為」解作「因為」，點明方塘清澈的原因。' },
    { q: '《論語》：「學而不思則罔」中的「罔」字運用注釋法應譯作：', ans: '迷惘', opts: ['迷惘', '忘記', '網子', '危險'], exp: '罔：迷惘、感到困惑。' },
    { q: '《論語》：「人不知而不慍」中的「慍」字應譯作：', ans: '生氣、埋怨', opts: ['生氣、埋怨', '溫和', '快樂', '疑惑'], exp: '慍：生氣、怨恨。' },
    { q: '把古詩單字「少」改為「少年」、「悲」改為「悲傷」，這種方法稱為：', ans: '增添法', opts: ['增添法', '注釋法', '誇張法', '引用法'], exp: '單音節補字成雙音節即為「增添法」。' }
  ];

  const SYN_POOL = [
    { s: '我們要＿＿在圖書館找到這本歷史書。（搭配具體事物）', ans: '尋找', opts: ['尋找', '尋求', '仰望', '永恆'], exp: '「尋找」配具體物件；「尋求」配抽象幫助或解答。' },
    { s: '我們遇到困難時，應該主動向老師＿＿協助。', ans: '尋求', opts: ['尋求', '尋找', '永遠', '雪白'], exp: '「尋求協助／支援」為固定搭配。' },
    { s: '我＿＿不會忘記爺爺教我的道理。（修飾動詞）', ans: '永遠', opts: ['永遠', '永恆', '天氣', '氣候'], exp: '「永遠」常作副詞修飾動詞；「永恆」多作形容詞。' },
    { s: '今天香港的＿＿晴朗，適合戶外活動。（指短時間陰晴變化）', ans: '天氣', opts: ['天氣', '氣候', '籠罩', '不斷'], exp: '「天氣」指短期變化；「氣候」指某地長期的天氣規律。' }
  ];

  const IDIOM_NUM = [
    ['最大的網', '一', '一網打盡'],
    ['最難得的機會', '千', '千載難逢'],
    ['最堅強的人', '百', '百折不撓'],
    ['最穩妥的辦法', '萬', '萬無一失'],
    ['最狼狽的跌倒', '四', '四腳朝天'],
    ['最快的閱讀速度', '十', '一目十行'],
    ['最佩服的姿勢', '五', '五體投地']
  ];

  const HIST_PAIRS = [
    ['虎門銷煙', '林則徐'],
    ['小時候砸缸救同伴', '司馬光'],
    ['杯酒釋兵權', '趙匡胤'],
    ['曾率領船隊出洋七次', '鄭和'],
    ['烽火戲諸侯', '周幽王'],
    ['被唐太宗讚揚像一面鏡子', '魏徵']
  ];

  const PROV_PAIRS = [
    ['冰凍三尺', '非一日之寒'],
    ['人不可貌相', '海水不可斗量'],
    ['工欲善其事', '必先利其器'],
    ['不聽老人言', '吃虧在眼前'],
    ['路遙知馬力', '日久見人心'],
    ['學如逆水行舟', '不進則退'],
    ['己所不欲', '勿施於人']
  ];

  const PUNCT_POOL = [
    { q: '下列哪一句的引號嵌套使用正確？', ans: '老師說：「請讀《論語》裏『三人行，必有我師焉』這一句。」', opts: ['老師說：「請讀《論語》裏『三人行，必有我師焉』這一句。」', '老師說：「請讀《論語》裏「三人行，必有我師焉」這一句。」', '老師說：『請讀「論語」裏《三人行》這一句。』', '老師說：「請讀《論語》裏這一句」。'], exp: '繁體中文外層引號用「」，內層引號用『』，句號置於完整引句引號內。' },
    { q: '歇後語「鐵公雞＿＿＿＿一毛不拔」中間應填入哪個標點符號？', ans: '——（破折號）', opts: ['——（破折號）', '《》（書名號）', '、（頓號）', '？（問號）'], exp: '歇後語前後兩部分之間使用破折號「——」分隔。' }
  ];

  window.CHI_GEN_META = [
    { id: 'GEN-INTJ', name: '歎詞情感辨析', unit: 'U1' },
    { id: 'GEN-CONJ', name: '承接與條件複句', unit: 'U2' },
    { id: 'GEN-RHET', name: '修辭辨識（含對比/襯托）', unit: 'U5' },
    { id: 'GEN-IDIOM', name: '成語褒貶與歇後語', unit: 'U4' },
    { id: 'GEN-EXPL', name: '說明方法判斷', unit: 'U6' },
    { id: 'GEN-ANCIENT', name: '古詩文譯解（增添/注釋）', unit: 'U3' },
    { id: 'GEN-SYN', name: '近義詞辨析選填', unit: 'U6' },
    { id: 'GEN-PUNCT', name: '標點與專名號矯正', unit: 'U1' },
    { id: 'GEN-IDIOM-NUM', name: '數詞成語「成語之最」', unit: 'U4' },
    { id: 'GEN-HIST', name: '歷史事件與人物配對', unit: 'U2' },
    { id: 'GEN-PROV', name: '諺語上下句配對', unit: 'U3' }
  ];

  window.generateChiQuestion = function (unitFilter) {
    const allowed = (unitFilter && unitFilter.length) ? unitFilter : ['U1', 'U2', 'U3', 'U4', 'U5', 'U6'];
    const uid = () => 'gen-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
    const pool = [];

    if (allowed.includes('U1')) {
      pool.push(() => {
        const it = rand(INTJ_POOL);
        return { id: uid(), unit: 'U1', type: 'mc', level: 'L2', tag: '動態・歎詞辨析', isGen: true, prompt: it.q(rand(NAMES)), options: shuffle(it.opts), answer: it.ans, explain: it.exp };
      });
      pool.push(() => {
        const it = rand(PUNCT_POOL);
        return { id: uid(), unit: 'U1', type: 'mc', level: 'L2', tag: '動態・標點符號', isGen: true, prompt: it.q, options: shuffle(it.opts), answer: it.ans, explain: it.exp };
      });
    }
    if (allowed.includes('U2')) {
      pool.push(() => {
        const it = rand(CONJ_POOL);
        return { id: uid(), unit: 'U2', type: 'mc', level: 'L2', tag: '動態・複句關聯詞', isGen: true, prompt: it.s, options: shuffle(it.opts), answer: it.ans, explain: it.exp };
      });
      pool.push(() => {
        const [ev, person] = rand(HIST_PAIRS);
        const others = shuffle(HIST_PAIRS.filter(p => p[1] !== person)).slice(0, 3).map(p => `__${p[1]}__`);
        return { id: uid(), unit: 'U2', type: 'mc', level: 'L2', tag: '動態・歷史人物配對', isGen: true, prompt: `歷史事件或描述「${ev}」與哪一位歷史人物有關？`, options: shuffle([`__${person}__`, ...others]), answer: `__${person}__`, explain: `正確配對：${ev} → __${person}__。` };
      });
    }
    if (allowed.includes('U3')) {
      pool.push(() => {
        const it = rand(ANCIENT_POOL);
        return { id: uid(), unit: 'U3', type: 'mc', level: 'L2', tag: '動態・古詩文譯解', isGen: true, prompt: it.q, options: shuffle(it.opts), answer: it.ans, explain: it.exp };
      });
      pool.push(() => {
        const [top, bot] = rand(PROV_PAIRS);
        const others = shuffle(PROV_PAIRS.filter(p => p[1] !== bot)).slice(0, 3).map(p => p[1]);
        return { id: uid(), unit: 'U3', type: 'mc', level: 'L2', tag: '動態・諺語配對', isGen: true, prompt: `請配對諺語的下句：「${top}，＿＿＿＿。」`, options: shuffle([bot, ...others]), answer: bot, explain: `完整諺語：「${top}，${bot}。」（易混提醒：人不可貌相—海水不可斗量；路遙知馬力—日久見人心）` };
      });
    }
    if (allowed.includes('U4')) {
      pool.push(() => {
        const it = rand(IDIOM_SENTIMENT);
        return { id: uid(), unit: 'U4', type: 'mc', level: 'L2', tag: '動態・成語褒貶', isGen: true, prompt: `判斷成語「${it.w}」的感情色彩屬於哪一類？`, options: ['褒義（↑）', '貶義（↓）', '中性（→）'], answer: it.s, explain: `${it.w}：${it.exp}` };
      });
      pool.push(() => {
        const [clue, num, full] = rand(IDIOM_NUM);
        const nums = shuffle(['一', '三', '四', '五', '百', '千', '萬', '十'].filter(x => x !== num)).slice(0, 3);
        return { id: uid(), unit: 'U4', type: 'mc', level: 'L1', tag: '動態・成語之最', isGen: true, prompt: `「成語之最」—— ${clue}：填入適當數詞「${full.replace(num, '＿')}」`, options: shuffle([num, ...nums]), answer: num, explain: `完整成語為「${full}」。` };
      });
      pool.push(() => {
        const [head, tail] = rand(XIEHOUYU);
        const others = shuffle(XIEHOUYU.filter(x => x[1] !== tail)).slice(0, 3).map(x => x[1]);
        return { id: uid(), unit: 'U4', type: 'mc', level: 'L2', tag: '動態・歇後語', isGen: true, prompt: `補全歇後語：「${head}——＿＿＿＿」`, options: shuffle([tail, ...others]), answer: tail, explain: `歇後語「${head}——${tail}」。` };
      });
    }
    if (allowed.includes('U5')) {
      pool.push(() => {
        const it = rand(RHET_POOL);
        const allTypes = ['明喻', '暗喻', '擬人', '誇張', '對比', '襯托', '設問', '反問', '排比'];
        const others = shuffle(allTypes.filter(t => t !== it.ans)).slice(0, 3);
        return { id: uid(), unit: 'U5', type: 'mc', level: 'L2', tag: '動態・修辭辨識', isGen: true, prompt: `以下句子主要運用了哪種修辭手法？\n「${it.s}」`, options: shuffle([it.ans, ...others]), answer: it.ans, explain: it.exp };
      });
    }
    if (allowed.includes('U6')) {
      pool.push(() => {
        const it = rand(EXPL_POOL);
        const allMethods = ['舉例說明', '定義說明', '比喻說明', '列數字', '分類說明', '引用說明'];
        const others = shuffle(allMethods.filter(t => t !== it.ans)).slice(0, 3);
        return { id: uid(), unit: 'U6', type: 'mc', level: 'L2', tag: '動態・說明方法', isGen: true, prompt: `以下句子主要運用了哪種說明方法？\n「${it.s}」`, options: shuffle([it.ans, ...others]), answer: it.ans, explain: it.exp };
      });
      pool.push(() => {
        const it = rand(SYN_POOL);
        return { id: uid(), unit: 'U6', type: 'mc', level: 'L2', tag: '動態・近義詞辨析', isGen: true, prompt: it.s, options: shuffle(it.opts), answer: it.ans, explain: it.exp };
      });
    }

    if (!pool.length) return null;
    return rand(pool)();
  };
})();
