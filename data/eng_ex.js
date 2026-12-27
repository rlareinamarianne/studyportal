/* 小學英文科五上 EX 延伸題庫 (真題 Bonus + Reading Boosters + 跨學期語法 + MT/ET 聽力與閱讀) */
window.ENG_EX_PASSAGES = {
  icehotel: {
    title: 'The Icehotel in Sweden (MT/ET Exam)',
    meta: 'End-of-Term Reading · EX',
    text: `Every winter, artists build a magical hotel in northern Sweden entirely out of snow and ice. Even the beds and chairs are made of ice! Guests sleep in thick thermal sleeping bags on top of reindeer skins so they stay warm at night. In spring, when the weather gets warmer, the Icehotel melts back into the river. Have you ever slept in a room made of ice?`
  },
  listen_tour: {
    title: 'Listening: Preparing for the School Trip',
    meta: 'Audio Script · en-GB TTS Ready',
    text: `Attention Primary 5 students! We are going to have a school outing tomorrow morning. Please remember to arrive at the school gate by eight fifteen. You should not arrive late and you should not dress untidily. Please bring your water bottle and wear comfortable trainers. On the bus, wait patiently and do not talk loudly on your phone. Have a wonderful trip!`
  },
  listen_lost: {
    title: 'Listening: Lost and Found Office',
    meta: 'Audio Script · en-GB TTS Ready',
    text: `Good afternoon, this is the Sunny Hill Holiday Camp Lost and Found Office. We have found three items today. First, a red leather coin purse near the dining hall. Second, a pair of blue swimming goggles next to the pool. Third, a woollen cardigan with a small star badge. If any of these belong to you, please come to the main office before five o'clock.`
  },
  table_manners: {
    title: 'Table manners around the world (RAC)',
    meta: 'Reading Across the Curriculum · Book 5A',
    text: `Table manners can be very different in different countries. In Japan, it is polite to slurp your noodles loudly because it shows the chef that you enjoy the food. However, in Western countries, you should eat quietly and close your mouth when you chew. In India, many people eat rice and curry neatly with their right hand. Wherever you travel, learning local manners shows respect to your hosts.`
  }
};

