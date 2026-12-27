/* 常識科互動溫習平台 — 精選整合互動題庫 (data/gs_legacy.js)
 * 包含：SVG 填圖 (DG)、看圖判斷 (IJ)、看圖排序 (IO)、是非改錯 (TF_FIX)、易錯提醒填充 (OF) 及 U3/U4 補厚題目，共 60 題。
 */
(function (global) {
  'use strict';

  const GS_LEGACY_BANK = [
  {
    "id": "LEG-U1_03",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U1",
    "topic": "T1",
    "difficulty": "L2",
    "prompt": "女生的卵巢約一個月會排出一顆卵子，同時子宮內膜會{{增厚}}，準備迎接受精卵。 男生睪丸製造精子達飽和時，常在睡覺時排出體外，稱為{{夢遺}}。",
    "errorHint": "排卵期子宮內膜會「增厚」（常誤寫成「變大」而失分）；男性睡夢中排精屬正常生理現象，稱為「夢遺」。",
    "source": "課題 1",
    "type": "OF",
    "answer": [
      "增厚",
      "夢遺"
    ],
    "aliases": {},
    "unitWarnings": {
      "0": {
        "message": "不要寫「變大」，課本標準字眼是「增厚」！"
      }
    }
  },
  {
    "id": "LEG-U1_04",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U1",
    "topic": "T2",
    "difficulty": "L2",
    "prompt": "{{遺傳}}是先天不可控因素，飲食、運動及休息則是後天因素。 每個人的外貌、身型都是獨一無二的，我們要懂得{{欣賞}}自己，不必與他人比較。",
    "errorHint": "影響青春期發育的先天因素是「遺傳」；建立正面自我形象要懂得「欣賞」獨一無二的自己。",
    "source": "課題 2",
    "type": "OF",
    "answer": [
      "遺傳",
      "欣賞"
    ],
    "aliases": {},
    "unitWarnings": {
      "1": {
        "message": "注意字形，是「欣賞」而非「思想」！"
      }
    }
  },
  {
    "id": "LEG-U1_07",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U1",
    "topic": "T1",
    "difficulty": "L3",
    "prompt": "【填圖題】觀察男性生殖系統圖，為字母 A–E 選擇正確器官名稱：",
    "errorHint": "A 為製造精子的「睪丸」，B 指向整體器官為「陰莖」（非包皮），C 為內部管道「尿道」，D 為「輸精管」，E 為保護並調節溫度的「陰囊」。",
    "source": "課題 1",
    "svgKey": "male_system",
    "subhint": "提示：注意區分整個主體「陰莖」與前端皮膚「包皮」！",
    "type": "DG",
    "options": [
      "睪丸",
      "陰莖",
      "尿道",
      "輸精管",
      "陰囊",
      "包皮"
    ],
    "labels": [
      {
        "key": "A",
        "answer": "睪丸"
      },
      {
        "key": "B",
        "answer": "陰莖"
      },
      {
        "key": "C",
        "answer": "尿道"
      },
      {
        "key": "D",
        "answer": "輸精管"
      },
      {
        "key": "E",
        "answer": "陰囊"
      }
    ]
  },
  {
    "id": "LEG-U1_08",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U1",
    "topic": "T1",
    "difficulty": "L3",
    "prompt": "【填圖題】觀察女性生殖系統圖，為字母 A–D 選擇正確器官名稱：",
    "errorHint": "A 為受精處「輸卵管」，B 指向梨形器官整體為「子宮」，C 為排卵處「卵巢」，D 為下方通道「陰道」。",
    "source": "課題 1",
    "svgKey": "female_system",
    "subhint": "提示：注意區分整個器官「子宮」與內壁「子宮內膜」！",
    "type": "DG",
    "options": [
      "輸卵管",
      "子宮",
      "卵巢",
      "陰道",
      "子宮內膜"
    ],
    "labels": [
      {
        "key": "A",
        "answer": "輸卵管"
      },
      {
        "key": "B",
        "answer": "子宮"
      },
      {
        "key": "C",
        "answer": "卵巢"
      },
      {
        "key": "D",
        "answer": "陰道"
      }
    ]
  },
  {
    "id": "LEG-U1_10",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U1",
    "topic": "T1",
    "difficulty": "L2",
    "prompt": "【是非改錯題】判斷句子是否正確；若錯誤，請選出錯處並改正：",
    "errorHint": "錯誤！青春期「女性」的臀部會變得渾圓，男生則是肩膀變寬、肌肉結實。",
    "source": "課題 1",
    "type": "TF_FIX",
    "statement": "青春期男性的臀部會變得渾圓。",
    "isTrue": false,
    "wrongWord": "男性",
    "correctFix": "女性",
    "corrections": [
      "女性",
      "兒童",
      "嬰兒"
    ]
  },
  {
    "id": "LEG-U1_11",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U1",
    "topic": "T3",
    "difficulty": "L2",
    "prompt": "【是非改錯題】判斷句子是否正確；若錯誤，請選出錯處並改正：",
    "errorHint": "正確（✓）！不隨意與陌生人搭訕、不單獨見網友、不隨陌生人回家，都是保護自己的基本做法。",
    "source": "課題 3",
    "type": "TF_FIX",
    "statement": "為了保護自己，我們不應該和陌生人搭訕。",
    "isTrue": true,
    "wrongWord": "",
    "correctFix": "",
    "corrections": []
  },
  {
    "id": "LEG-U1_21",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U1",
    "topic": "T2",
    "difficulty": "L2",
    "prompt": "【是非改錯題】判斷句子是否正確；若錯誤請改正：",
    "errorHint": "錯誤！手上帶有細菌，擠壓暗瘡容易造成發炎感染甚至留下疤痕。",
    "source": "課題 2（精選擴充）",
    "type": "TF_FIX",
    "statement": "臉上長了暗瘡時，應用手把暗瘡擠破，這樣傷口才會更快癒合。",
    "isTrue": false,
    "wrongWord": "用手把暗瘡擠破，這樣傷口才會更快癒合",
    "correctFix": "切勿用手擠壓，以免細菌感染令傷口惡化",
    "corrections": [
      "切勿用手擠壓，以免細菌感染令傷口惡化",
      "用熱水不斷燙洗暗瘡",
      "多吃辛辣油炸食物"
    ]
  },
  {
    "id": "LEG-U1_22",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U1",
    "topic": "T2",
    "difficulty": "L2",
    "prompt": "【看圖判斷題】以下哪些屬於青春期健康生活與自我保護的正確做法？（每圖選 ✓ 或 ✗）",
    "errorHint": "每週規律運動與均衡飲食有助青春期健康發育（✓）；深夜單獨見網友極度危險、用手擠暗瘡易感染留疤（✗）。",
    "source": "課題 2–3（看圖判斷）",
    "type": "IJ",
    "cards": [
      {
        "caption": "每週規律運動跑步",
        "ok": true,
        "svg": "<svg viewBox=\"0 0 180 105\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"105\" rx=\"10\" fill=\"#EEF8F4\"/><circle cx=\"88\" cy=\"24\" r=\"11\" fill=\"#F9DFC7\" stroke=\"#2A3535\" stroke-width=\"2\"/><path d=\"M88,35 L82,62 L62,84 M82,62 L106,80 M86,44 L66,54 M86,44 L108,38\" stroke=\"#2B8A84\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\"/><line x1=\"20\" y1=\"90\" x2=\"160\" y2=\"90\" stroke=\"#8FB886\" stroke-width=\"3\"/></svg>"
      },
      {
        "caption": "深夜單獨約見陌生網友",
        "ok": false,
        "svg": "<svg viewBox=\"0 0 180 105\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"105\" rx=\"10\" fill=\"#2F3B4C\"/><circle cx=\"148\" cy=\"22\" r=\"10\" fill=\"#F4D03F\"/><circle cx=\"58\" cy=\"48\" r=\"10\" fill=\"#F9DFC7\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M46,88 C46,66 70,66 70,88\" fill=\"#5DADE2\"/><circle cx=\"118\" cy=\"44\" r=\"12\" fill=\"#1C2833\" stroke=\"#C84B4B\" stroke-width=\"2\"/><text x=\"118\" y=\"49\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"13\" font-weight=\"900\">?</text><path d=\"M100,88 C100,62 136,62 136,88\" fill=\"#1C2833\"/></svg>"
      },
      {
        "caption": "均衡飲食、多吃蔬果",
        "ok": true,
        "svg": "<svg viewBox=\"0 0 180 105\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"105\" rx=\"10\" fill=\"#FFF9EC\"/><ellipse cx=\"90\" cy=\"64\" rx=\"54\" ry=\"26\" fill=\"#fff\" stroke=\"#2A3535\" stroke-width=\"2.2\"/><circle cx=\"70\" cy=\"60\" r=\"12\" fill=\"#E74C3C\"/><circle cx=\"96\" cy=\"54\" r=\"13\" fill=\"#52BE80\"/><ellipse cx=\"114\" cy=\"68\" rx=\"14\" ry=\"8\" fill=\"#F4B942\"/></svg>"
      },
      {
        "caption": "用手大力擠壓暗瘡",
        "ok": false,
        "svg": "<svg viewBox=\"0 0 180 105\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"105\" rx=\"10\" fill=\"#FCECEB\"/><circle cx=\"90\" cy=\"54\" r=\"30\" fill=\"#F9DFC7\" stroke=\"#2A3535\" stroke-width=\"2.2\"/><circle cx=\"80\" cy=\"48\" r=\"3\" fill=\"#2A3535\"/><circle cx=\"100\" cy=\"48\" r=\"3\" fill=\"#2A3535\"/><circle cx=\"106\" cy=\"62\" r=\"5\" fill=\"#C84B4B\"/><path d=\"M132,74 L112,64\" stroke=\"#C84B4B\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"138\" y=\"60\" font-size=\"14\" font-weight=\"900\" fill=\"#C84B4B\">擠!</text></svg>"
      }
    ]
  },
  {
    "id": "LEG-U1_23",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U1",
    "topic": "T1",
    "difficulty": "L3",
    "prompt": "【看圖排序題】按先後順序點擊以下 4 幅圖（1 → 4），排出「人類受孕與胎兒發育」的正確過程：",
    "errorHint": "受孕與發育順序：1. 精子游至輸卵管包圍卵子 → 2. 一條精子進入形成受精卵 → 3. 受精卵在子宮內膜著床 → 4. 胎兒經臍帶吸收母體營養發育約 40 周。",
    "source": "課題 1（看圖排序）",
    "type": "IO",
    "cards": [
      {
        "order": 1,
        "caption": "精子游至輸卵管包圍卵子",
        "svg": "<svg viewBox=\"0 0 180 96\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"96\" rx=\"10\" fill=\"#FFF7F0\"/><circle cx=\"105\" cy=\"48\" r=\"22\" fill=\"#F7CE76\" stroke=\"#2A3535\" stroke-width=\"2\"/><circle cx=\"52\" cy=\"34\" r=\"4\" fill=\"#2B8A84\"/><path d=\"M48,34 Q36,30 28,36\" stroke=\"#2B8A84\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"48\" cy=\"50\" r=\"4\" fill=\"#2B8A84\"/><path d=\"M44,50 Q32,48 24,52\" stroke=\"#2B8A84\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"54\" cy=\"66\" r=\"4\" fill=\"#2B8A84\"/><path d=\"M50,66 Q38,68 30,64\" stroke=\"#2B8A84\" stroke-width=\"2\" fill=\"none\"/></svg>"
      },
      {
        "order": 2,
        "caption": "一條精子進入結合為受精卵",
        "svg": "<svg viewBox=\"0 0 180 96\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"96\" rx=\"10\" fill=\"#FFF7F0\"/><circle cx=\"90\" cy=\"48\" r=\"24\" fill=\"#F7CE76\" stroke=\"#2A3535\" stroke-width=\"2.2\"/><circle cx=\"90\" cy=\"48\" r=\"10\" fill=\"#E08E45\"/><circle cx=\"72\" cy=\"48\" r=\"4.5\" fill=\"#2B8A84\"/><path d=\"M67,48 Q54,44 44,50\" stroke=\"#2B8A84\" stroke-width=\"2.2\" fill=\"none\"/></svg>"
      },
      {
        "order": 3,
        "caption": "受精卵移向子宮內膜著床",
        "svg": "<svg viewBox=\"0 0 180 96\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"96\" rx=\"10\" fill=\"#FFF3F3\"/><path d=\"M24,78 Q90,56 156,78 L156,92 L24,92 Z\" fill=\"#F2B6B6\" stroke=\"#C84B4B\" stroke-width=\"2\"/><circle cx=\"90\" cy=\"62\" r=\"11\" fill=\"#F7CE76\" stroke=\"#2A3535\" stroke-width=\"2\"/><text x=\"90\" y=\"28\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#C84B4B\">↓ 子宮內膜著床</text></svg>"
      },
      {
        "order": 4,
        "caption": "胎兒經臍帶吸收營養發育",
        "svg": "<svg viewBox=\"0 0 180 96\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"96\" rx=\"10\" fill=\"#FFF3F3\"/><ellipse cx=\"90\" cy=\"48\" rx=\"46\" ry=\"36\" fill=\"#FCE0E0\" stroke=\"#C84B4B\" stroke-width=\"2\"/><circle cx=\"84\" cy=\"36\" r=\"12\" fill=\"#F9DFC7\" stroke=\"#2A3535\" stroke-width=\"1.8\"/><path d=\"M84,48 C72,56 78,72 96,68 C108,64 106,46 94,46\" fill=\"#F9DFC7\" stroke=\"#2A3535\" stroke-width=\"1.8\"/><path d=\"M100,56 Q120,56 130,44\" stroke=\"#C84B4B\" stroke-width=\"3\" fill=\"none\"/></svg>"
      }
    ]
  },
  {
    "id": "LEG-U1_24",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U1",
    "topic": "T2",
    "difficulty": "L2",
    "prompt": "【看圖判斷題（還原大測第四大題！）】以下哪些是青春期常見的心理特徵？（每圖選 ✓ 或 ✗）",
    "errorHint": "還原聖瑪大肋納第一段大測第四大題！情緒變化大、注重自我形象、對異性產生興趣均為青春期心理特徵（✓）；「容易自滿」並不是（✗）。",
    "source": "課題 2（看圖判斷）",
    "type": "IJ",
    "cards": [
      {
        "caption": "情緒變化很大",
        "ok": true,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#F3F7FB\"/><circle cx=\"56\" cy=\"52\" r=\"22\" fill=\"#FCE8B2\" stroke=\"#2A3535\" stroke-width=\"2\"/><path d=\"M46,58 Q56,68 66,58\" stroke=\"#2A3535\" stroke-width=\"2.2\" fill=\"none\"/><circle cx=\"124\" cy=\"52\" r=\"22\" fill=\"#D6EAF8\" stroke=\"#2A3535\" stroke-width=\"2\"/><path d=\"M114,62 Q124,52 134,62\" stroke=\"#2A3535\" stroke-width=\"2.2\" fill=\"none\"/><text x=\"90\" y=\"56\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"900\" fill=\"#E08E45\">⇄</text></svg>"
      },
      {
        "caption": "注重自我形象（愛照鏡）",
        "ok": true,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#FDF6EC\"/><ellipse cx=\"116\" cy=\"48\" rx=\"22\" ry=\"30\" fill=\"#D4EEF7\" stroke=\"#2B8A84\" stroke-width=\"3\"/><circle cx=\"62\" cy=\"46\" r=\"16\" fill=\"#F9DFC7\" stroke=\"#2A3535\" stroke-width=\"2\"/><circle cx=\"116\" cy=\"46\" r=\"12\" fill=\"#F9DFC7\" stroke=\"#2A3535\" stroke-width=\"1.5\"/></svg>"
      },
      {
        "caption": "容易自滿（「我的構思最好」）",
        "ok": false,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#FCECEB\"/><circle cx=\"56\" cy=\"60\" r=\"18\" fill=\"#F9DFC7\" stroke=\"#2A3535\" stroke-width=\"2\"/><rect x=\"82\" y=\"16\" width=\"88\" height=\"36\" rx=\"8\" fill=\"#fff\" stroke=\"#C84B4B\" stroke-width=\"2\"/><text x=\"126\" y=\"39\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#C84B4B\">我的構思最好!</text></svg>"
      },
      {
        "caption": "對異性產生好感與興趣",
        "ok": true,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#FFF3F5\"/><circle cx=\"54\" cy=\"54\" r=\"17\" fill=\"#F9DFC7\" stroke=\"#2A3535\" stroke-width=\"2\"/><circle cx=\"126\" cy=\"54\" r=\"17\" fill=\"#F9DFC7\" stroke=\"#2A3535\" stroke-width=\"2\"/><path d=\"M90,34 C84,24 72,30 78,40 L90,50 L102,40 C108,30 96,24 90,34 Z\" fill=\"#E74C3C\"/></svg>"
      }
    ]
  },
  {
    "id": "LEG-U2_03",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U2",
    "topic": "T4",
    "difficulty": "L2",
    "prompt": "中國有{{960萬}}平方公里的陸地面積，是全球第三大國家。 中華民族是以{{漢}}族為主體的 56 個民族的統稱。 澳門位於珠江口{{西}}岸，日常食水主要取自珠江支流「西江」。",
    "errorHint": "960 萬平方公里（漏「萬」必扣分！）、以「漢」族為主體、澳門位於珠江口「西」岸（香港在東岸）。",
    "source": "課題 4–5",
    "type": "OF",
    "answer": [
      "960萬",
      "漢",
      "西"
    ],
    "aliases": {
      "0": [
        "960万",
        "九百六十萬"
      ],
      "1": [
        "汉"
      ]
    },
    "unitWarnings": {
      "0": {
        "message": "千萬別漏寫「萬」字！是「960萬」平方公里。"
      }
    }
  },
  {
    "id": "LEG-U2_08",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U2",
    "topic": "T4",
    "difficulty": "L2",
    "prompt": "【是非改錯題（⚠️ 時事重點）】判斷句子是否正確；若錯誤，請選出錯處並改正：",
    "errorHint": "正確（✓）！雖然舊版課本引 2018 年數據寫中國第一，但近年印度人口已超越中國，故 2026 年中國為「世界第二大人口國」（大測實考真題！）。",
    "source": "課題 4",
    "type": "TF_FIX",
    "statement": "截至 2026 年，中國為世界第二大人口國。",
    "isTrue": true,
    "wrongWord": "",
    "correctFix": "",
    "corrections": []
  },
  {
    "id": "LEG-U2_09",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U2",
    "topic": "T5",
    "difficulty": "L2",
    "prompt": "【是非改錯題】對照上方三級階梯圖，判斷句子是否正確；若錯誤請改正：",
    "errorHint": "錯誤！第一級階梯是海拔 4000 米以上的青藏高原；廣闊平原（如華北平原、長江中下游平原）位於「第三」級階梯。",
    "source": "課題 5",
    "svgKey": "china_stairs",
    "type": "TF_FIX",
    "statement": "中國的第一級階梯中，有著廣闊的平原，適合耕作。",
    "isTrue": false,
    "wrongWord": "第一",
    "correctFix": "第三",
    "corrections": [
      "第三",
      "第二",
      "第四"
    ]
  },
  {
    "id": "LEG-U2_10",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U2",
    "topic": "T6",
    "difficulty": "L2",
    "prompt": "【是非改錯題】判斷句子是否正確；若錯誤，請選出錯處並改正：",
    "errorHint": "錯誤！黑龍江省的省會是哈爾濱市，但省的簡稱是「黑」（不是「哈」）。",
    "source": "課題 6",
    "type": "TF_FIX",
    "statement": "黑龍江省的省會在哈爾濱市，簡稱為「哈」。",
    "isTrue": false,
    "wrongWord": "哈",
    "correctFix": "黑",
    "corrections": [
      "黑",
      "龍",
      "江"
    ]
  },
  {
    "id": "LEG-U2_11",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U2",
    "topic": "T5",
    "difficulty": "L2",
    "prompt": "【是非改錯題】判斷句子是否正確；若錯誤，請選出錯處並改正：",
    "errorHint": "錯誤！中國最大的湖泊是「青海湖」（鹹水湖）；鄱陽湖則是中國最大的淡水湖。",
    "source": "課題 5",
    "type": "TF_FIX",
    "statement": "中國面積最大的湖泊是鄱陽湖。",
    "isTrue": false,
    "wrongWord": "鄱陽湖",
    "correctFix": "青海湖",
    "corrections": [
      "青海湖",
      "洞庭湖",
      "太湖"
    ]
  },
  {
    "id": "LEG-U2_22",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U2",
    "topic": "T5",
    "difficulty": "L2",
    "prompt": "【是非改錯題】判斷句子是否正確；若錯誤請改正：",
    "errorHint": "錯誤！潮濕氣流由海洋吹向內陸時水分逐漸減少，因此沿海地區降雨量較「多」，內陸較乾燥少雨。",
    "source": "課題 5（精選擴充）",
    "type": "TF_FIX",
    "statement": "中國沿海地區受海洋潮濕氣流影響，因此降雨量比內陸地區少。",
    "isTrue": false,
    "wrongWord": "少",
    "correctFix": "多",
    "corrections": [
      "多",
      "相同",
      "完全沒有降雨"
    ]
  },
  {
    "id": "LEG-U2_25",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U2",
    "topic": "T5",
    "difficulty": "L2",
    "prompt": "【看圖判斷題（還原大測第四大題！）】以下哪些是「中國常見的自然環境」？（每圖選 ✓ 或 ✗）",
    "errorHint": "還原聖瑪大肋納第一段大測第四大題第 2 題！中國國土沒有極地（✗），但擁有盆地、山地、平原與高原（✓）。",
    "source": "課題 5（看圖判斷）",
    "type": "IJ",
    "cards": [
      {
        "caption": "極地（冰原企鵝）",
        "ok": false,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#E3F2FA\"/><path d=\"M12,72 L46,32 L82,72 Z\" fill=\"#fff\" stroke=\"#5DADE2\" stroke-width=\"2\"/><ellipse cx=\"122\" cy=\"64\" rx=\"12\" ry=\"18\" fill=\"#2A3535\"/><ellipse cx=\"122\" cy=\"66\" rx=\"7\" ry=\"12\" fill=\"#fff\"/><rect x=\"0\" y=\"78\" width=\"180\" height=\"22\" fill=\"#AED6F1\"/></svg>"
      },
      {
        "caption": "盆地（群山環抱）",
        "ok": true,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#F2F8F5\"/><path d=\"M8,82 Q38,20 72,72 Q90,82 108,72 Q142,20 172,82 L172,94 L8,94 Z\" fill=\"#A6C89B\" stroke=\"#2A3535\" stroke-width=\"2\"/></svg>"
      },
      {
        "caption": "山地（山峰陡峭）",
        "ok": true,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#F2F8F5\"/><path d=\"M10,88 L52,20 L86,62 L124,16 L170,88 Z\" fill=\"#8FB886\" stroke=\"#2A3535\" stroke-width=\"2\"/></svg>"
      },
      {
        "caption": "平原（平坦開闊）",
        "ok": true,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#F2F8F5\"/><rect x=\"10\" y=\"58\" width=\"160\" height=\"32\" fill=\"#C7DF9B\" stroke=\"#2A3535\" stroke-width=\"2\"/><line x1=\"26\" y1=\"68\" x2=\"154\" y2=\"68\" stroke=\"#5F8D4E\" stroke-width=\"1.8\"/><line x1=\"20\" y1=\"79\" x2=\"160\" y2=\"79\" stroke=\"#5F8D4E\" stroke-width=\"1.8\"/></svg>"
      }
    ]
  },
  {
    "id": "LEG-U2_26",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 1,
    "unit": "U2",
    "topic": "T5",
    "difficulty": "L3",
    "prompt": "【地圖填圖題】觀察中國東部沿海四大海域示意圖（由北至南），為 A–D 選擇正確海域名稱：",
    "errorHint": "記住口訣由北向南：「渤、黃、東、南」！澳門與海南島均瀕臨最南面的「南海」（D）。",
    "source": "課題 5（地圖填圖）",
    "svgKey": "china_seas",
    "type": "DG",
    "options": [
      "渤海",
      "黃海",
      "東海",
      "南海",
      "紅海"
    ],
    "labels": [
      {
        "key": "A",
        "answer": "渤海"
      },
      {
        "key": "B",
        "answer": "黃海"
      },
      {
        "key": "C",
        "answer": "東海"
      },
      {
        "key": "D",
        "answer": "南海"
      }
    ]
  },
  {
    "id": "LEG-U3_01",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T7",
    "difficulty": "L2",
    "prompt": "1. 脊椎動物體內有 {{內骨骼}}，無脊椎動物多靠 {{外骨骼}} 支撐身體。\n2. 胎生動物產仔數量較少，但幼體 {{存活率}} 較高；卵生動物則相反。\n3. 蝴蝶和青蛙在成長過程中形態會劇烈改變，稱為 {{變態}} 發育。",
    "errorHint": "脊椎動物具內骨骼、無脊椎動物（如節肢動物）具外骨骼；胎生幼體在母體內受保護故存活率高；蝴蝶與青蛙屬變態發育。",
    "source": "課題 7–8",
    "type": "FB",
    "answer": [
      "內骨骼",
      "外骨骼",
      "存活率",
      "變態"
    ],
    "distractors": [
      "生長速度",
      "直接"
    ]
  },
  {
    "id": "LEG-U3_03",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T7",
    "difficulty": "L2",
    "prompt": "【分類題（高頻陷阱！）】把下列動物歸入正確類別，特別留心蝙蝠、企鵝與海馬！",
    "errorHint": "動手冊必考陷阱！蝙蝠會飛但屬「哺乳類」（胎生哺乳）；企鵝不會飛但有羽毛屬「鳥類」；海馬與鯨鯊用鰓呼吸屬「魚類」；海龜與鱷魚屬「爬行類」。",
    "source": "課題 7",
    "type": "CL",
    "mode": "classify",
    "categories": [
      "魚類",
      "哺乳類",
      "鳥類",
      "爬行類"
    ],
    "items": [
      {
        "text": "蝙蝠",
        "cat": "哺乳類"
      },
      {
        "text": "企鵝",
        "cat": "鳥類"
      },
      {
        "text": "海馬",
        "cat": "魚類"
      },
      {
        "text": "鱷魚",
        "cat": "爬行類"
      },
      {
        "text": "鯨鯊",
        "cat": "魚類"
      },
      {
        "text": "海龜",
        "cat": "爬行類"
      },
      {
        "text": "乳牛",
        "cat": "哺乳類"
      },
      {
        "text": "金剛鸚鵡",
        "cat": "鳥類"
      }
    ]
  },
  {
    "id": "LEG-U3_04",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T8",
    "difficulty": "L2",
    "prompt": "【分類題】分辨以下動物屬於「胎生」還是「卵生」：",
    "errorHint": "哺乳類（海豚、蝙蝠、獅子）為胎生；兩棲類（青蛙）、鳥類（鴨子）、昆蟲（蝴蝶）為卵生。",
    "source": "課題 8",
    "type": "CL",
    "mode": "classify",
    "categories": [
      "胎生動物",
      "卵生動物"
    ],
    "items": [
      {
        "text": "海豚",
        "cat": "胎生動物"
      },
      {
        "text": "青蛙",
        "cat": "卵生動物"
      },
      {
        "text": "蝙蝠",
        "cat": "胎生動物"
      },
      {
        "text": "鴨子",
        "cat": "卵生動物"
      },
      {
        "text": "蝴蝶",
        "cat": "卵生動物"
      },
      {
        "text": "獅子",
        "cat": "胎生動物"
      }
    ]
  },
  {
    "id": "LEG-U3_05",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T8",
    "difficulty": "L2",
    "prompt": "【連線配對題】把各種動物與牠們代表性的「求偶行為」配對起來：",
    "errorHint": "孔雀展示體色、雄蛙鳴囊發聲、蝴蝶跳舞、羚羊打鬥、獅子吼叫，都是課本課題 8 的經典求偶例子。",
    "source": "課題 8",
    "type": "CL",
    "mode": "match",
    "pairs": [
      {
        "left": "雄孔雀",
        "right": "展開亮麗尾羽展示體色"
      },
      {
        "left": "雄青蛙",
        "right": "鼓動鳴囊發出叫聲"
      },
      {
        "left": "蝴蝶",
        "right": "在空中翩翩起舞"
      },
      {
        "left": "羚羊",
        "right": "互相打鬥爭奪配偶"
      },
      {
        "left": "獅子",
        "right": "發出低沉吼叫吸引異性"
      }
    ]
  },
  {
    "id": "LEG-U3_06",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T7",
    "difficulty": "L2",
    "prompt": "【是非改錯題】判斷句子是否正確；若錯誤請改正：",
    "errorHint": "動手冊必考題！昆蟲只有 3 對足（6 隻腳）且分頭胸腹；蜘蛛有 4 對足（8 隻腳），不屬於昆蟲！",
    "source": "課題 7",
    "type": "TF_FIX",
    "statement": "蜘蛛有 3 對足，因此屬於昆蟲類。",
    "isTrue": false,
    "wrongWord": "3 對足，因此屬於昆蟲類",
    "correctFix": "4 對足（8 隻腳），不屬於昆蟲類",
    "corrections": [
      "4 對足（8 隻腳），不屬於昆蟲類",
      "2 對足，屬於兩棲類",
      "5 對足，屬於魚類"
    ]
  },
  {
    "id": "LEG-U3_07",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T8",
    "difficulty": "L2",
    "prompt": "【是非改錯題】判斷句子是否正確；若錯誤請改正：",
    "errorHint": "錯誤！青蛙的成長順序是：卵 → 蝌蚪 → 先長出「後肢」→ 再長出「前肢」→ 尾巴萎縮成蛙。",
    "source": "課題 8",
    "type": "TF_FIX",
    "statement": "青蛙變態發育時，蝌蚪會先長出前肢，再長出後肢，最後尾巴消失。",
    "isTrue": false,
    "wrongWord": "先長出前肢，再長出後肢",
    "correctFix": "先長出後肢，再長出前肢",
    "corrections": [
      "先長出後肢，再長出前肢",
      "同時長出四肢",
      "不會長出四肢"
    ]
  },
  {
    "id": "LEG-U3_08",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T8",
    "difficulty": "L2",
    "prompt": "【是非改錯題】判斷句子是否正確；若錯誤請改正：",
    "errorHint": "錯誤！動手冊課題 8 重點：市場買的雞蛋大多是未經公雞交配的「非受精卵」，無法孵出小雞（可用照燈法觀察是否受精）。",
    "source": "課題 8",
    "type": "TF_FIX",
    "statement": "在超級市場買回來的雞蛋，只要保溫就一定能孵出小雞。",
    "isTrue": false,
    "wrongWord": "一定能孵出小雞",
    "correctFix": "多為非受精卵，無法孵出小雞",
    "corrections": [
      "多為非受精卵，無法孵出小雞",
      "必須放在雪櫃才能孵出",
      "會孵出鴨子"
    ]
  },
  {
    "id": "LEG-U3_09",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T7",
    "difficulty": "L2",
    "prompt": "【是非改錯題】判斷句子是否正確；若錯誤請改正：",
    "errorHint": "正確（✓）！爬行類（如蜥蜴、海龜）和兩棲類（如青蛙、蠑螈）都是變溫動物。",
    "source": "課題 7",
    "type": "TF_FIX",
    "statement": "爬行類和兩棲類都屬於變溫動物，體溫會隨環境變化。",
    "isTrue": true,
    "wrongWord": "",
    "correctFix": "",
    "corrections": []
  },
  {
    "id": "LEG-U3_10",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T7",
    "difficulty": "L1",
    "prompt": "【單選題】以下哪一項特徵能正確區分「爬行類」與「兩棲類」？",
    "errorHint": "爬行類體表覆蓋乾燥堅硬的鱗片（或甲）、完全用肺呼吸；兩棲類皮膚濕潤裸露無鱗片，幼體用鰓、成體用肺及皮膚輔助呼吸。",
    "source": "課題 7",
    "type": "MC",
    "options": [
      {
        "key": "A",
        "text": "爬行類用鰓呼吸，兩棲類用肺呼吸"
      },
      {
        "key": "B",
        "text": "爬行類體表有乾燥堅硬的鱗片，兩棲類皮膚濕潤無鱗片"
      },
      {
        "key": "C",
        "text": "爬行類都是胎生，兩棲類都是卵生"
      },
      {
        "key": "D",
        "text": "爬行類有內骨骼，兩棲類沒有骨骼"
      }
    ],
    "answer": "B"
  },
  {
    "id": "LEG-U3_11",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T7",
    "difficulty": "L1",
    "prompt": "【單選題】以下哪一組動物「全部」屬於無脊椎動物？",
    "errorHint": "蜜蜂、螳螂、蚊子皆屬昆蟲（節肢動物），沒有脊椎；其餘選項分別為兩棲／爬行、魚類、哺乳／鳥類，均為脊椎動物。",
    "source": "課題 7",
    "type": "MC",
    "options": [
      {
        "key": "A",
        "text": "蜜蜂、螳螂、蚊子"
      },
      {
        "key": "B",
        "text": "青蛙、蠑螈、蜥蜴"
      },
      {
        "key": "C",
        "text": "海馬、小丑魚、鯨鯊"
      },
      {
        "key": "D",
        "text": "蝙蝠、老鼠、企鵝"
      }
    ],
    "answer": "A"
  },
  {
    "id": "LEG-U3_12",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T8",
    "difficulty": "L1",
    "prompt": "【單選題（動手冊延伸）】以下哪種動物屬於「卵胎生」（受精卵留在母體內孵化後才產出）？",
    "errorHint": "動手冊課題 8 延伸知識：部分鯊魚與蝮蛇屬「卵胎生」；大西洋扁貝與藤壺則屬「雌雄同體」。",
    "source": "課題 8",
    "type": "MC",
    "options": [
      {
        "key": "A",
        "text": "大白鯊／蝮蛇"
      },
      {
        "key": "B",
        "text": "青蛙／蠑螈"
      },
      {
        "key": "C",
        "text": "金剛鸚鵡／鴨子"
      },
      {
        "key": "D",
        "text": "乳牛／大熊貓"
      }
    ],
    "answer": "A"
  },
  {
    "id": "LEG-U3_13",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T8",
    "difficulty": "L1",
    "prompt": "【單選題】人類胎兒在母體內正常發育約需多久才會出生？",
    "errorHint": "俗稱「十月懷胎」，胎兒在母體子宮內發育約 40 周（約 10 個月）後分娩出生。",
    "source": "課題 8",
    "type": "MC",
    "options": [
      {
        "key": "A",
        "text": "約 3 個月"
      },
      {
        "key": "B",
        "text": "約 6 個月"
      },
      {
        "key": "C",
        "text": "約 10 個月（40 周）"
      },
      {
        "key": "D",
        "text": "約 18 個月"
      }
    ],
    "answer": "C"
  },
  {
    "id": "LEG-U3_14",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T8",
    "difficulty": "L3",
    "prompt": "【簡答題（動手冊原題）】如果動物不能繁殖，會帶來甚麼嚴重後果？",
    "errorHint": "作答要包含兩層影響：① 該物種「絕種／滅絕」；② 破壞「食物鏈」與「生態系統」平衡。",
    "source": "課題 8",
    "type": "SA",
    "keywords": [
      [
        "絕種"
      ],
      [
        "滅絕"
      ],
      [
        "食物鏈"
      ],
      [
        "生態"
      ]
    ],
    "modelAnswer": "該種動物會逐漸絕種（滅絕），並進一步破壞食物鏈與整個生態系統的平衡。"
  },
  {
    "id": "LEG-U3_15",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T8",
    "difficulty": "L2",
    "prompt": "1. 所有動物都會經歷 {{出生}}、成長、年老和 {{死亡}} 的階段。\n2. 動物通過 {{繁殖}} 後代，讓物種得以延續。\n3. 卵生動物的胚胎吸收 {{卵}} 內的營養，經 {{孵化}} 後破殼而出。",
    "errorHint": "「發芽」是植物階段而非動物階段；卵生動物胚胎吸收「卵」內營養，經「孵化」破卵而出。",
    "source": "課題 8（精選擴充）",
    "type": "FB",
    "answer": [
      "出生",
      "死亡",
      "繁殖",
      "卵",
      "孵化"
    ],
    "distractors": [
      "發芽",
      "母乳"
    ]
  },
  {
    "id": "LEG-U3_16",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T8",
    "difficulty": "L2",
    "prompt": "【分類題（進階變態發育！）】分辨以下昆蟲在成長過程中「會結蛹」還是「不會結蛹」：",
    "errorHint": "蝴蝶、蛾、甲蟲、蒼蠅（幼蟲叫蛆）屬於完全變態，都會結蛹；蜻蜓和蟑螂不會結蛹，幼蟲蛻皮直接長成成蟲！",
    "source": "課題 8（精選擴充）",
    "type": "CL",
    "mode": "classify",
    "categories": [
      "會結蛹（完全變態）",
      "不會結蛹（不完全變態）"
    ],
    "items": [
      {
        "text": "蝴蝶",
        "cat": "會結蛹（完全變態）"
      },
      {
        "text": "甲蟲",
        "cat": "會結蛹（完全變態）"
      },
      {
        "text": "蒼蠅",
        "cat": "會結蛹（完全變態）"
      },
      {
        "text": "蛾",
        "cat": "會結蛹（完全變態）"
      },
      {
        "text": "蜻蜓",
        "cat": "不會結蛹（不完全變態）"
      },
      {
        "text": "蟑螂",
        "cat": "不會結蛹（不完全變態）"
      }
    ]
  },
  {
    "id": "LEG-U3_17",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T8",
    "difficulty": "L2",
    "prompt": "【分類題】以下哪些動物在成長時身體「形態會有明顯改變」，哪些「沒有明顯改變」？",
    "errorHint": "蝴蝶、蜜蜂、蚊子（昆蟲）及青蛙（兩棲類）成長時形態巨變；斑馬、鹿、大熊貓（哺乳類）主要是體型變大，形態變化不大。",
    "source": "課題 8（精選擴充）",
    "type": "CL",
    "mode": "classify",
    "categories": [
      "形態有明顯改變",
      "形態沒有明顯改變"
    ],
    "items": [
      {
        "text": "蝴蝶",
        "cat": "形態有明顯改變"
      },
      {
        "text": "斑馬",
        "cat": "形態沒有明顯改變"
      },
      {
        "text": "蜜蜂",
        "cat": "形態有明顯改變"
      },
      {
        "text": "鹿",
        "cat": "形態沒有明顯改變"
      },
      {
        "text": "青蛙",
        "cat": "形態有明顯改變"
      },
      {
        "text": "蚊子",
        "cat": "形態有明顯改變"
      },
      {
        "text": "大熊貓",
        "cat": "形態沒有明顯改變"
      }
    ]
  },
  {
    "id": "LEG-U3_18",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T8",
    "difficulty": "L2",
    "prompt": "【連線配對題】把以下動物與牠們的繁殖特色配對起來：",
    "errorHint": "海馬是自然界少見由「雄性」負責生育的卵生魚類；大象為胎生哺乳類；青蛙孵出蝌蚪；蛾會先結蛹。",
    "source": "課題 8（精選擴充）",
    "type": "CL",
    "mode": "match",
    "pairs": [
      {
        "left": "大象",
        "right": "胎兒在母體內發育，吃母乳長大"
      },
      {
        "left": "青蛙",
        "right": "受精卵孵出蝌蚪，先長後腳再長前腳"
      },
      {
        "left": "海馬",
        "right": "由雄性育兒囊負責生育"
      },
      {
        "left": "蛾",
        "right": "幼蟲在變成成蟲前會先結成蛹"
      }
    ]
  },
  {
    "id": "LEG-U3_19",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T8",
    "difficulty": "L1",
    "prompt": "【單選題】觀察雞的受精卵內部構造，「蛋殼」和「蛋黃」分別有甚麼主要功用？",
    "errorHint": "堅硬的「蛋殼」負責保護內部的受精卵；「蛋黃」儲存豐富養分供胚胎成長所需。",
    "source": "課題 8（精選擴充）",
    "type": "MC",
    "options": [
      {
        "key": "A",
        "text": "蛋殼提供營養、蛋黃保護受精卵"
      },
      {
        "key": "B",
        "text": "蛋殼保護受精卵、蛋黃提供營養給胚胎成長"
      },
      {
        "key": "C",
        "text": "兩者都只用來提供熱力"
      },
      {
        "key": "D",
        "text": "蛋黃是用來呼吸空氣的"
      }
    ],
    "answer": "B"
  },
  {
    "id": "LEG-U3_20",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T8",
    "difficulty": "L1",
    "prompt": "【單選題（拓展閱讀）】關於袋鼠（有袋目動物）的繁殖方式，以下哪項描述「正確」？",
    "errorHint": "袋鼠屬原始胎生哺乳類，因無完整胎盤故懷孕期很短（約 30 天），弱小早產幼兒會爬進媽媽育兒袋內吸食乳汁長大！",
    "source": "課題 8（精選擴充）",
    "type": "MC",
    "options": [
      {
        "key": "A",
        "text": "袋鼠是卵生動物，把蛋放在育兒袋內孵化"
      },
      {
        "key": "B",
        "text": "袋鼠是胎生動物，但沒有完整胎盤，幼兒出生後需爬進育兒袋吸食乳汁成長"
      },
      {
        "key": "C",
        "text": "剛出生的小袋鼠眼睛已張開且四肢有力"
      },
      {
        "key": "D",
        "text": "袋鼠由雄性負責育兒袋哺乳"
      }
    ],
    "answer": "B"
  },
  {
    "id": "LEG-U3_21",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T8",
    "difficulty": "L3",
    "prompt": "【看圖排序題】按成長順序點擊以下 4 幅圖（1 → 4），排出「青蛙變態發育」的正確過程：",
    "errorHint": "青蛙變態發育順序：1. 卵 → 2. 無腳蝌蚪 → 3. 先長出後腳（再長前腳）→ 4. 尾巴消失變成成蛙。",
    "source": "課題 8（看圖排序）",
    "type": "IO",
    "cards": [
      {
        "order": 1,
        "caption": "水中的受精卵團",
        "svg": "<svg viewBox=\"0 0 180 96\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"96\" rx=\"10\" fill=\"#E8F6F8\"/><circle cx=\"74\" cy=\"42\" r=\"12\" fill=\"#fff\" stroke=\"#5DADE2\" stroke-width=\"1.8\"/><circle cx=\"74\" cy=\"42\" r=\"4\" fill=\"#2A3535\"/><circle cx=\"98\" cy=\"38\" r=\"12\" fill=\"#fff\" stroke=\"#5DADE2\" stroke-width=\"1.8\"/><circle cx=\"98\" cy=\"38\" r=\"4\" fill=\"#2A3535\"/><circle cx=\"86\" cy=\"58\" r=\"12\" fill=\"#fff\" stroke=\"#5DADE2\" stroke-width=\"1.8\"/><circle cx=\"86\" cy=\"58\" r=\"4\" fill=\"#2A3535\"/><circle cx=\"110\" cy=\"56\" r=\"12\" fill=\"#fff\" stroke=\"#5DADE2\" stroke-width=\"1.8\"/><circle cx=\"110\" cy=\"56\" r=\"4\" fill=\"#2A3535\"/></svg>"
      },
      {
        "order": 2,
        "caption": "剛孵化的無腳蝌蚪",
        "svg": "<svg viewBox=\"0 0 180 96\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"96\" rx=\"10\" fill=\"#E8F6F8\"/><ellipse cx=\"68\" cy=\"48\" rx=\"20\" ry=\"13\" fill=\"#4E6E58\" stroke=\"#2A3535\" stroke-width=\"2\"/><path d=\"M88,48 Q116,38 144,48 Q116,58 88,48 Z\" fill=\"#6F9A7B\" stroke=\"#2A3535\" stroke-width=\"1.8\"/><circle cx=\"58\" cy=\"44\" r=\"3\" fill=\"#fff\"/></svg>"
      },
      {
        "order": 3,
        "caption": "先長出後腳的蝌蚪",
        "svg": "<svg viewBox=\"0 0 180 96\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"96\" rx=\"10\" fill=\"#E8F6F8\"/><ellipse cx=\"70\" cy=\"46\" rx=\"22\" ry=\"14\" fill=\"#52946B\" stroke=\"#2A3535\" stroke-width=\"2\"/><path d=\"M92,46 Q120,40 146,46 Q120,54 92,46 Z\" fill=\"#73B58B\" stroke=\"#2A3535\" stroke-width=\"1.8\"/><path d=\"M84,58 L94,74 L104,74\" stroke=\"#2A3535\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"58\" cy=\"42\" r=\"3\" fill=\"#fff\"/></svg>"
      },
      {
        "order": 4,
        "caption": "尾巴消失變成成蛙",
        "svg": "<svg viewBox=\"0 0 180 96\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"96\" rx=\"10\" fill=\"#EEF8F0\"/><ellipse cx=\"90\" cy=\"54\" rx=\"28\" ry=\"20\" fill=\"#58B368\" stroke=\"#2A3535\" stroke-width=\"2\"/><circle cx=\"76\" cy=\"34\" r=\"7\" fill=\"#58B368\" stroke=\"#2A3535\" stroke-width=\"1.8\"/><circle cx=\"104\" cy=\"34\" r=\"7\" fill=\"#58B368\" stroke=\"#2A3535\" stroke-width=\"1.8\"/><circle cx=\"76\" cy=\"34\" r=\"3\" fill=\"#2A3535\"/><circle cx=\"104\" cy=\"34\" r=\"3\" fill=\"#2A3535\"/><path d=\"M64,62 L48,76 L62,78 M116,62 L132,76 L118,78\" stroke=\"#2A3535\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/></svg>"
      }
    ]
  },
  {
    "id": "LEG-U3_22",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U3",
    "topic": "T8",
    "difficulty": "L3",
    "prompt": "【看圖排序題】按成長順序點擊以下 4 幅圖（1 → 4），排出「蝴蝶完全變態」的正確過程：",
    "errorHint": "蝴蝶完全變態四階段：1. 卵 → 2. 幼蟲（毛毛蟲）→ 3. 蛹 → 4. 成蟲（蝴蝶）。",
    "source": "課題 8（看圖排序）",
    "type": "IO",
    "cards": [
      {
        "order": 1,
        "caption": "葉片上的蝴蝶卵",
        "svg": "<svg viewBox=\"0 0 180 96\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"96\" rx=\"10\" fill=\"#F2F8EE\"/><path d=\"M26,64 Q90,14 154,54 Q96,88 26,64 Z\" fill=\"#82C07A\" stroke=\"#2A3535\" stroke-width=\"2\"/><circle cx=\"76\" cy=\"48\" r=\"5\" fill=\"#FFF1A8\" stroke=\"#B87314\" stroke-width=\"1.6\"/><circle cx=\"94\" cy=\"52\" r=\"5\" fill=\"#FFF1A8\" stroke=\"#B87314\" stroke-width=\"1.6\"/><circle cx=\"110\" cy=\"46\" r=\"5\" fill=\"#FFF1A8\" stroke=\"#B87314\" stroke-width=\"1.6\"/></svg>"
      },
      {
        "order": 2,
        "caption": "吃葉子長大的幼蟲",
        "svg": "<svg viewBox=\"0 0 180 96\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"96\" rx=\"10\" fill=\"#F2F8EE\"/><circle cx=\"52\" cy=\"52\" r=\"11\" fill=\"#77B962\" stroke=\"#2A3535\" stroke-width=\"2\"/><circle cx=\"70\" cy=\"50\" r=\"11\" fill=\"#8CD175\" stroke=\"#2A3535\" stroke-width=\"2\"/><circle cx=\"88\" cy=\"52\" r=\"11\" fill=\"#77B962\" stroke=\"#2A3535\" stroke-width=\"2\"/><circle cx=\"106\" cy=\"50\" r=\"11\" fill=\"#8CD175\" stroke=\"#2A3535\" stroke-width=\"2\"/><circle cx=\"124\" cy=\"52\" r=\"12\" fill=\"#5E9E4A\" stroke=\"#2A3535\" stroke-width=\"2\"/><circle cx=\"129\" cy=\"49\" r=\"2.5\" fill=\"#2A3535\"/></svg>"
      },
      {
        "order": 3,
        "caption": "掛在樹枝上的蛹",
        "svg": "<svg viewBox=\"0 0 180 96\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"96\" rx=\"10\" fill=\"#FAF5EA\"/><line x1=\"20\" y1=\"22\" x2=\"160\" y2=\"30\" stroke=\"#7E5B3A\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M90,26 C74,40 74,72 90,82 C106,72 106,40 90,26 Z\" fill=\"#C9A26B\" stroke=\"#2A3535\" stroke-width=\"2\"/><line x1=\"80\" y1=\"48\" x2=\"100\" y2=\"48\" stroke=\"#7E5B3A\" stroke-width=\"1.6\"/><line x1=\"80\" y1=\"60\" x2=\"100\" y2=\"60\" stroke=\"#7E5B3A\" stroke-width=\"1.6\"/></svg>"
      },
      {
        "order": 4,
        "caption": "羽化展翅的成蟲蝴蝶",
        "svg": "<svg viewBox=\"0 0 180 96\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"96\" rx=\"10\" fill=\"#FFF9F0\"/><ellipse cx=\"64\" cy=\"40\" rx=\"26\" ry=\"18\" fill=\"#F2A93B\" stroke=\"#2A3535\" stroke-width=\"2\"/><ellipse cx=\"116\" cy=\"40\" rx=\"26\" ry=\"18\" fill=\"#F2A93B\" stroke=\"#2A3535\" stroke-width=\"2\"/><ellipse cx=\"70\" cy=\"64\" rx=\"18\" ry=\"14\" fill=\"#E08E45\" stroke=\"#2A3535\" stroke-width=\"2\"/><ellipse cx=\"110\" cy=\"64\" rx=\"18\" ry=\"14\" fill=\"#E08E45\" stroke=\"#2A3535\" stroke-width=\"2\"/><rect x=\"86\" y=\"28\" width=\"8\" height=\"44\" rx=\"4\" fill=\"#2A3535\"/></svg>"
      }
    ]
  },
  {
    "id": "LEG-U4_01",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T9",
    "difficulty": "L2",
    "prompt": "1. 地球表面約 {{71%}} 是海洋，{{29%}} 是陸地。\n2. 地殼加上地幔頂部合稱為 {{岩石圈}}。\n3. 全球劃分為六大板塊，澳門位於 {{歐亞}} 板塊。",
    "errorHint": "海洋 71%、陸地 29%（俗稱七分海洋三分陸地）；地殼＋地幔頂部＝岩石圈；澳門位於歐亞板塊。",
    "source": "課題 9–10",
    "type": "FB",
    "answer": [
      "71%",
      "29%",
      "岩石圈",
      "歐亞"
    ],
    "distractors": [
      "50%",
      "軟流層"
    ]
  },
  {
    "id": "LEG-U4_03",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T10",
    "difficulty": "L3",
    "prompt": "【填圖題】地球內部可類比為一顆溫泉蛋，請為 A–D 選擇正確的圈層名稱：",
    "errorHint": "由外到內：A 地殼（最薄固態，像蛋殼）→ B 地幔（固態，上部軟流層為岩漿來源，像蛋白）→ C 外核（液態）→ D 內核（固態中心，合稱地核，像蛋黃）。",
    "source": "課題 10",
    "svgKey": "earth_layers",
    "type": "DG",
    "options": [
      "地殼",
      "地幔",
      "外核（地核）",
      "內核（地核）",
      "大氣層"
    ],
    "labels": [
      {
        "key": "A",
        "answer": "地殼"
      },
      {
        "key": "B",
        "answer": "地幔"
      },
      {
        "key": "C",
        "answer": "外核（地核）"
      },
      {
        "key": "D",
        "answer": "內核（地核）"
      }
    ]
  },
  {
    "id": "LEG-U4_04",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T11",
    "difficulty": "L3",
    "prompt": "【填圖題】觀察火山剖面構造圖，為字母 A–D 選擇正確的構造名稱：",
    "errorHint": "火山由頂部的「火山口」（A）、中間輸送岩漿的「火山通道」（B）、主要山體「主錐」（C）及側面小分支「寄生錐」（D）組成。",
    "source": "課題 11",
    "svgKey": "volcano",
    "type": "DG",
    "options": [
      "火山口",
      "火山通道",
      "主錐",
      "寄生錐",
      "斷層"
    ],
    "labels": [
      {
        "key": "A",
        "answer": "火山口"
      },
      {
        "key": "B",
        "answer": "火山通道"
      },
      {
        "key": "C",
        "answer": "主錐"
      },
      {
        "key": "D",
        "answer": "寄生錐"
      }
    ]
  },
  {
    "id": "LEG-U4_05",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T11",
    "difficulty": "L2",
    "prompt": "【分類題】把以下著名火山分門別類：",
    "errorHint": "課本課題 11 三大代表：死火山＝阿空加瓜山（6959m）；休眠火山＝日本富士山；活火山＝曾掩埋龐貝古城的維蘇威火山。",
    "source": "課題 11",
    "type": "CL",
    "mode": "classify",
    "categories": [
      "死火山",
      "休眠火山",
      "活火山"
    ],
    "items": [
      {
        "text": "阿空加瓜山（南美洲）",
        "cat": "死火山"
      },
      {
        "text": "富士山（日本）",
        "cat": "休眠火山"
      },
      {
        "text": "維蘇威火山（義大利）",
        "cat": "活火山"
      }
    ]
  },
  {
    "id": "LEG-U4_06",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T11",
    "difficulty": "L2",
    "prompt": "【分類題】把以下著名地貌歸類至對應的「板塊運動方式」：",
    "errorHint": "東非大裂谷由板塊張裂形成；喜馬拉雅山脈與日本群島由板塊碰撞擠壓形成；聖安德烈斯斷層由板塊水平錯動形成。",
    "source": "課題 11",
    "type": "CL",
    "mode": "classify",
    "categories": [
      "板塊張裂",
      "板塊碰撞",
      "板塊錯動"
    ],
    "items": [
      {
        "text": "東非大裂谷",
        "cat": "板塊張裂"
      },
      {
        "text": "喜馬拉雅山脈",
        "cat": "板塊碰撞"
      },
      {
        "text": "日本群島",
        "cat": "板塊碰撞"
      },
      {
        "text": "聖安德烈斯斷層",
        "cat": "板塊錯動"
      }
    ]
  },
  {
    "id": "LEG-U4_07",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T9",
    "difficulty": "L2",
    "prompt": "【連線配對題】把世界著名地標與其所屬的陸地地形配對起來：",
    "errorHint": "亞馬遜平原（最大平原）、青藏高原（最高高原）、珠穆朗瑪峰（最高峰／山地）、哈薩克丘陵（最大丘陵）。",
    "source": "課題 9",
    "type": "CL",
    "mode": "match",
    "pairs": [
      {
        "left": "亞馬遜平原",
        "right": "世界最大平原"
      },
      {
        "left": "青藏高原",
        "right": "世界最高高原（「世界屋脊」）"
      },
      {
        "left": "珠穆朗瑪峰",
        "right": "世界最高峰（山地）"
      },
      {
        "left": "哈薩克丘陵",
        "right": "世界最大丘陵"
      }
    ]
  },
  {
    "id": "LEG-U4_08",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T10",
    "difficulty": "L2",
    "prompt": "【是非改錯題】判斷句子是否正確；若錯誤請改正：",
    "errorHint": "錯誤！地核分為「液態外核」與「固態內核」，並不是全部都為固態。",
    "source": "課題 10",
    "type": "TF_FIX",
    "statement": "地核位於地球最中心，外核和內核全部都是固態的。",
    "isTrue": false,
    "wrongWord": "外核和內核全部都是固態的",
    "correctFix": "外核是液態，內核是固態",
    "corrections": [
      "外核是液態，內核是固態",
      "外核是固態，內核是液態",
      "全部都是氣態"
    ]
  },
  {
    "id": "LEG-U4_09",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T11",
    "difficulty": "L2",
    "prompt": "【是非改錯題】判斷句子是否正確；若錯誤請改正：",
    "errorHint": "錯誤！地震可能造成停電或電梯故障受困，絕不可乘搭升降機！應先躲在堅固桌子下保護頭部，震動停止後使用樓梯撤離至空曠處。",
    "source": "課題 11",
    "type": "TF_FIX",
    "statement": "室內發生地震時，應立刻乘搭升降機迅速逃到地面。",
    "isTrue": false,
    "wrongWord": "乘搭升降機迅速逃到地面",
    "correctFix": "先躲在堅固桌子下護頭，震動後走樓梯撤離",
    "corrections": [
      "先躲在堅固桌子下護頭，震動後走樓梯撤離",
      "站在玻璃窗旁觀望",
      "跳窗逃生"
    ]
  },
  {
    "id": "LEG-U4_10",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T10",
    "difficulty": "L2",
    "prompt": "【是非改錯題】判斷句子是否正確；若錯誤請改正：",
    "errorHint": "正確（✓）！板塊交界處地殼運動活躍（例如環太平洋火山地震帶），因此火山和地震特別集中。",
    "source": "課題 10",
    "type": "TF_FIX",
    "statement": "全球的地震帶和火山大多分佈在板塊與板塊的交界地帶。",
    "isTrue": true,
    "wrongWord": "",
    "correctFix": "",
    "corrections": []
  },
  {
    "id": "LEG-U4_11",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T11",
    "difficulty": "L1",
    "prompt": "【單選題】以下哪一項「不是」引發海嘯的四大主要成因之一？",
    "errorHint": "海嘯四大成因為：海底地震（最常見，如 2004 年印度洋海嘯）、海底火山爆發、山崩／滑坡、隕石撞擊海洋。",
    "source": "課題 11",
    "type": "MC",
    "options": [
      {
        "key": "A",
        "text": "海底地震"
      },
      {
        "key": "B",
        "text": "海底火山爆發"
      },
      {
        "key": "C",
        "text": "海底山崩／滑坡或隕石撞擊"
      },
      {
        "key": "D",
        "text": "普通季節性微風"
      }
    ],
    "answer": "D"
  },
  {
    "id": "LEG-U4_12",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T11",
    "difficulty": "L1",
    "prompt": "【單選題】課本中模擬「火山爆發」的趣味實驗，使用了哪組安全家庭材料產生氣體泡沫？",
    "errorHint": "小蘇打粉（碳酸氫鈉）遇白醋（酸）會產生大量二氧化碳氣體，加上洗潔精便形成逼真的火山泡沫噴發！",
    "source": "課題 11",
    "type": "MC",
    "options": [
      {
        "key": "A",
        "text": "小蘇打粉 ＋ 白醋 ＋ 洗潔精"
      },
      {
        "key": "B",
        "text": "食鹽 ＋ 清水 ＋ 沙子"
      },
      {
        "key": "C",
        "text": "麵粉 ＋ 冰塊 ＋ 牛奶"
      },
      {
        "key": "D",
        "text": "砂糖 ＋ 食用油 ＋ 醬油"
      }
    ],
    "answer": "A"
  },
  {
    "id": "LEG-U4_13",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T9",
    "difficulty": "L1",
    "prompt": "【單選題】澳門著名自然奇石景觀「龍爪角、黃金海岸駱駝石、竹灣」位於哪個區域？",
    "errorHint": "路環南岸石景路線包括：龍爪角 → 黃金海岸（駱駝石）→ 竹灣 → 蘆兜灣 → 鄉村馬路 → 譚公廟前地。",
    "source": "課題 9",
    "type": "MC",
    "options": [
      {
        "key": "A",
        "text": "澳門半島北區"
      },
      {
        "key": "B",
        "text": "氹仔中心區"
      },
      {
        "key": "C",
        "text": "路環南岸"
      },
      {
        "key": "D",
        "text": "港珠澳大橋人工島"
      }
    ],
    "answer": "C"
  },
  {
    "id": "LEG-U4_14",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T9",
    "difficulty": "L3",
    "prompt": "【簡答題（動手冊原題）】面對有人在路環石景塗鴉的行為，我們可以用哪些方式保育自然地質景觀？",
    "errorHint": "動手冊課題 9 參考答案重點：反對景點塗鴉、政府「立法規管」、加強「教育」宣傳。",
    "source": "課題 9",
    "type": "SA",
    "keywords": [
      [
        "反對"
      ],
      [
        "塗鴉"
      ],
      [
        "立法"
      ],
      [
        "規管"
      ],
      [
        "教育"
      ],
      [
        "宣傳"
      ],
      [
        "愛護"
      ]
    ],
    "modelAnswer": "1. 堅決反對在自然景點塗鴉或破壞岩石；\n2. 透過政府立法規管與巡查；\n3. 加強公眾與學校的環保保育教育宣傳。"
  },
  {
    "id": "LEG-U4_15",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T10",
    "difficulty": "L2",
    "prompt": "1. 我們生活在地球最外層由岩石組成的 {{地殼}} 上。\n2. 地幔內溫度極高且會流動的 {{岩漿}}，帶動大大小小的 {{板塊}} 移動。\n3. 當政府發出 {{海嘯}} 警告時，我們應遠離岸邊，儘快往 {{高地}} 暫避。",
    "errorHint": "我們在「地殼」生活；地幔「岩漿」流動帶動「板塊」移動；遇「海嘯」絕不可留在海邊或地下室，應立刻往「高地」撤離！",
    "source": "課題 10–11（精選擴充）",
    "type": "FB",
    "answer": [
      "地殼",
      "岩漿",
      "板塊",
      "海嘯",
      "高地"
    ],
    "distractors": [
      "地核",
      "地下室"
    ]
  },
  {
    "id": "LEG-U4_16",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T11",
    "difficulty": "L2",
    "prompt": "【分類題】分辨以下措施分別屬於「地震前」、「地震時」還是「地震後」的適當做法：",
    "errorHint": "地震前重「監測、演習、抗震建築」；地震時重「躲堅固桌下、到空曠處、勿用電梯」；地震後重「醫療救助、糧水物資、臨時安置」。",
    "source": "課題 11（精選擴充）",
    "type": "CL",
    "mode": "classify",
    "categories": [
      "地震前（防災準備）",
      "地震時（緊急避險）",
      "地震後（災後救助）"
    ],
    "items": [
      {
        "text": "利用地震儀監測地殼震動",
        "cat": "地震前（防災準備）"
      },
      {
        "text": "躲在堅固的桌子底下護頭",
        "cat": "地震時（緊急避險）"
      },
      {
        "text": "呼籲人們捐款或捐助食水糧食",
        "cat": "地震後（災後救助）"
      },
      {
        "text": "定期進行防震演習",
        "cat": "地震前（防災準備）"
      },
      {
        "text": "遠離建築物跑到室外空曠處",
        "cat": "地震時（緊急避險）"
      },
      {
        "text": "加強建築物的抗震能力",
        "cat": "地震前（防災準備）"
      },
      {
        "text": "替傷者治療並搭建臨時房屋",
        "cat": "地震後（災後救助）"
      }
    ]
  },
  {
    "id": "LEG-U4_17",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T11",
    "difficulty": "L2",
    "prompt": "【分類題】把以下自然災害對環境與人類造成的影響正確歸類：",
    "errorHint": "地震主要造成地裂、地陷、建築倒塌與道路斷裂；火山爆發則帶來熔岩、火山灰覆蓋農田房屋及有害氣體。",
    "source": "課題 11（精選擴充）",
    "type": "CL",
    "mode": "classify",
    "categories": [
      "地震造成的影響",
      "火山爆發造成的影響"
    ],
    "items": [
      {
        "text": "房屋倒塌與道路斷裂",
        "cat": "地震造成的影響"
      },
      {
        "text": "火山灰覆蓋房屋和農田",
        "cat": "火山爆發造成的影響"
      },
      {
        "text": "噴出的有毒氣體危害呼吸",
        "cat": "火山爆發造成的影響"
      },
      {
        "text": "地面出現裂痕與地陷",
        "cat": "地震造成的影響"
      },
      {
        "text": "熾熱熔岩威脅周邊民居",
        "cat": "火山爆發造成的影響"
      }
    ]
  },
  {
    "id": "LEG-U4_18",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T11",
    "difficulty": "L2",
    "prompt": "【連線配對題】把各項防災措施與它們所起的作用配對起來（右側有 1 個干擾項）：",
    "errorHint": "人類無法阻止天災發生（干擾項），但能透過「監測預報、防災演習、抗震建築、求生錦囊」大幅減少傷亡！",
    "source": "課題 11（精選擴充）",
    "type": "CL",
    "mode": "match",
    "pairs": [
      {
        "left": "使用先進儀器監測與預報災害",
        "right": "提醒人們在災難發生前及早撤離"
      },
      {
        "left": "定期進行防震與避難演習",
        "right": "確保在災難發生時懂得冷靜應對"
      },
      {
        "left": "加強建築物的抗震穩固度",
        "right": "減低房屋倒塌與被瓦礫壓住的危險"
      },
      {
        "left": "定時檢查求生錦囊物品",
        "right": "確保災時有食水、電筒、哨子等合用工具"
      }
    ]
  },
  {
    "id": "LEG-U4_19",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T11",
    "difficulty": "L1",
    "prompt": "【單選題】海底地震引發海嘯的正確先後過程是怎樣的？",
    "errorHint": "因果順序：地幔內熾熱岩漿流動 → 帶動板塊移動碰撞 → 海底地殼猛烈震動（海底地震）→ 海水劇烈升降湧現海嘯巨浪。",
    "source": "課題 11（精選擴充）",
    "type": "MC",
    "options": [
      {
        "key": "A",
        "text": "海上湧現巨浪 → 板塊移動 → 地幔岩漿流動 → 地殼震動"
      },
      {
        "key": "B",
        "text": "地幔岩漿流動 → 板塊移動 → 海底地殼猛烈震動 → 海上湧現強大巨浪"
      },
      {
        "key": "C",
        "text": "板塊移動 → 海上湧現巨浪 → 地幔岩漿流動 → 地殼震動"
      },
      {
        "key": "D",
        "text": "天空暴雨 → 海水結冰 → 板塊移動 → 湧現巨浪"
      }
    ],
    "answer": "B"
  },
  {
    "id": "LEG-U4_20",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T11",
    "difficulty": "L1",
    "prompt": "【單選題】活躍的火山區有爆發風險，為甚麼仍有不少農民選擇定居在火山附近？",
    "errorHint": "火山灰富含礦物質，令周邊土壤非常肥沃有利耕作（另外也有地熱溫泉旅遊資源），因此仍有居民在火山附近定居。",
    "source": "課題 11（精選擴充）",
    "type": "MC",
    "options": [
      {
        "key": "A",
        "text": "因為火山附近終年結冰、氣候涼爽"
      },
      {
        "key": "B",
        "text": "因為火山灰含有豐富的礦物養分，使土壤更肥沃，有助農作物生長"
      },
      {
        "key": "C",
        "text": "因為火山爆發能阻止地震發生"
      },
      {
        "key": "D",
        "text": "因為火山口可以直接取用淡水"
      }
    ],
    "answer": "B"
  },
  {
    "id": "LEG-U4_21",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T11",
    "difficulty": "L2",
    "prompt": "【看圖判斷題】發生地震時，以下哪些是正確的避險應對？（每圖選 ✓ 或 ✗）",
    "errorHint": "地震時應立即躲在堅固桌子下護頭，震動後走樓梯往室外空曠處（✓）；切勿搭升降機，更不應顧著玩手機拍片耽誤逃生（✗）。",
    "source": "課題 11（看圖判斷）",
    "type": "IJ",
    "cards": [
      {
        "caption": "躲在堅固桌子下護頭",
        "ok": true,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#EEF8F4\"/><rect x=\"34\" y=\"34\" width=\"112\" height=\"10\" rx=\"3\" fill=\"#B8834F\" stroke=\"#2A3535\" stroke-width=\"2\"/><rect x=\"42\" y=\"44\" width=\"8\" height=\"44\" fill=\"#B8834F\" stroke=\"#2A3535\" stroke-width=\"2\"/><rect x=\"130\" y=\"44\" width=\"8\" height=\"44\" fill=\"#B8834F\" stroke=\"#2A3535\" stroke-width=\"2\"/><circle cx=\"90\" cy=\"60\" r=\"11\" fill=\"#F9DFC7\" stroke=\"#2A3535\" stroke-width=\"2\"/><path d=\"M74,84 C74,68 106,68 106,84\" fill=\"#2B8A84\"/></svg>"
      },
      {
        "caption": "乘搭升降機迅速下樓",
        "ok": false,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#FCECEB\"/><rect x=\"50\" y=\"16\" width=\"80\" height=\"72\" rx=\"4\" fill=\"#E5E7E9\" stroke=\"#2A3535\" stroke-width=\"2.2\"/><line x1=\"90\" y1=\"16\" x2=\"90\" y2=\"88\" stroke=\"#2A3535\" stroke-width=\"2\"/><polygon points=\"146,38 154,50 138,50\" fill=\"#C84B4B\"/><polygon points=\"146,68 154,56 138,56\" fill=\"#C84B4B\"/><text x=\"90\" y=\"58\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"900\" fill=\"#C84B4B\">電梯</text></svg>"
      },
      {
        "caption": "震動後到室外空曠處",
        "ok": true,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#E8F6F8\"/><rect x=\"0\" y=\"68\" width=\"180\" height=\"32\" fill=\"#A6C89B\"/><circle cx=\"78\" cy=\"48\" r=\"8\" fill=\"#F9DFC7\" stroke=\"#2A3535\" stroke-width=\"1.8\"/><line x1=\"78\" y1=\"56\" x2=\"78\" y2=\"74\" stroke=\"#2B8A84\" stroke-width=\"4\"/><circle cx=\"106\" cy=\"48\" r=\"8\" fill=\"#F9DFC7\" stroke=\"#2A3535\" stroke-width=\"1.8\"/><line x1=\"106\" y1=\"56\" x2=\"106\" y2=\"74\" stroke=\"#E08E45\" stroke-width=\"4\"/><text x=\"90\" y=\"24\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"900\" fill=\"#2E8B57\">室外空曠操場</text></svg>"
      },
      {
        "caption": "忙著拍片發佈上網",
        "ok": false,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#FCECEB\"/><circle cx=\"64\" cy=\"48\" r=\"14\" fill=\"#F9DFC7\" stroke=\"#2A3535\" stroke-width=\"2\"/><rect x=\"98\" y=\"34\" width=\"24\" height=\"40\" rx=\"4\" fill=\"#2A3535\"/><rect x=\"102\" y=\"40\" width=\"16\" height=\"26\" fill=\"#85C1E9\"/><text x=\"148\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"900\" fill=\"#C84B4B\">發帖!</text></svg>"
      }
    ]
  },
  {
    "id": "LEG-U4_22",
    "scope": "core",
    "grade": "P5",
    "term": 1,
    "period": 2,
    "unit": "U4",
    "topic": "T11",
    "difficulty": "L2",
    "prompt": "【看圖判斷題】以下哪些自然災害是由「地殼板塊移動」引發的？（每圖選 ✓ 或 ✗）",
    "errorHint": "地震、火山爆發與海嘯（海底地震引發）都與地殼板塊移動有關（✓）；旱災屬於氣象氣候災害，與板塊移動無關（✗）。",
    "source": "課題 11（看圖判斷）",
    "type": "IJ",
    "cards": [
      {
        "caption": "地震與地面斷裂",
        "ok": true,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#FAF5EA\"/><path d=\"M10,56 L78,56 L72,72 L86,90 L10,90 Z\" fill=\"#C8B08A\" stroke=\"#2A3535\" stroke-width=\"2\"/><path d=\"M170,56 L98,56 L92,72 L106,90 L170,90 Z\" fill=\"#C8B08A\" stroke=\"#2A3535\" stroke-width=\"2\"/><path d=\"M84,52 L80,72 L94,92\" stroke=\"#C84B4B\" stroke-width=\"3\" fill=\"none\"/></svg>"
      },
      {
        "caption": "火山爆發",
        "ok": true,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#FFF3EE\"/><path d=\"M30,88 L76,34 L104,34 L150,88 Z\" fill=\"#A67C52\" stroke=\"#2A3535\" stroke-width=\"2\"/><path d=\"M84,34 Q90,14 96,34\" fill=\"#E74C3C\"/><circle cx=\"78\" cy=\"18\" r=\"8\" fill=\"#D5D8DC\"/><circle cx=\"102\" cy=\"18\" r=\"9\" fill=\"#D5D8DC\"/></svg>"
      },
      {
        "caption": "海底地震引發海嘯",
        "ok": true,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#E3F2FA\"/><path d=\"M12,84 C34,20 96,12 108,42 C82,36 74,62 110,72 L168,72 L168,90 L12,90 Z\" fill=\"#3498DB\" stroke=\"#2A3535\" stroke-width=\"2\"/><rect x=\"132\" y=\"54\" width=\"22\" height=\"18\" fill=\"#F3E5C0\" stroke=\"#2A3535\" stroke-width=\"1.6\"/></svg>"
      },
      {
        "caption": "酷熱少雨導致旱災",
        "ok": false,
        "svg": "<svg viewBox=\"0 0 180 100\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"180\" height=\"100\" rx=\"10\" fill=\"#FFF8E1\"/><circle cx=\"136\" cy=\"26\" r=\"14\" fill=\"#F39C12\"/><rect x=\"0\" y=\"64\" width=\"180\" height=\"36\" fill=\"#D7B377\"/><path d=\"M30,68 L50,82 L72,72 M100,70 L124,84 L148,74\" stroke=\"#7E5B3A\" stroke-width=\"2\" fill=\"none\"/></svg>"
      }
    ]
  }
];

  global.GS_LEGACY_BANK = GS_LEGACY_BANK;
})(typeof window !== 'undefined' ? window : globalThis);
