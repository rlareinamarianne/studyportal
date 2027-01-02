/* 數學科六年級下學期題庫 — data/math_p6b.js
 * 說明：精選自香港《新思維》教師版題庫並經逐題驗算，高頻幾何題以輕量 SVG 重繪。
 */
(function (global) {
  'use strict';

  const MATH_P6B_META = {
  "grade": "P6",
  "term": 2,
  "label": "六年級下學期",
  "coreUnits": [
    {
      "id": "P6B-U1",
      "grade": "P6",
      "term": 2,
      "period": 1,
      "title": "單元一：百分數的應用",
      "topics": [
        {
          "id": "P6B-L1",
          "title": "佔比、折扣與增減百分數"
        }
      ]
    },
    {
      "id": "P6B-U2",
      "grade": "P6",
      "term": 2,
      "period": 1,
      "title": "單元二：簡易方程（分數與百分數）",
      "topics": [
        {
          "id": "P6B-L2",
          "title": "含分數、小數與百分數的方程"
        }
      ]
    },
    {
      "id": "P6B-U3",
      "grade": "P6",
      "term": 2,
      "period": 1,
      "title": "單元三：時間與速率",
      "topics": [
        {
          "id": "P6B-L3",
          "title": "時間換算、平均速率與行程"
        }
      ]
    },
    {
      "id": "P6B-U4",
      "grade": "P6",
      "term": 2,
      "period": 2,
      "title": "單元四：圓周與圓面積",
      "topics": [
        {
          "id": "P6B-L4",
          "title": "圓周率、圓周及圓面積計算"
        }
      ]
    },
    {
      "id": "P6B-U5",
      "grade": "P6",
      "term": 2,
      "period": 2,
      "title": "單元五：角和度",
      "topics": [
        {
          "id": "P6B-L5",
          "title": "角的分類與角度計算"
        }
      ]
    }
  ]
};

  const MATH_P6B_BANK = [
  {
    "id": "M6B-U1-01",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L1",
    "unitLabel": "%",
    "prompt": "媽媽買了雞蛋 20 隻，不小心摔破了其中 3 隻。摔破了的雞蛋佔全部雞蛋的百分之幾？",
    "answer": "15",
    "aliases": [
      "15%"
    ],
    "errorHint": "3 ÷ 20 × 100% = 15%。",
    "source": "香港《新思維》P6B 百分數的應用 #1-1",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-02",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L1",
    "unitLabel": "%",
    "prompt": "子晴收集了明信片 5 張，其中 4 張是香港景色。香港景色明信片佔全部的百分之幾？",
    "answer": "80",
    "aliases": [
      "80%"
    ],
    "errorHint": "4 ÷ 5 × 100% = 80%。",
    "source": "香港《新思維》P6B 百分數的應用 #1-2",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-03",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L1",
    "unitLabel": "%",
    "prompt": "高高公司有員工 80 個，其中男員工有 48 個。男員工佔全部員工的百分之幾？",
    "answer": "60",
    "aliases": [
      "60%"
    ],
    "errorHint": "48 ÷ 80 × 100% = 60%。",
    "source": "香港《新思維》P6B 百分數的應用 #1-3",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-04",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L2",
    "unitLabel": "%",
    "prompt": "一袋糖果有 150 粒，其中檸檬糖有 39 粒，牛奶糖有 45 粒。檸檬糖佔全部糖果的百分之幾？",
    "answer": "26",
    "aliases": [
      "26%"
    ],
    "errorHint": "39 ÷ 150 × 100% = 26%。",
    "source": "香港《新思維》P6B 百分數的應用 #1-4",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-05",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L1",
    "unitLabel": "%",
    "prompt": "廚師包了餃子 60 隻，其中豬肉餃 18 隻，牛肉餃 12 隻。牛肉餃佔全部餃子的百分之幾？",
    "answer": "20",
    "aliases": [
      "20%"
    ],
    "errorHint": "12 ÷ 60 × 100% = 20%。",
    "source": "香港《新思維》P6B 百分數的應用 #1-5",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-06",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L2",
    "unitLabel": "%",
    "prompt": "家中有水果 15 個，其中桃有 4 個，梨有 2 個。桃和梨共佔全部水果的百分之幾？",
    "answer": "40",
    "aliases": [
      "40%"
    ],
    "errorHint": "(4 + 2) ÷ 15 × 100% = 6 ÷ 15 × 100% = 40%。",
    "source": "香港《新思維》P6B 百分數的應用 #1-6",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-07",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L2",
    "unitLabel": "%",
    "prompt": "壽司拼盤有三文魚壽司 32 件和鰻魚壽司 18 件。鰻魚壽司佔全部壽司的百分之幾？",
    "answer": "36",
    "aliases": [
      "36%"
    ],
    "errorHint": "全部共 32 + 18 = 50 件；18 ÷ 50 × 100% = 36%。",
    "source": "香港《新思維》P6B 百分數的應用",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-08",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L2",
    "unitLabel": "%",
    "prompt": "一箱即食麪中，牛肉味佔 10%，沙嗲味佔 30%，餘下的是咖哩味。牛肉味和咖哩味共佔全部的百分之幾？",
    "answer": "70",
    "aliases": [
      "70%"
    ],
    "errorHint": "咖哩味佔 100% − 10% − 30% = 60%，加牛肉味共 10% + 60% = 70%（或 100% − 30% = 70%）。",
    "source": "香港《新思維》P6B 百分數的應用",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-09",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L1",
    "unitLabel": "%",
    "prompt": "志健的零用錢比潔儀的少 28%。志健的零用錢是潔儀的百分之幾？",
    "answer": "72",
    "aliases": [
      "72%"
    ],
    "errorHint": "100% − 28% = 72%。",
    "source": "香港《新思維》P6B 百分數的應用",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-10",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L1",
    "unitLabel": "元",
    "prompt": "爸爸在網上訂購書櫃需付 2500 元，其中 5% 是運費。爸爸需付運費多少元？",
    "answer": "125",
    "aliases": [
      "125元"
    ],
    "errorHint": "2500 × 5% = 2500 × 0.05 = 125 元。",
    "source": "香港《新思維》P6B 百分數的應用",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-11",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L2",
    "unitLabel": "元",
    "prompt": "林小姐捐給愛牛基金 2500 元，捐給兔兔協會的款項是愛牛基金的 110%。她捐給兔兔協會多少元？",
    "answer": "2750",
    "aliases": [
      "2750元"
    ],
    "errorHint": "2500 × 110% = 2500 × 1.1 = 2750 元。",
    "source": "香港《新思維》P6B 百分數的應用",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-12",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L2",
    "unitLabel": "厘米",
    "prompt": "子樂高 140 厘米，迪朗比子樂矮 5%。迪朗的身高是多少厘米？",
    "answer": "133",
    "aliases": [
      "133厘米"
    ],
    "errorHint": "140 × (1 − 5%) = 140 × 0.95 = 133 厘米。",
    "source": "香港《新思維》P6B 百分數的應用",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-13",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L2",
    "unitLabel": "元",
    "prompt": "智能電話原價 5700 元，現減價 10% 出售，現售多少元？",
    "answer": "5130",
    "aliases": [
      "5130元"
    ],
    "errorHint": "5700 × (1 − 10%) = 5700 × 0.9 = 5130 元。",
    "source": "香港《新思維》P6B 百分數的應用 #3-1",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-14",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L2",
    "unitLabel": "元",
    "prompt": "侍應原來時薪 80 元，現加薪 5%，現在的時薪是多少元？",
    "answer": "84",
    "aliases": [
      "84元"
    ],
    "errorHint": "80 × (1 + 5%) = 80 × 1.05 = 84 元。",
    "source": "香港《新思維》P6B 百分數的應用 #3-2",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-15",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L2",
    "unitLabel": "張",
    "prompt": "浩森有手工紙 15 張，詠雪的手工紙比浩森多 20%。詠雪有手工紙多少張？",
    "answer": "18",
    "aliases": [
      "18張"
    ],
    "errorHint": "15 × (1 + 20%) = 15 × 1.2 = 18 張。",
    "source": "香港《新思維》P6B 百分數的應用 #3-3",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-16",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L2",
    "unitLabel": "份",
    "prompt": "便利店上午售出三文治 45 份，下午銷量下降了 40%。便利店下午售出三文治多少份？",
    "answer": "27",
    "aliases": [
      "27份"
    ],
    "errorHint": "45 × (1 − 40%) = 45 × 0.6 = 27 份。",
    "source": "香港《新思維》P6B 百分數的應用 #3-4",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-17",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L2",
    "unitLabel": "張",
    "prompt": "文軒有長方形書簽 25 張，正方形書簽比長方形書簽少 60%。文軒有正方形書簽多少張？",
    "answer": "10",
    "aliases": [
      "10張"
    ],
    "errorHint": "25 × (1 − 60%) = 25 × 0.4 = 10 張。",
    "source": "香港《新思維》P6B 百分數的應用 #3-5",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U1-18",
    "unit": "P6B-U1",
    "topic": "P6B-L1",
    "type": "WP",
    "diff": "L3",
    "unitLabel": "人",
    "prompt": "博物館星期四有遊客 800 人，星期五比星期四少 16%，星期六比星期五多 50%。星期六有遊客多少人？",
    "answer": "1008",
    "aliases": [
      "1008人"
    ],
    "errorHint": "星期五 = 800 × 84% = 672 人；星期六 = 672 × 150% = 1008 人。",
    "source": "香港《新思維》P6B 百分數的應用 #3-6",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-01",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "EQ",
    "diff": "L2",
    "prompt": "解方程：[[6/7]]y = [[9/14]]，y = ？",
    "answer": "3/4",
    "errorHint": "y = [[9/14]] ÷ [[6/7]] = [[9/14]] × [[7/6]] = [[3/4]]。",
    "source": "香港《新思維》P6B 簡易方程 #1-48",
    "aliases": [
      "y=3/4"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-02",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "EQ",
    "diff": "L2",
    "prompt": "解方程：1[[2/3]]b = 4[[4/9]]，b = ？",
    "answer": "2 2/3",
    "errorHint": "[[5/3]]b = [[40/9]] → b = [[40/9]] × [[3/5]] = [[8/3]] = 2[[2/3]]。",
    "source": "香港《新思維》P6B 簡易方程 #1-49",
    "aliases": [
      "8/3",
      "b=2 2/3",
      "b=8/3"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-03",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "EQ",
    "diff": "L2",
    "prompt": "解方程：2 + [[4/9]]L = 3[[5/9]]，L = ？",
    "answer": "3 1/2",
    "errorHint": "[[4/9]]L = 1[[5/9]] = [[14/9]] → L = [[14/9]] × [[9/4]] = [[7/2]] = 3[[1/2]]。",
    "source": "香港《新思維》P6B 簡易方程 #1-50",
    "aliases": [
      "7/2",
      "3.5",
      "L=3.5"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-04",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "EQ",
    "diff": "L2",
    "prompt": "解方程：4b + 2[[1/3]] = 5，b = ？",
    "answer": "2/3",
    "errorHint": "4b = 5 − 2[[1/3]] = 2[[2/3]] = [[8/3]] → b = [[8/3]] ÷ 4 = [[2/3]]。",
    "source": "香港《新思維》P6B 簡易方程 #1-51",
    "aliases": [
      "b=2/3"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-05",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "EQ",
    "diff": "L2",
    "prompt": "解方程：[[D/6]] + 5 = 7[[1/3]]，D = ？",
    "answer": "14",
    "errorHint": "[[D/6]] = 2[[1/3]] = [[7/3]] → D = [[7/3]] × 6 = 14。",
    "source": "香港《新思維》P6B 簡易方程 #1-52",
    "aliases": [
      "D=14"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-06",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "EQ",
    "diff": "L3",
    "prompt": "解方程：[[3/4]]F + 6 = 7[[1/6]]，F = ？",
    "answer": "1 5/9",
    "errorHint": "[[3/4]]F = 1[[1/6]] = [[7/6]] → F = [[7/6]] × [[4/3]] = [[14/9]] = 1[[5/9]]。",
    "source": "香港《新思維》P6B 簡易方程 #1-53",
    "aliases": [
      "14/9",
      "F=14/9"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-07",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "EQ",
    "diff": "L3",
    "prompt": "解方程：[[4/5]]e − 1[[1/4]] = [[17/20]]，e = ？",
    "answer": "2 5/8",
    "errorHint": "[[4/5]]e = [[17/20]] + 1[[5/20]] = 2[[2/20]] = [[21/10]] → e = [[21/10]] × [[5/4]] = [[21/8]] = 2[[5/8]]。",
    "source": "香港《新思維》P6B 簡易方程 #1-54",
    "aliases": [
      "21/8",
      "2.625"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-08",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "EQ",
    "diff": "L2",
    "prompt": "解方程：5.4 + 3Q = 9.3，Q = ？",
    "answer": "1.3",
    "errorHint": "3Q = 9.3 − 5.4 = 3.9 → Q = 1.3。",
    "source": "香港《新思維》P6B 簡易方程 #1-55",
    "aliases": [
      "Q=1.3"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-09",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "EQ",
    "diff": "L2",
    "prompt": "解方程：6p − 1.2 = 13.2，p = ？",
    "answer": "2.4",
    "errorHint": "6p = 14.4 → p = 2.4。",
    "source": "香港《新思維》P6B 簡易方程",
    "aliases": [
      "p=2.4"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-10",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "EQ",
    "diff": "L2",
    "prompt": "解方程：48% B + 26 = 50，B = ？",
    "answer": "50",
    "errorHint": "0.48B = 24 → B = 24 ÷ 0.48 = 50。",
    "source": "香港《新思維》P6B 簡易方程",
    "aliases": [
      "B=50"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-11",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "EQ",
    "diff": "L2",
    "prompt": "解方程：15(4 + y) = 240，y = ？",
    "answer": "12",
    "errorHint": "4 + y = 240 ÷ 15 = 16 → y = 12。",
    "source": "香港《新思維》P6B 簡易方程",
    "aliases": [
      "y=12"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-12",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "EQ",
    "diff": "L2",
    "prompt": "解方程：0.9(p − 15) = 21.6，p = ？",
    "answer": "39",
    "errorHint": "p − 15 = 21.6 ÷ 0.9 = 24 → p = 39。",
    "source": "香港《新思維》P6B 簡易方程",
    "aliases": [
      "p=39"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-13",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "EQ",
    "diff": "L2",
    "prompt": "解方程：30Z − 25Z = 4[[1/6]]，Z = ？",
    "answer": "5/6",
    "errorHint": "5Z = [[25/6]] → Z = [[5/6]]。",
    "source": "香港《新思維》P6B 簡易方程",
    "aliases": [
      "Z=5/6"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-14",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "WP",
    "diff": "L2",
    "prompt": "某數的 [[5/9]] 加 7 的結果是 17。用解方程的方法，求該數。",
    "answer": "18",
    "errorHint": "[[5/9]]y + 7 = 17 → [[5/9]]y = 10 → y = 10 × [[9/5]] = 18。",
    "source": "香港《新思維》P6B 簡易方程應用",
    "aliases": [
      "y=18"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-15",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "WP",
    "diff": "L3",
    "prompt": "7 加某數的 30% 的結果是 16。用解方程的方法，求該數。",
    "answer": "30",
    "errorHint": "7 + 0.3y = 16 → 0.3y = 9 → y = 30。",
    "source": "香港《新思維》P6B 簡易方程應用 #3-12",
    "aliases": [
      "y=30"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U2-16",
    "unit": "P6B-U2",
    "topic": "P6B-L2",
    "type": "WP",
    "diff": "L3",
    "prompt": "巴士上有乘客若干人，其中小童佔 12%，長者佔 16%。如果小童和長者共有 14 人，巴士上共有乘客多少人？",
    "answer": "50",
    "errorHint": "設共有 y 人：(12% + 16%)y = 14 → 0.28y = 14 → y = 50 人。",
    "source": "香港《新思維》P6B 簡易方程應用 #3-26",
    "unitLabel": "人",
    "aliases": [
      "50人",
      "y=50"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-01",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "CAL",
    "diff": "L1",
    "prompt": "時間換算：0.6 小時 = ____ 分鐘。",
    "answer": "36",
    "errorHint": "0.6 × 60 = 36 分鐘。",
    "source": "香港《新思維》P6B 速率 #1-3",
    "unitLabel": "分鐘",
    "aliases": [
      "36分鐘"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-02",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "CAL",
    "diff": "L1",
    "prompt": "時間換算：6.5 小時 = ____ 分鐘。",
    "answer": "390",
    "errorHint": "6.5 × 60 = 390 分鐘。",
    "source": "香港《新思維》P6B 速率 #1-4",
    "unitLabel": "分鐘",
    "aliases": [
      "390分鐘"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-03",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "CAL",
    "diff": "L1",
    "prompt": "時間換算：[[7/10]] 小時 = ____ 分鐘。",
    "answer": "42",
    "errorHint": "[[7/10]] × 60 = 42 分鐘。",
    "source": "香港《新思維》P6B 速率 #1-5",
    "unitLabel": "分鐘",
    "aliases": [
      "42分鐘"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-04",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "CAL",
    "diff": "L1",
    "prompt": "時間換算：1[[1/3]] 小時 = ____ 分鐘。",
    "answer": "80",
    "errorHint": "1 小時 = 60 分，[[1/3]] 小時 = 20 分，共 80 分鐘。",
    "source": "香港《新思維》P6B 速率 #1-6",
    "unitLabel": "分鐘",
    "aliases": [
      "80分鐘"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-05",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "DEC",
    "diff": "L2",
    "prompt": "爸爸在餐廳逗留了 48 分鐘，即逗留了多少小時？（以小數表示）",
    "answer": "0.8",
    "errorHint": "48 ÷ 60 = 0.8 小時。",
    "source": "香港《新思維》P6B 速率 #1-53",
    "unitLabel": "小時",
    "aliases": [
      "0.8小時"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-06",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "FR",
    "diff": "L2",
    "prompt": "妹妹做功課用了 35 分鐘，即用了多少小時？（以最簡分數表示）",
    "answer": "7/12",
    "errorHint": "35 ÷ 60 = [[35/60]] = [[7/12]] 小時。",
    "source": "香港《新思維》P6B 速率 #1-54",
    "unitLabel": "小時",
    "aliases": [
      "7/12小時"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-07",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "DEC",
    "diff": "L1",
    "prompt": "小巴由甲地駛到乙地，全程需時 1 小時 15 分鐘，即需時多少小時？（以小數表示）",
    "answer": "1.25",
    "errorHint": "15 ÷ 60 = 0.25，共 1.25 小時。",
    "source": "香港《新思維》P6B 速率 #1-55",
    "unitLabel": "小時",
    "aliases": [
      "1.25小時"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-08",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "FR",
    "diff": "L2",
    "prompt": "電影片長 1 小時 40 分鐘，即長多少小時？（以最簡分數表示）",
    "answer": "1 2/3",
    "errorHint": "40 ÷ 60 = [[2/3]]，共 1[[2/3]] 小時。",
    "source": "香港《新思維》P6B 速率 #1-56",
    "unitLabel": "小時",
    "aliases": [
      "5/3",
      "1 2/3小時"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-09",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "DEC",
    "diff": "L2",
    "prompt": "洪小姐用了 276 秒加熱午餐，即用了多少分鐘？（以小數表示）",
    "answer": "4.6",
    "errorHint": "276 ÷ 60 = 4.6 分鐘。",
    "source": "香港《新思維》P6B 速率 #1-57",
    "unitLabel": "分鐘",
    "aliases": [
      "4.6分鐘"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-10",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "DEC",
    "diff": "L2",
    "prompt": "家行用了 6 分鐘 24 秒走到課室，即用了多少分鐘？（以小數表示）",
    "answer": "6.4",
    "errorHint": "24 ÷ 60 = 0.4，共 6.4 分鐘。",
    "source": "香港《新思維》P6B 速率 #1-59",
    "unitLabel": "分鐘",
    "aliases": [
      "6.4分鐘"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-11",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "MC",
    "diff": "L1",
    "prompt": "現在的時間是上午 10 時 37 分。4 小時 7 分鐘後，時間是？",
    "answer": "C",
    "errorHint": "10:37 + 4:07 = 14:44，即下午 2 時 44 分。",
    "source": "香港《新思維》P6B 速率 #1-80",
    "options": [
      "A. 上午 2 時 44 分",
      "B. 下午 2 時 30 分",
      "C. 下午 2 時 44 分",
      "D. 下午 4 時 44 分"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-12",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "MC",
    "diff": "L2",
    "prompt": "嘉晴在下午 2 時 10 分到達社區中心，逗留 2[[3/4]] 小時後離開，她在甚麼時間離開？",
    "answer": "D",
    "errorHint": "2[[3/4]] 小時 = 2 小時 45 分鐘；2:10 + 2:45 = 下午 4 時 55 分。",
    "source": "香港《新思維》P6B 速率 #1-85",
    "options": [
      "A. 下午 3 時 45 分",
      "B. 下午 3 時 55 分",
      "C. 下午 4 時 45 分",
      "D. 下午 4 時 55 分"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-13",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "MC",
    "diff": "L2",
    "prompt": "王伯伯和李婆婆步行了 0.5 公里，王伯伯用了 366 秒，李婆婆用了 6 分鐘。以下哪項描述正確？",
    "answer": "B",
    "errorHint": "6 分鐘 = 360 秒 < 366 秒；相同距離下用時越長，平均速率越低。",
    "source": "香港《新思維》P6B 速率",
    "options": [
      "A. 王伯伯平均速率較高",
      "B. 王伯伯平均速率較低",
      "C. 兩人平均速率相同",
      "D. 無法比較"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-14",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "WP",
    "diff": "L3",
    "prompt": "陳先生騎單車由甲地往乙地，全程長 9.75 公里。他在上午 11 時 40 分出發，下午 12 時 25 分到達。他騎單車的平均速率是多少公里每小時？",
    "answer": "13",
    "errorHint": "用時 45 分鐘 = 0.75 小時；平均速率 = 9.75 ÷ 0.75 = 13 km/h。",
    "source": "香港《新思維》P6B 速率應用",
    "unitLabel": "km/h",
    "aliases": [
      "13km/h"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-15",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "WP",
    "diff": "L1",
    "prompt": "嘉敏以 3.4 米每秒的平均速率跑了 150 秒，她共跑了多少米？",
    "answer": "510",
    "errorHint": "距離 = 速率 × 時間 = 3.4 × 150 = 510 米。",
    "source": "香港《新思維》P6B 速率應用",
    "unitLabel": "米",
    "aliases": [
      "510米"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-16",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "WP",
    "diff": "L2",
    "prompt": "救護車以平均速率 50 公里每小時行駛了 12.5 公里，需時多少小時？",
    "answer": "0.25",
    "errorHint": "時間 = 距離 ÷ 速率 = 12.5 ÷ 50 = 0.25 小時。",
    "source": "香港《新思維》P6B 速率應用",
    "unitLabel": "小時",
    "aliases": [
      "0.25小時"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-17",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "WP",
    "diff": "L2",
    "prompt": "一輛私家車在 1.5 小時內行駛了 108 公里，它的平均速率是多少公里每小時？",
    "answer": "72",
    "errorHint": "平均速率 = 108 ÷ 1.5 = 72 km/h。",
    "source": "香港《新思維》P6B 速率應用",
    "unitLabel": "km/h",
    "aliases": [
      "72km/h"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U3-18",
    "unit": "P6B-U3",
    "topic": "P6B-L3",
    "type": "MC",
    "diff": "L2",
    "prompt": "四名同學完成同一題數學題的時間：諾希 1.8 分鐘、依琳 100 秒、浩宇 90 秒、芷悠 2 分鐘。誰用時最短？",
    "answer": "C",
    "errorHint": "1.8 分=108 秒、100 秒、90 秒、2 分=120 秒，浩宇（90 秒）最短。",
    "source": "香港《新思維》P6B 速率 #1-77",
    "options": [
      "A. 諾希",
      "B. 依琳",
      "C. 浩宇",
      "D. 芷悠"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-01",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "GEO",
    "diff": "L1",
    "prompt": "「圓周 ÷ 直徑」的商約是多少多一些？（以整數作答）",
    "answer": "3",
    "errorHint": "圓周率 π ≈ 3.14，即圓周約是直徑的 3 倍多一些。",
    "source": "香港《新思維》P6B 圓周 #1-1",
    "aliases": [],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-02",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "GEO",
    "diff": "L1",
    "prompt": "「圓周 ÷ 半徑」的商約是多少多一些？（以整數作答）",
    "answer": "6",
    "errorHint": "圓周 = 2πr ≈ 6.28r，約是半徑的 6 倍多一些。",
    "source": "香港《新思維》P6B 圓周 #1-2",
    "aliases": [],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-03",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "MC",
    "diff": "L1",
    "prompt": "明思在紙上畫了一個圓，以下哪項描述是正確的？",
    "answer": "D",
    "errorHint": "直徑是半徑的 2 倍，圓周約是直徑的 3.14 倍（約 3 倍）。",
    "source": "香港《新思維》P6B 圓周 #1-58",
    "options": [
      "A. 直徑約是半徑的一半",
      "B. 圓周約是直徑的一半",
      "C. 直徑約是半徑的 3 倍",
      "D. 圓周約是直徑的 3 倍"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-04",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "MC",
    "diff": "L1",
    "prompt": "關於圓周率與圓周，以下哪項是正確的？",
    "answer": "C",
    "errorHint": "圓周率 π 對所有圓都相同（固定常數），但直徑越長，圓周就越長。",
    "source": "香港《新思維》P6B 圓周 #1-59",
    "options": [
      "A. 直徑越長，圓周率越大",
      "B. 直徑越短，圓周率越大",
      "C. 直徑越長，圓周越長",
      "D. 直徑越短，圓周越長"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-05",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "GEO",
    "diff": "L2",
    "prompt": "一塊圓形隔熱墊的直徑是 20 cm，它的面積是多少 cm²？（取 π = 3.14）",
    "answer": "314",
    "errorHint": "半徑 = 20 ÷ 2 = 10 cm；面積 = 3.14 × 10 × 10 = 314 cm²。",
    "source": "香港《新思維》P6B 圓面積 #0-9",
    "unitLabel": "cm²",
    "aliases": [
      "314cm²"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-06",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "GEO",
    "diff": "L2",
    "prompt": "一個圓的直徑是 40 m，它的面積是多少 m²？（取 π = 3.14）",
    "answer": "1256",
    "errorHint": "半徑 = 20 m；面積 = 3.14 × 20 × 20 = 1256 m²。",
    "source": "香港《新思維》P6B 圓面積 #0-11",
    "unitLabel": "m²",
    "aliases": [
      "1256m²"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-07",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "GEO",
    "diff": "L2",
    "prompt": "一個圓的直徑是 56 米，它的面積是多少平方米？（取 π = [[22/7]]）",
    "answer": "2464",
    "errorHint": "半徑 = 28 米；面積 = [[22/7]] × 28 × 28 = 22 × 4 × 28 = 2464 平方米。",
    "source": "香港《新思維》P6B 圓面積 #0-12",
    "unitLabel": "m²",
    "aliases": [
      "2464m²"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-08",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "GEO",
    "diff": "L2",
    "prompt": "一個圓的半徑是 30 cm，它的周界是多少 cm？（取 π = 3.14）",
    "answer": "188.4",
    "errorHint": "圓周 = 2 × 3.14 × 30 = 188.4 cm。",
    "source": "香港《新思維》P6B 圓面積 #0-13a",
    "unitLabel": "cm",
    "aliases": [
      "188.4cm"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-09",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "GEO",
    "diff": "L2",
    "prompt": "一個圓的半徑是 30 cm，它的面積是多少 cm²？（取 π = 3.14）",
    "answer": "2826",
    "errorHint": "面積 = 3.14 × 30 × 30 = 2826 cm²。",
    "source": "香港《新思維》P6B 圓面積 #0-13b",
    "unitLabel": "cm²",
    "aliases": [
      "2826cm²"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-10",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "GEO",
    "diff": "L2",
    "prompt": "一個圓的半徑是 35 m，它的周界是多少 m？（取 π = [[22/7]]）",
    "answer": "220",
    "errorHint": "圓周 = 2 × [[22/7]] × 35 = 220 m。",
    "source": "香港《新思維》P6B 圓面積 #0-14a",
    "unitLabel": "m",
    "aliases": [
      "220m"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-11",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "GEO",
    "diff": "L2",
    "prompt": "一個圓的半徑是 35 m，它的面積是多少 m²？（取 π = [[22/7]]）",
    "answer": "3850",
    "errorHint": "面積 = [[22/7]] × 35 × 35 = 22 × 5 × 35 = 3850 m²。",
    "source": "香港《新思維》P6B 圓面積 #0-14b",
    "unitLabel": "m²",
    "aliases": [
      "3850m²"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-12",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "GEO",
    "diff": "L2",
    "prompt": "四個圓 P、Q、R、S 的半徑分別是 5 cm、6 cm、3 cm、8 cm，最大的圓的面積是多少 cm²？（取 π = 3.14）",
    "answer": "200.96",
    "errorHint": "最大半徑是 8 cm；面積 = 3.14 × 8 × 8 = 200.96 cm²。",
    "source": "香港《新思維》P6B 圓面積 #0-44",
    "unitLabel": "cm²",
    "aliases": [
      "200.96cm²"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-13",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "GEO",
    "diff": "L1",
    "prompt": "看圖：這個圓的直徑是 10 cm，它的圓周是多少 cm？（取 π = 3.14）",
    "answer": "31.4",
    "errorHint": "圓周 = 直徑 × π = 10 × 3.14 = 31.4 cm。",
    "source": "香港《新思維》P6B 圓周（SVG 重繪）",
    "unitLabel": "cm",
    "aliases": [
      "31.4cm"
    ],
    "svgHtml": "<svg width=\"260\" height=\"136\" viewBox=\"0 0 260 136\"><circle cx=\"130\" cy=\"68\" r=\"55\" fill=\"#e0ecf5\" stroke=\"#335c81\" stroke-width=\"2.4\"/><line x1=\"75\" y1=\"68\" x2=\"185\" y2=\"68\" stroke=\"#b43c32\" stroke-width=\"2.2\"/><circle cx=\"130\" cy=\"68\" r=\"3.2\" fill=\"#23415c\"/><text x=\"122\" y=\"83\" font-size=\"12\" fill=\"#23415c\" font-weight=\"700\">O</text><text x=\"130\" y=\"60\" text-anchor=\"middle\" font-size=\"13\" fill=\"#b43c32\" font-weight=\"700\">10 cm</text></svg>",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-14",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "GEO",
    "diff": "L1",
    "prompt": "看圖：這個圓的半徑是 7 cm，它的圓周是多少 cm？（取 π = [[22/7]]）",
    "answer": "44",
    "errorHint": "直徑 = 14 cm，圓周 = 14 × [[22/7]] = 44 cm。",
    "source": "香港《新思維》P6B 圓周（SVG 重繪）",
    "unitLabel": "cm",
    "aliases": [
      "44cm"
    ],
    "svgHtml": "<svg width=\"260\" height=\"136\" viewBox=\"0 0 260 136\"><circle cx=\"130\" cy=\"68\" r=\"55\" fill=\"#e0ecf5\" stroke=\"#335c81\" stroke-width=\"2.4\"/><line x1=\"130\" y1=\"68\" x2=\"185\" y2=\"68\" stroke=\"#b43c32\" stroke-width=\"2.2\"/><circle cx=\"130\" cy=\"68\" r=\"3.2\" fill=\"#23415c\"/><text x=\"122\" y=\"83\" font-size=\"12\" fill=\"#23415c\" font-weight=\"700\">O</text><text x=\"158\" y=\"60\" text-anchor=\"middle\" font-size=\"13\" fill=\"#b43c32\" font-weight=\"700\">7 cm</text></svg>",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-15",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "GEO",
    "diff": "L2",
    "prompt": "看圖：這個圓的半徑是 7 cm，它的面積是多少 cm²？（取 π = [[22/7]]）",
    "answer": "154",
    "errorHint": "面積 = [[22/7]] × 7 × 7 = 154 cm²。",
    "source": "香港《新思維》P6B 圓面積（SVG 重繪）",
    "unitLabel": "cm²",
    "aliases": [
      "154cm²"
    ],
    "svgHtml": "<svg width=\"260\" height=\"136\" viewBox=\"0 0 260 136\"><circle cx=\"130\" cy=\"68\" r=\"55\" fill=\"#e0ecf5\" stroke=\"#335c81\" stroke-width=\"2.4\"/><line x1=\"130\" y1=\"68\" x2=\"185\" y2=\"68\" stroke=\"#b43c32\" stroke-width=\"2.2\"/><circle cx=\"130\" cy=\"68\" r=\"3.2\" fill=\"#23415c\"/><text x=\"122\" y=\"83\" font-size=\"12\" fill=\"#23415c\" font-weight=\"700\">O</text><text x=\"158\" y=\"60\" text-anchor=\"middle\" font-size=\"13\" fill=\"#b43c32\" font-weight=\"700\">7 cm</text></svg>",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U4-16",
    "unit": "P6B-U4",
    "topic": "P6B-L4",
    "type": "GEO",
    "diff": "L2",
    "prompt": "看圖：這個圓的直徑是 12 m，它的面積是多少 m²？（取 π = 3.14）",
    "answer": "113.04",
    "errorHint": "半徑 = 6 m，面積 = 3.14 × 6 × 6 = 113.04 m²。",
    "source": "香港《新思維》P6B 圓面積（SVG 重繪）",
    "unitLabel": "m²",
    "aliases": [
      "113.04m²"
    ],
    "svgHtml": "<svg width=\"260\" height=\"136\" viewBox=\"0 0 260 136\"><circle cx=\"130\" cy=\"68\" r=\"55\" fill=\"#e0ecf5\" stroke=\"#335c81\" stroke-width=\"2.4\"/><line x1=\"75\" y1=\"68\" x2=\"185\" y2=\"68\" stroke=\"#b43c32\" stroke-width=\"2.2\"/><circle cx=\"130\" cy=\"68\" r=\"3.2\" fill=\"#23415c\"/><text x=\"122\" y=\"83\" font-size=\"12\" fill=\"#23415c\" font-weight=\"700\">O</text><text x=\"130\" y=\"60\" text-anchor=\"middle\" font-size=\"13\" fill=\"#b43c32\" font-weight=\"700\">12 m</text></svg>",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U5-01",
    "unit": "P6B-U5",
    "topic": "P6B-L5",
    "type": "MC",
    "diff": "L1",
    "prompt": "∠p = 120°，它屬於哪一種角？",
    "answer": "B",
    "errorHint": "大於 90° 且小於 180° 的角是鈍角。",
    "source": "香港《新思維》P6B 角和度 #0-35",
    "options": [
      "A. 銳角",
      "B. 鈍角",
      "C. 反角",
      "D. 周角"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U5-02",
    "unit": "P6B-U5",
    "topic": "P6B-L5",
    "type": "MC",
    "diff": "L1",
    "prompt": "∠q = 360°，它屬於哪一種角？",
    "answer": "A",
    "errorHint": "等於 360° 的角稱為周角。",
    "source": "香港《新思維》P6B 角和度 #0-36",
    "options": [
      "A. 周角",
      "B. 直角",
      "C. 鈍角",
      "D. 平角"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U5-03",
    "unit": "P6B-U5",
    "topic": "P6B-L5",
    "type": "MC",
    "diff": "L1",
    "prompt": "∠r = 90°，它屬於哪一種角？",
    "answer": "A",
    "errorHint": "等於 90° 的角稱為直角。",
    "source": "香港《新思維》P6B 角和度 #0-37",
    "options": [
      "A. 直角",
      "B. 鈍角",
      "C. 銳角",
      "D. 反角"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U5-04",
    "unit": "P6B-U5",
    "topic": "P6B-L5",
    "type": "MC",
    "diff": "L1",
    "prompt": "∠s = 2°，它屬於哪一種角？",
    "answer": "D",
    "errorHint": "大於 0° 且小於 90° 的角是銳角。",
    "source": "香港《新思維》P6B 角和度 #0-38",
    "options": [
      "A. 反角",
      "B. 平角",
      "C. 鈍角",
      "D. 銳角"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U5-05",
    "unit": "P6B-U5",
    "topic": "P6B-L5",
    "type": "MC",
    "diff": "L1",
    "prompt": "∠t = 159°，它屬於哪一種角？",
    "answer": "D",
    "errorHint": "90° < 159° < 180°，是鈍角。",
    "source": "香港《新思維》P6B 角和度 #0-39",
    "options": [
      "A. 周角",
      "B. 反角",
      "C. 平角",
      "D. 鈍角"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U5-06",
    "unit": "P6B-U5",
    "topic": "P6B-L5",
    "type": "MC",
    "diff": "L1",
    "prompt": "∠M = 270°，它屬於哪一種角？",
    "answer": "C",
    "errorHint": "大於 180° 且小於 360° 的角稱為反角。",
    "source": "香港《新思維》P6B 角和度 #0-40",
    "options": [
      "A. 直角",
      "B. 平角",
      "C. 反角",
      "D. 周角"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U5-07",
    "unit": "P6B-U5",
    "topic": "P6B-L5",
    "type": "GEO",
    "diff": "L1",
    "prompt": "1 個平角等於多少度？",
    "answer": "180",
    "errorHint": "1 個平角 = 2 個直角 = 180°。",
    "source": "香港《新思維》P6B 角和度",
    "unitLabel": "°",
    "aliases": [
      "180°",
      "180度"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U5-08",
    "unit": "P6B-U5",
    "topic": "P6B-L5",
    "type": "GEO",
    "diff": "L1",
    "prompt": "鐘面由 12 時正走到 3 時正，時針順時針轉動了多少度？",
    "answer": "90",
    "errorHint": "鐘面一圈 360° 分 12 大格，每大格 30°，3 大格 = 90°。",
    "source": "香港《新思維》P6B 角和度",
    "unitLabel": "°",
    "aliases": [
      "90°",
      "90度"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U5-09",
    "unit": "P6B-U5",
    "topic": "P6B-L5",
    "type": "GEO",
    "diff": "L2",
    "prompt": "鐘面由 12 時正走到 5 時正，時針順時針轉動了多少度？",
    "answer": "150",
    "errorHint": "每大格 30°，5 大格 = 30° × 5 = 150°。",
    "source": "香港《新思維》P6B 角和度",
    "unitLabel": "°",
    "aliases": [
      "150°",
      "150度"
    ],
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U5-10",
    "unit": "P6B-U5",
    "topic": "P6B-L5",
    "type": "GEO",
    "diff": "L2",
    "prompt": "看圖：兩角組合成一條直線（平角），右邊的角是 52°，求左邊角 x 是多少度？",
    "answer": "128",
    "errorHint": "平角 = 180°，x = 180° − 52° = 128°。",
    "source": "香港《新思維》P6B 角和度（SVG 重繪）",
    "unitLabel": "°",
    "aliases": [
      "128°",
      "128度"
    ],
    "svgHtml": "<svg width=\"270\" height=\"125\" viewBox=\"0 0 270 125\"><line x1=\"30\" y1=\"95\" x2=\"240\" y2=\"95\" stroke=\"#335c81\" stroke-width=\"2.5\"/><line x1=\"135\" y1=\"95\" x2=\"188\" y2=\"28\" stroke=\"#335c81\" stroke-width=\"2.5\"/><path d=\"M162,95 A27,27 0 0,0 152,74\" fill=\"none\" stroke=\"#b43c32\" stroke-width=\"2\"/><path d=\"M106,95 A29,29 0 0,1 153,72\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2\"/><text x=\"174\" y=\"84\" font-size=\"13\" fill=\"#b43c32\" font-weight=\"700\">52°</text><text x=\"95\" y=\"72\" font-size=\"13\" fill=\"#0f766e\" font-weight=\"700\">x</text></svg>",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U5-11",
    "unit": "P6B-U5",
    "topic": "P6B-L5",
    "type": "GEO",
    "diff": "L2",
    "prompt": "看圖：兩角組合成一個直角，下方角是 34°，求上方角 x 是多少度？",
    "answer": "56",
    "errorHint": "直角 = 90°，x = 90° − 34° = 56°。",
    "source": "香港《新思維》P6B 角和度（SVG 重繪）",
    "unitLabel": "°",
    "aliases": [
      "56°",
      "56度"
    ],
    "svgHtml": "<svg width=\"250\" height=\"130\" viewBox=\"0 0 250 130\"><line x1=\"65\" y1=\"22\" x2=\"65\" y2=\"105\" stroke=\"#335c81\" stroke-width=\"2.5\"/><line x1=\"65\" y1=\"105\" x2=\"205\" y2=\"105\" stroke=\"#335c81\" stroke-width=\"2.5\"/><polyline points=\"65,89 81,89 81,105\" fill=\"none\" stroke=\"#335c81\" stroke-width=\"1.8\"/><line x1=\"65\" y1=\"105\" x2=\"175\" y2=\"42\" stroke=\"#b43c32\" stroke-width=\"2.2\"/><text x=\"128\" y=\"94\" font-size=\"13\" fill=\"#b43c32\" font-weight=\"700\">34°</text><text x=\"86\" y=\"56\" font-size=\"13\" fill=\"#0f766e\" font-weight=\"700\">x</text></svg>",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  },
  {
    "id": "M6B-U5-12",
    "unit": "P6B-U5",
    "topic": "P6B-L5",
    "type": "GEO",
    "diff": "L2",
    "prompt": "看圖：三角形其中兩個內角分別是 65° 和 48°，求第三個內角 x 是多少度？",
    "answer": "67",
    "errorHint": "三角形內角和為 180°，x = 180° − 65° − 48° = 67°。",
    "source": "香港《新思維》P6B 角和度（SVG 重繪）",
    "unitLabel": "°",
    "aliases": [
      "67°",
      "67度"
    ],
    "svgHtml": "<svg width=\"260\" height=\"130\" viewBox=\"0 0 260 130\"><polygon points=\"45,108 215,108 118,22\" fill=\"#e0ecf5\" stroke=\"#335c81\" stroke-width=\"2.4\"/><text x=\"72\" y=\"98\" font-size=\"13\" fill=\"#23415c\" font-weight=\"700\">65°</text><text x=\"166\" y=\"98\" font-size=\"13\" fill=\"#23415c\" font-weight=\"700\">48°</text><text x=\"118\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" fill=\"#b43c32\" font-weight=\"700\">x</text></svg>",
    "grade": "P6",
    "term": 2,
    "scope": "core",
    "sourceType": "hk",
    "curriculumScope": "beyond_p5a",
    "outOfP5ACore": true
  }
];

  global.MATH_P6B_META = MATH_P6B_META;
  global.MATH_P6B_BANK = MATH_P6B_BANK;
})(typeof window !== 'undefined' ? window : globalThis);