window.ENG_EX = [
  /* ===== 真題 Bonus 延伸（五上 P5A） ===== */
  { id: 'ex-b1', unit: 'Ch1', ext: true, term: 1, curriculumScope: 'p5a_ext', outOfP5ACore: false, type: 'fb', tag: 'EX Bonus Spelling', level: 'L2', prompt: 'Bonus sports vocab: Gliding on ice with special boots is called ______ . (hint: i _ _ - s _ _ _ _ _ g)', answer: 'ice-skating', aliases: ['ice-skating', 'ice skating'], explain: '真題拼寫易錯提醒：ice-skating 只有一個 t（勿寫成 ice-skatting）！' },
  { id: 'ex-b2', unit: 'Ch1', ext: true, term: 1, curriculumScope: 'p5a_ext', outOfP5ACore: false, type: 'mc', tag: 'EX Bonus', level: 'L1', prompt: 'Bonus sports vocab: In which sport do two people fight using long thin swords?', options: ['fencing', 'rock climbing', 'tennis', 'ice-skating'], answer: 'fencing', explain: 'fencing（擊劍）；rock climbing（攀岩）。' },
  { id: 'ex-b3', unit: 'Ch1', ext: true, term: 1, curriculumScope: 'p5a_ext', outOfP5ACore: false, type: 'mc', tag: 'EX Bonus', level: 'L2', prompt: 'It is cold today. I am wearing _____ my coat _____ my scarf.', options: ['both / and', 'either / or', 'neither / nor', 'both / or'], answer: 'both / and', explain: 'both ... and ... 表示「兩者都」。' },
  { id: 'ex-b4', unit: 'Ch1', ext: true, term: 1, curriculumScope: 'p5a_ext', outOfP5ACore: false, type: 'mc', tag: 'EX Bonus', level: 'L2', prompt: "I don't want to go to the beach on foot _____ by bicycle.", options: ['or', 'and', 'but', 'so'], answer: 'or', explain: '否定句中連接兩個並列的選擇，使用 or（不想步行也不想踩單車）。' },
  { id: 'ex-b5', unit: 'Ch2', ext: true, term: 1, curriculumScope: 'p5a_ext', outOfP5ACore: false, type: 'mc', tag: 'EX Bonus Wh-word', level: 'L1', prompt: 'A: _____ shall we meet this Sunday?  B: Outside the church.', options: ['Where', 'When', 'Why', 'How'], answer: 'Where', explain: '回答地點（outside the church）用 Where。' },
  { id: 'ex-b6', unit: 'Ch4', ext: true, term: 1, curriculumScope: 'p5a_ext', outOfP5ACore: false, type: 'pr', tag: 'EX Wh-word Proofreading', level: 'L2', prompt: 'Proofreading: find the wrong question word and write the correct one:\n"A: [Who] trophies are these?  B: They\'re my trophies."', wrong: 'Who', answer: 'Whose', aliases: ['Whose'], explain: '問「誰的獎盃」要用 Whose（不是 Who）。' },
  { id: 'ex-b7', unit: 'Ch4', ext: true, term: 1, curriculumScope: 'p5a_ext', outOfP5ACore: false, type: 'pr', tag: 'EX Wh-word Proofreading', level: 'L2', prompt: 'Proofreading: find the wrong question word and write the correct one:\n"A: [How] are you late for football practice?  B: Because I got up late."', wrong: 'How', answer: 'Why', aliases: ['Why'], explain: '回答有 Because，問句應使用 Why。' },
  { id: 'ex-b8', unit: 'Ch4', ext: true, term: 1, curriculumScope: 'p5a_ext', outOfP5ACore: false, type: 'mc', tag: 'EX Food Vocab', level: 'L1', prompt: 'Which food is small parcels of dough filled with meat or vegetables, often eaten with chopsticks?', options: ['dumplings', 'macaroni', 'prawns', 'pizza'], answer: 'dumplings', explain: 'dumplings（餃子）；macaroni（通心粉）；prawns（大蝦）。' },

  /* ===== Grammar Assessment Bank 5 (五下 P5B 延伸語法 — 非五上核心範圍) ===== */
  { id: 'ex-g1', unit: 'Ch5', ext: true, term: 2, curriculumScope: 'p5b_ext', outOfP5ACore: true, type: 'mc', tag: 'P5B · since/for', level: 'L3', prompt: 'We have lived in Macau _____ five years.', options: ['for', 'since', 'in', 'ago'], answer: 'for', explain: '【五下 P5B 延伸】for 後接「一段時間」（five years）；since 後接「時間點」（2021）。' },
  { id: 'ex-g2', unit: 'Ch5', ext: true, term: 2, curriculumScope: 'p5b_ext', outOfP5ACore: true, type: 'mc', tag: 'P5B · since/for', level: 'L3', prompt: 'Mr Chan has taught English at this school _____ 2018.', options: ['since', 'for', 'from', 'by'], answer: 'since', explain: '【五下 P5B 延伸】2018 是明確的時間點，用 since。' },
  { id: 'ex-g3', unit: 'Ch5', ext: true, term: 2, curriculumScope: 'p5b_ext', outOfP5ACore: true, type: 'mc', tag: 'P5B · Gerunds', level: 'L3', prompt: 'Scissors are used for _____ paper.', options: ['cutting', 'cut', 'to cut', 'cuts'], answer: 'cutting', explain: '【五下 P5B 延伸】be used for + V-ing；而 use ... to + 原形動詞（We use scissors to cut paper.）。' },
  { id: 'ex-g4', unit: 'Ch6', ext: true, term: 2, curriculumScope: 'p5b_ext', outOfP5ACore: true, type: 'mc', tag: 'P5B · Past Continuous', level: 'L3', prompt: 'I _____ dinner when the phone rang.', options: ['was having', 'am having', 'had', 'have had'], answer: 'was having', explain: '【五下 P5B 延伸】when + 過去簡單動作（rang），另一持續背景動作用過去進行式 was having。' },
  { id: 'ex-g5', unit: 'Ch6', ext: true, term: 2, curriculumScope: 'p5b_ext', outOfP5ACore: true, type: 'mc', tag: 'P5B · Past Continuous', level: 'L3', prompt: 'While Mum was cooking, Dad _____ the newspapers.', options: ['was reading', 'reads', 'readed', 'has read'], answer: 'was reading', explain: '【五下 P5B 延伸】while 連接兩個同時進行的過去動作，兩邊皆用過去進行式。' },
  { id: 'ex-g6', unit: 'Ch6', ext: true, term: 2, curriculumScope: 'p5b_ext', outOfP5ACore: true, type: 'mc', tag: 'P5B · Wh-word', level: 'L3', prompt: '_____ is it from Taipa to Barra by LRT? — It takes about fifteen minutes.', options: ['How long', 'How far', 'How many times', 'How often'], answer: 'How long', explain: '【五下 P5B 延伸】回答花費的時間長度（fifteen minutes）用 How long；距離（kilometres）才用 How far。' },

  /* ===== RAC 跨科閱讀 & MT/ET 閱讀與聽力（五上 P5A） ===== */
  { id: 'ex-r1', unit: 'Ch1', ext: true, term: 1, curriculumScope: 'p5a_ext', outOfP5ACore: false, type: 'rd', passage: 'table_manners', tag: 'EX Cross-Curricular Reading', level: 'L2', prompt: 'Why is it polite to slurp noodles loudly in Japan?', options: ['It shows you enjoy the food.', 'It makes the noodles cool faster.', 'It means the food is bad.', 'It tells others to be quiet.'], answer: 'It shows you enjoy the food.', explain: '原文：it shows the chef that you enjoy the food。' },
  { id: 'ex-r2', unit: 'Ch6', ext: true, term: 1, curriculumScope: 'p5a_ext', outOfP5ACore: false, type: 'rd', passage: 'icehotel', tag: 'EX Reading', level: 'L2', prompt: 'What happens to the Icehotel in spring?', options: ['It melts back into the river.', 'Workers move it indoors.', 'It becomes a ski resort.', 'It stays open all summer.'], answer: 'It melts back into the river.', explain: '原文：In spring, when the weather gets warmer, the Icehotel melts back into the river.' },
  { id: 'ex-ls1', unit: 'Ch1', ext: true, term: 1, curriculumScope: 'p5a_ext', outOfP5ACore: false, type: 'ls', passage: 'listen_tour', tag: 'EX Listening', level: 'L2', prompt: '[Press Play above to listen] What time must students arrive at the school gate tomorrow morning?', options: ['8:05', '8:15', '8:30', '8:50'], answer: '8:15', explain: '聽力稿：Please remember to arrive at the school gate by eight fifteen.' },
  { id: 'ex-ls2', unit: 'Ch4', ext: true, term: 1, curriculumScope: 'p5a_ext', outOfP5ACore: false, type: 'ls', passage: 'listen_lost', tag: 'EX Listening', level: 'L2', prompt: '[Press Play above to listen] Where were the blue swimming goggles found?', options: ['near the dining hall', 'next to the pool', 'at the main office', 'by the lift'], answer: 'next to the pool', explain: '聽力稿：a pair of blue swimming goggles next to the pool.' }
];
