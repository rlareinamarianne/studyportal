/* 小學英文科五上動態題型生成器 (8 大無限生成模組) */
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

  const IRREG = [
    ['buy', 'bought', 'bought'], ['send', 'sent', 'sent'], ['write', 'wrote', 'written'],
    ['take', 'took', 'taken'], ['eat', 'ate', 'eaten'], ['go', 'went', 'gone'],
    ['see', 'saw', 'seen'], ['feed', 'fed', 'fed'], ['fight', 'fought', 'fought'],
    ['fly', 'flew', 'flown'], ['grow', 'grew', 'grown'], ['ring', 'rang', 'rung'],
    ['pay', 'paid', 'paid'], ['ride', 'rode', 'ridden'], ['lose', 'lost', 'lost'],
    ['break', 'broke', 'broken'], ['choose', 'chose', 'chosen'], ['draw', 'drew', 'drawn'],
    ['drink', 'drank', 'drunk'], ['fall', 'fell', 'fallen'], ['find', 'found', 'found'],
    ['forget', 'forgot', 'forgotten'], ['give', 'gave', 'given'], ['keep', 'kept', 'kept'],
    ['know', 'knew', 'known'], ['leave', 'left', 'left'], ['make', 'made', 'made'],
    ['meet', 'met', 'met'], ['say', 'said', 'said'], ['sing', 'sang', 'sung'],
    ['sit', 'sat', 'sat'], ['sleep', 'slept', 'slept'], ['speak', 'spoke', 'spoken'],
    ['swim', 'swam', 'swum'], ['teach', 'taught', 'taught'], ['tell', 'told', 'told'],
    ['think', 'thought', 'thought'], ['throw', 'threw', 'thrown'], ['wear', 'wore', 'worn'],
    ['win', 'won', 'won']
  ];

  const ADVERBS = [
    ['angry', 'angrily'], ['easy', 'easily'], ['happy', 'happily'],
    ['careful', 'carefully'], ['hungry', 'hungrily'], ['noisy', 'noisily'],
    ['tidy', 'tidily'], ['polite', 'politely'], ['rude', 'rudely'],
    ['patient', 'patiently'], ['loud', 'loudly'], ['soft', 'softly'],
    ['good', 'well'], ['bad', 'badly'], ['fast', 'fast'], ['hard', 'hard']
  ];

  const PREPS = [
    { phrase: 'afraid', prep: 'of', zh: 'afraid' },
    { phrase: 'scared', prep: 'of', zh: 'scared' },
    { phrase: 'jealous', prep: 'of', zh: 'jealous' },
    { phrase: 'make fun', prep: 'of', zh: 'make fun' },
    { phrase: 'take care', prep: 'of', zh: 'take care' },
    { phrase: 'nice', prep: 'to', zh: 'be nice' },
    { phrase: 'mean', prep: 'to', zh: 'be mean' },
    { phrase: 'listen', prep: 'to', zh: 'listen' },
    { phrase: 'say sorry', prep: 'to', zh: 'say sorry' },
    { phrase: 'write', prep: 'to', zh: 'write' },
    { phrase: 'get on', prep: 'with', zh: 'get on' },
    { phrase: 'discuss', prep: 'with', zh: 'discuss' },
    { phrase: 'share', prep: 'with', zh: 'share' },
    { phrase: 'agree', prep: 'with', zh: 'agree' },
    { phrase: 'help', prep: 'with', zh: 'help' },
    { phrase: 'fight', prep: 'with', zh: 'fight' }
  ];

  const IN_WITH = [
    { item: 'the trainers', prep: 'in', kind: 'footwear' },
    { item: 'the sandals', prep: 'in', kind: 'footwear' },
    { item: 'the vest', prep: 'in', kind: 'clothing' },
    { item: 'the grey suit', prep: 'in', kind: 'clothing' },
    { item: 'the woollen cardigan', prep: 'in', kind: 'clothing' },
    { item: 'the bow tie', prep: 'in', kind: 'accessory' },
    { item: 'the ponytail', prep: 'with', kind: 'hairstyle' },
    { item: 'the curly hair', prep: 'with', kind: 'hairstyle' },
    { item: 'the freckles', prep: 'with', kind: 'feature' },
    { item: 'the moustache', prep: 'with', kind: 'feature' },
    { item: 'the round glasses', prep: 'with', kind: 'accessory' },
    { item: 'the sunglasses', prep: 'with', kind: 'accessory' }
  ];

  const SHOULD_SCENES = [
    { act: 'wait patiently in the queue', ans: 'should' },
    { act: 'offer your seat to the elderly', ans: 'should' },
    { act: 'talk softly on the train', ans: 'should' },
    { act: 'jump the queue', ans: "shouldn't" },
    { act: 'push other passengers', ans: "shouldn't" },
    { act: 'eat noisily in the restaurant', ans: "shouldn't" },
    { act: 'speak rudely to your teachers', ans: "shouldn't" },
    { act: 'laugh at classmates who make mistakes', ans: "shouldn't" }
  ];

  const PRONOUN_CASES = [
    { s: 'This blue backpack belongs to me. It is _____.', ans: 'mine', opts: ['I', 'me', 'my', 'mine'] },
    { s: 'These goggles belong to us. They are _____.', ans: 'ours', opts: ['we', 'us', 'our', 'ours'] },
    { s: 'Is this hair clip for Amy? Yes, it is _____.', ans: 'hers', opts: ['she', 'her', 'hers', 'his'] },
    { s: 'Tom lost a watch. Is this watch _____?', ans: 'his', opts: ['he', 'him', 'his', 'hers'] },
    { s: 'The dog is wagging _____ tail happily.', ans: 'its', opts: ['it', 'its', "it's", 'their'] },
    { s: 'Pam and Lily love badminton. These rackets are _____.', ans: 'theirs', opts: ['they', 'them', 'their', 'theirs'] }
  ];

  const PP_VS_PAST = [
    { s: 'Tom _____ (visit) Singapore twice.', ans: 'has visited', explain: "Use present perfect with 'twice' when no past time is stated." },
    { s: 'We _____ (go) to Tokyo last winter.', ans: 'went', explain: "Use simple past 'went' with specific past time 'last winter'." },
    { s: 'I _____ (buy) this leather purse yesterday.', ans: 'bought', explain: "Use simple past 'bought' with specific past time 'yesterday'." },
    { s: 'She _____ (already / pack) her suitcase.', ans: 'has already packed', explain: "Use 'already' before the past participle in present perfect." },
    { s: 'They _____ (not finish) the tour yet.', ans: "haven't finished", explain: "Use 'yet' at the end of a negative present perfect sentence." }
  ];

  window.generateEngQuestion = function (unitFilter, levelFilter) {
    const allowed = (unitFilter && unitFilter.length) ? unitFilter : ['Ch1', 'Ch2', 'Ch3', 'Ch4', 'Ch5', 'Ch6'];
    const pool = [];
    const uid = () => 'gen-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);

    if (allowed.includes('Ch1')) {
      pool.push(() => {
        const sc = rand(SHOULD_SCENES);
        return { id: uid(), isDynamic: true, unit: 'Ch1', type: 'mc', tag: 'Dynamic · should', level: 'L1', prompt: `In public places, you _____ ${sc.act}.`, options: ['should', "shouldn't"], answer: sc.ans, explain: `Polite rule: use "${sc.ans}" with "${sc.act}".` };
      });
      pool.push(() => {
        const [adj, adv] = rand(ADVERBS);
        return { id: uid(), isDynamic: true, unit: 'Ch1', type: 'fb', tag: 'Dynamic · Adverbs', level: 'L2', prompt: `Change the adjective into an adverb of manner: ${adj} → ______`, answer: adv, aliases: [adv], explain: `The adverb of manner for "${adj}" is "${adv}".` };
      });
    }
    if (allowed.includes('Ch2')) {
      pool.push(() => {
        const p = rand(PREPS);
        return { id: uid(), isDynamic: true, unit: 'Ch2', type: 'mc', tag: 'Dynamic · Prepositions', level: 'L2', prompt: `Choose the right preposition: "${p.phrase} _____ someone"`, options: shuffle(['of', 'to', 'with', 'for']), answer: p.prep, explain: `Fixed phrase: "${p.phrase} ${p.prep}".` };
      });
    }
    if (allowed.includes('Ch3')) {
      pool.push(() => {
        const x = rand(IN_WITH);
        return { id: uid(), isDynamic: true, unit: 'Ch3', type: 'mc', tag: 'Dynamic · in/with', level: 'L2', prompt: `Who's the person _____ ${x.item}?`, options: ['in', 'with', 'on', 'at'], answer: x.prep, explain: `"${x.item}" is ${x.kind}, so use the preposition "${x.prep}".` };
      });
    }
    if (allowed.includes('Ch4')) {
      pool.push(() => {
        const pr = rand(PRONOUN_CASES);
        return { id: uid(), isDynamic: true, unit: 'Ch4', type: 'mc', tag: 'Dynamic · Pronouns', level: 'L2', prompt: pr.s, options: pr.opts, answer: pr.ans, explain: `Use "${pr.ans}" here (note: possessive "its" has no apostrophe; possessive pronouns stand alone).` };
      });
    }
    if (allowed.includes('Ch5') || allowed.includes('Ch6')) {
      pool.push(() => {
        const [base, past, pp] = rand(IRREG);
        const askPP = Math.random() > 0.45 && allowed.includes('Ch5');
        return {
          id: uid(),
          isDynamic: true,
          unit: askPP ? 'Ch5' : 'Ch6',
          type: 'fb',
          tag: 'Dynamic · Verb Forms',
          level: 'L2',
          prompt: `Write the ${askPP ? 'past participle (p.p.)' : 'simple past tense'} of "${base}": ______`,
          answer: askPP ? pp : past,
          aliases: [askPP ? pp : past],
          explain: `Irregular verb forms: ${base} -> ${past} -> ${pp}.`
        };
      });
      pool.push(() => {
        const q = rand(PP_VS_PAST);
        return { id: uid(), isDynamic: true, unit: 'Ch6', type: 'fb', tag: 'Dynamic · Tenses', level: 'L3', prompt: q.s, answer: q.ans, aliases: [q.ans], explain: q.explain };
      });
    }
    if (!pool.length) return null;
    for (let i = 0; i < 6; i++) {
      const q = rand(pool)();
      if (!levelFilter || levelFilter === 'all' || q.level === levelFilter) return q;
    }
    return rand(pool)();
  };
})();
