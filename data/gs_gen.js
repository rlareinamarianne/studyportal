/* 常識科互動溫習平台 — 動態情境與分類出題引擎 (data/gs_gen.js)
 * 4 組完全解耦的動態模板（涵蓋 U1–U4），輸出與 gs.html 100% 相容的原生題目格式。
 */
(function (global) {
  'use strict';

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function makeMC(choices, correctIdx) {
    const correctText = choices[correctIdx];
    const shuffled = shuffle(choices);
    const keys = ['A', 'B', 'C', 'D'];
    const options = shuffled.map((text, i) => ({ key: keys[i], text }));
    return {
      options,
      answer: keys[shuffled.indexOf(correctText)]
    };
  }

  const GS_TEMPLATES = [
    {
      id: 'tpl_u1_puberty',
      unit: 'U1',
      topic: 'T2',
      difficulty: 'L2',
      generate: function () {
        const idx = Math.floor(Math.random() * 3);
        const uid = 'DYN-U1-' + idx + '-' + Math.floor(Math.random() * 9000 + 1000);
        if (idx === 0) {
          const mc = makeMC([
            '早晚用溫和潔面產品清潔面部，少吃油膩煎炸食物，避免用手擠壓',
            '經常直接用手把暗瘡擠破，讓膿液盡快排出',
            '每天用極燙的熱水洗臉五次，徹底去除所有油脂',
            '完全不洗臉，避免刺激皮膚'
          ], 0);
          return Object.assign({
            id: uid, scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T2',
            type: 'MC', difficulty: 'L1', dynamic: true,
            prompt: '【生活情境】踏入青春期後，小軒臉上長了不少暗瘡。以下哪一項是最正確的處理方法？',
            errorHint: '用手擠壓暗瘡容易引發細菌感染及留下疤痕；正確做法是保持適度清潔、飲食清淡、作息規律。',
            source: '動態情境變體'
          }, mc);
        }
        if (idx === 1) {
          const mc = makeMC([
            '透過適量運動、深呼吸或向信任的師長及父母傾訴來紓緩壓力',
            '把所有委屈悶在心裏，拒絕與任何人說話',
            '通宵玩電子遊戲來逃避功課與測驗',
            '把情緒發洩在同學身上'
          ], 0);
          return Object.assign({
            id: uid, scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T2',
            type: 'MC', difficulty: 'L2', dynamic: true,
            prompt: '【情緒情境】小晴最近因考試壓力大而容易向家人發脾氣。她應該怎樣健康地調節青春期情緒？',
            errorHint: '青春期情緒起伏較大，透過運動、放鬆練習及與師長家人溝通是最健康的情緒調節方式。',
            source: '動態情境變體'
          }, mc);
        }
        return {
          id: uid, scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U1', topic: 'T1',
          type: 'TF_FIX', difficulty: 'L2', dynamic: true,
          prompt: '【是非改錯】判斷以下有關青春期發育的說法是否正確：',
          statement: '踏入青春期後，男孩子與女孩子的喉結都會明顯突出，聲線也會大幅變粗低沉。',
          isTrue: false,
          wrongWord: '男孩子與女孩子',
          correctFix: '男孩子',
          corrections: ['男孩子', '女孩子', '只有成年人'],
          errorHint: '喉結突出與聲線明顯低沉屬於男性的第二性徵，女性在青春期並不會出現明顯喉結。',
          source: '動態情境變體'
        };
      }
    },
    {
      id: 'tpl_u2_geo',
      unit: 'U2',
      topic: 'T5',
      difficulty: 'L2',
      generate: function () {
        const idx = Math.floor(Math.random() * 4);
        const uid = 'DYN-U2-' + idx + '-' + Math.floor(Math.random() * 9000 + 1000);
        if (idx === 0) {
          const mc = makeMC(['自西向東流入太平洋', '自東向西流入印度洋', '自南向北流入北冰洋', '自北向南全部流入南海'], 0);
          return Object.assign({
            id: uid, scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T5',
            type: 'MC', difficulty: 'L2', dynamic: true, svgKey: 'china_stairs',
            prompt: '【地理情境】觀察中國三級階梯地勢圖，由於我國地勢「西高東低」，大多數主要大河（如長江、黃河）的流向是怎樣的？',
            errorHint: '中國地勢西高東低，呈三級階梯狀分佈，使長江、黃河等大江大河大多自西向東奔流入海。',
            source: '動態情境變體'
          }, mc);
        }
        if (idx === 1) {
          const mc = makeMC(['渤海 → 黃海 → 東海 → 南海', '南海 → 東海 → 黃海 → 渤海', '黃海 → 渤海 → 南海 → 東海', '東海 → 黃海 → 渤海 → 南海'], 0);
          return Object.assign({
            id: uid, scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T4',
            type: 'MC', difficulty: 'L1', dynamic: true, svgKey: 'china_seas',
            prompt: '【海域情境】一艘貨輪從中國最北面的近海出發，一路向南航行至澳門附近海域，它依序經過的四個近海是：',
            errorHint: '中國由北至南的四大近海依次為：渤海、黃海、東海、南海（澳門瀕臨南海）。',
            source: '動態情境變體'
          }, mc);
        }
        if (idx === 2) {
          const mc = makeMC(['冬至', '夏至', '立秋', '清明'], 0);
          return Object.assign({
            id: uid, scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T4',
            type: 'MC', difficulty: 'L2', dynamic: true,
            prompt: '【節氣生活情境】每年約在 12 月 21 或 22 日，北半球白天最短、黑夜最長，華人家庭有「吃湯圓／做冬」的習俗。這是哪一個傳統節氣？',
            errorHint: '冬至時太陽直射南回歸線，北半球白晝最短、黑夜最長，民間素有「冬大過年」與吃湯圓的傳統。',
            source: '動態情境變體'
          }, mc);
        }
        return {
          id: uid, scope: 'core', grade: 'P5', term: 1, period: 1, unit: 'U2', topic: 'T4',
          type: 'TF_FIX', difficulty: 'L2', dynamic: true,
          prompt: '【節氣是非改錯】判斷以下有關中國二十四節氣的敘述是否正確：',
          statement: '「夏至」這一天是北半球一年之中白晝最長、黑夜最短的日子。',
          isTrue: true,
          errorHint: '正確！夏至時太陽直射北回歸線，北半球各地白晝達到全年最長。',
          source: '動態情境變體'
        };
      }
    },
    {
      id: 'tpl_u3_bio',
      unit: 'U3',
      topic: 'T8',
      difficulty: 'L2',
      generate: function () {
        if (Math.random() < 0.5) {
          const viviparous = ['海豚', '蝙蝠', '鯨魚', '大熊貓', '袋鼠', '獅子'];
          const oviparous = ['企鵝', '海龜', '青蛙', '蝴蝶', '鴨嘴獸', '鱷魚'];
          const pickedV = shuffle(viviparous).slice(0, 2);
          const pickedO = shuffle(oviparous).slice(0, 2);
          const items = shuffle([
            ...pickedV.map(t => ({ text: t, cat: '胎生動物' })),
            ...pickedO.map(t => ({ text: t, cat: '卵生動物' }))
          ]);
          return {
            id: 'DYN-U3-birth-' + Math.floor(Math.random() * 9000 + 1000),
            scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T8',
            type: 'CL', mode: 'classify', difficulty: 'L2', dynamic: true,
            prompt: '【動態分類】請將下列動物按其繁殖方式正確分類（留意鯨魚、蝙蝠、鴨嘴獸等常見考點）：',
            categories: ['胎生動物', '卵生動物'],
            items,
            errorHint: pickedV.join('、') + '屬於胎生哺乳類動物；' + pickedO.join('、') + '則透過產卵繁殖，屬於卵生動物（鴨嘴獸是少數卵生哺乳類）。',
            source: '動態科學分類'
          };
        }
        const wind = ['蒲公英', '楓樹種子', '木棉'];
        const water = ['椰子', '蓮蓬（蓮子）'];
        const animal = ['鬼針草', '櫻桃', '番石榴'];
        const pW = pick(wind);
        const pWa = pick(water);
        const pA = pick(animal);
        const pW2 = pick(wind.filter(x => x !== pW));
        const items = shuffle([
          { text: pW, cat: '風力傳播' },
          { text: pW2, cat: '風力傳播' },
          { text: pWa, cat: '水力傳播' },
          { text: pA, cat: '動物傳播' }
        ]);
        return {
          id: 'DYN-U3-seed-' + Math.floor(Math.random() * 9000 + 1000),
          scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U3', topic: 'T7',
          type: 'CL', mode: 'classify', difficulty: 'L2', dynamic: true,
          prompt: '【動態分類】請將下列植物按其主要的「種子傳播方式」分類：',
          categories: ['風力傳播', '水力傳播', '動物傳播'],
          items,
          errorHint: pW + '、' + pW2 + '具絨毛或翅狀結構靠風力飄散；' + pWa + '果皮具浮力靠水力漂流；' + pA + '藉果實吸引動物進食或鉤刺附着動物毛皮傳播。',
          source: '動態科學分類'
        };
      }
    },
    {
      id: 'tpl_u4_plate',
      unit: 'U4',
      topic: 'T11',
      difficulty: 'L2',
      generate: function () {
        const idx = Math.floor(Math.random() * 4);
        const uid = 'DYN-U4-' + idx + '-' + Math.floor(Math.random() * 9000 + 1000);
        if (idx === 0) {
          const mc = makeMC([
            '立即蹲下躲在堅固課桌下並護住頭頸，待搖晃停止後聽從老師指示走樓梯疏散',
            '立刻衝出教室爭先搭乘升降機下樓',
            '站到玻璃窗邊觀察外面情況',
            '馬上跑回走廊拿取所有書包雜物'
          ], 0);
          return Object.assign({
            id: uid, scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T11',
            type: 'MC', difficulty: 'L1', dynamic: true,
            prompt: '【防震安全情境】上課期間突然發生強烈地震，教室內學生最正確的即時應變做法是甚麼？',
            errorHint: '地震防震安全原則：室內先「趴下、掩護、穩住」（躲於堅固桌下護頭頸），切勿使用升降機或靠近玻璃窗，搖晃停止後再有序走樓梯撤離。',
            source: '動態情境變體'
          }, mc);
        }
        if (idx === 1) {
          const mc = makeMC([
            '迅速遠離高樓大廈、玻璃幕牆、招牌及電線桿，移動至空曠安全處並護住頭部',
            '跑到大廈騎樓底下或大型霓虹招牌下躲避',
            '躲在停泊於高牆旁的汽車與牆壁縫隙間',
            '原地站立不動等待地震結束'
          ], 0);
          return Object.assign({
            id: uid, scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T11',
            type: 'MC', difficulty: 'L2', dynamic: true,
            prompt: '【防震安全情境】如果你正在戶外街道散步時突然發生地震，應該怎樣保障自身安全？',
            errorHint: '戶外遇震須遠離建築物外牆、玻璃、廣告牌與電線桿，防止高空墮物擊中，並前往空曠地帶。',
            source: '動態情境變體'
          }, mc);
        }
        if (idx === 2) {
          const mc = makeMC(['休眠火山', '死火山', '活火山', '海底死火山'], 0);
          return Object.assign({
            id: uid, scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T10',
            type: 'MC', difficulty: 'L2', dynamic: true, svgKey: 'volcano',
            prompt: '【火山分類情境】日本富士山在人類歷史上曾經噴發，目前處於長期靜止狀態但未來仍有再次噴發的可能。它屬於哪一類火山？',
            errorHint: '火山分為三類：活火山（如維蘇威火山）、休眠火山（如富士山，長期未噴發但仍具活動潛力）、死火山（如阿空加瓜山）。',
            source: '動態情境變體'
          }, mc);
        }
        return {
          id: uid, scope: 'core', grade: 'P5', term: 1, period: 2, unit: 'U4', topic: 'T10',
          type: 'TF_FIX', difficulty: 'L3', dynamic: true,
          prompt: '【板塊是非改錯】判斷以下有關地殼板塊運動的說法是否正確：',
          statement: '喜馬拉雅山脈是由兩個板塊互相「張裂」分開而隆起形成的。',
          isTrue: false,
          wrongWord: '張裂',
          correctFix: '碰撞',
          corrections: ['碰撞', '錯動', '下沉'],
          errorHint: '喜馬拉雅山脈是印度洋板塊與歐亞板塊互相「碰撞」擠壓隆起而形成；「張裂」則形成如東非大裂谷的地形。',
          source: '動態情境變體'
        };
      }
    }
  ];

  global.GS_GEN = {
    templates: GS_TEMPLATES,
    generateForUnits: function (units, count, existingKeys) {
      const pool = GS_TEMPLATES.filter(t => !units || !units.length || units.includes(t.unit));
      if (!pool.length) return [];
      const seen = new Set(existingKeys || []);
      const out = [];
      let tries = 0;
      while (out.length < count && tries < count * 8) {
        tries++;
        const tpl = pool[Math.floor(Math.random() * pool.length)];
        const q = tpl.generate();
        const sig = q.prompt.slice(0, 40) + '|' + (q.statement || '');
        if (!seen.has(sig)) {
          seen.add(sig);
          out.push(q);
        }
      }
      return out;
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
