/**
 * js/kid-ux.js
 * 小學生專屬交互與學習閉環共用模組（零外部依賴，支援中／英雙語介面）
 * - 自動為各子頁注入「← 首頁」與「音效開關」按鈕（解決 PWA standalone 導航死胡同）
 * - 零素材 Web Audio 溫和音效（答對叮咚、通關慶祝、溫和提示）與輕量星星動畫
 * - 統一無障礙二次確認彈窗（ESC / 點擊遮罩皆可安全關閉）
 * - 啟發式分步提示（Hint）引擎與數學公式錦囊彈窗
 * - 錯因分類標籤定義（粗心／概念／計算拼寫／格式單位）
 */
(function (global) {
  'use strict';

  const SOUND_KEY = 'study_sound_enabled';
  let audioCtx = null;
  let soundEnabled = (function () {
    try { return localStorage.getItem(SOUND_KEY) !== '0'; } catch (e) { return true; }
  })();

  function getAudioCtx() {
    if (!soundEnabled) return null;
    const Ctx = global.AudioContext || global.webkitAudioContext;
    if (!Ctx) return null;
    try {
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function playTone(freq, duration, startOffset, type, volume) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + (startOffset || 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume || 0.11, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (e) {}
  }

  const Sound = {
    correct() {
      playTone(523.25, 0.14, 0, 'triangle', 0.11);
      playTone(659.25, 0.18, 0.09, 'triangle', 0.11);
      playTone(783.99, 0.24, 0.19, 'sine', 0.09);
    },
    gentleHint() {
      playTone(392.0, 0.15, 0, 'sine', 0.08);
      playTone(349.23, 0.20, 0.13, 'sine', 0.07);
    },
    celebrate() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, 0.22, i * 0.085, 'triangle', 0.12));
    },
    toggle() {
      soundEnabled = !soundEnabled;
      try { localStorage.setItem(SOUND_KEY, soundEnabled ? '1' : '0'); } catch (e) {}
      return soundEnabled;
    },
    isEnabled() { return soundEnabled; }
  };

  function burstStars(anchorEl) {
    if (typeof document === 'undefined') return;
    if (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const emojis = ['⭐', '✨', '🎉', '🌟'];
    const rect = anchorEl && anchorEl.getBoundingClientRect
      ? anchorEl.getBoundingClientRect()
      : { left: global.innerWidth / 2, top: global.innerHeight / 3, width: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = Math.max(84, rect.top);

    for (let i = 0; i < 10; i++) {
      const span = document.createElement('span');
      span.textContent = emojis[i % emojis.length];
      span.setAttribute('aria-hidden', 'true');
      const angle = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.4;
      const dist = 50 + Math.random() * 55;
      span.style.cssText =
        `position:fixed;left:${cx}px;top:${cy}px;z-index:9999;pointer-events:none;` +
        `font-size:${18 + Math.random() * 8}px;transition:transform .72s cubic-bezier(.16,1,.3,1),opacity .72s ease;` +
        `transform:translate(-50%,-50%) scale(.5);opacity:1;`;
      document.body.appendChild(span);
      requestAnimationFrame(() => {
        span.style.transform = `translate(calc(-50% + ${Math.cos(angle) * dist}px), calc(-50% + ${Math.sin(angle) * dist - 28}px)) scale(1.15)`;
        span.style.opacity = '0';
      });
      setTimeout(() => span.remove(), 780);
    }
  }

  const COPY = {
    zh: {
      home: '← 首頁',
      soundOn: '音效開',
      soundOff: '靜音',
      soundTitle: '切換答題音效',
      leaveTitle: '確定要回首頁嗎？',
      leaveMsg: '目前的練習尚未完成，離開後將不會保存作答。',
      leaveOk: '回首頁',
      leaveCancel: '繼續做題',
      confirmDefault: '確定',
      cancelDefault: '取消',
      okTitles: ['答對了！', '回答正確，思路清晰！', '太棒了，答對了！'],
      errTitles: ['差一點點，看看解析吧。', '沒關係，已加入錯題本。', '再看看關鍵提示，下次一定會！'],
      hintStep1Fallback: '先找出題目中的關鍵詞或條件，一步一步思考。',
      hintStep2Fallback: '再檢查一次題目條件，排除不符合的選項。',
      reasons: [
        { id: '', label: '未分類錯因' },
        { id: 'careless', label: '粗心看錯' },
        { id: 'concept', label: '概念未熟' },
        { id: 'calc', label: '計算／書寫失誤' },
        { id: 'format', label: '單位／格式遺漏' }
      ]
    },
    en: {
      home: '← Home',
      soundOn: 'Sound On',
      soundOff: 'Muted',
      soundTitle: 'Toggle sound effects',
      leaveTitle: 'Return to Home?',
      leaveMsg: 'Your current session is not finished yet. Unfinished answers will not be saved.',
      leaveOk: 'Go Home',
      leaveCancel: 'Keep Practising',
      confirmDefault: 'Confirm',
      cancelDefault: 'Cancel',
      okTitles: ['Correct!', 'Well done!', 'Great job!'],
      errTitles: ['Almost there — check the note below.', 'Added to Mistakes for review.', 'Good try — read the explanation below.'],
      hintStep1Fallback: 'Look for key words and tense or grammar clues in the sentence.',
      hintStep2Fallback: 'Eliminate options that do not match the sentence meaning.',
      reasons: [
        { id: '', label: 'Untagged' },
        { id: 'careless', label: 'Careless slip' },
        { id: 'concept', label: 'Grammar / Concept' },
        { id: 'calc', label: 'Spelling / Form' },
        { id: 'format', label: 'Punctuation / Capital' }
      ]
    }
  };

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  /** 統一無障礙二次確認彈窗（含焦點還原） */
  function confirmAction(opts) {
    const cfg = opts || {};
    const lang = cfg.lang === 'en' ? 'en' : 'zh';
    const c = COPY[lang];
    const prevFocus = (typeof document !== 'undefined' && document.activeElement) ? document.activeElement : null;
    return new Promise((resolve) => {
      const backdrop = document.createElement('div');
      backdrop.className = 'kid-modal-backdrop';
      backdrop.innerHTML =
        `<div class="kid-modal-card" role="dialog" aria-modal="true" aria-labelledby="kidModalTitle">` +
        `<h3 class="kid-modal-title" id="kidModalTitle"></h3>` +
        `<p class="kid-modal-msg"></p>` +
        `<div class="kid-modal-actions">` +
        `<button type="button" class="kid-modal-btn cancel" data-act="cancel"></button>` +
        `<button type="button" class="kid-modal-btn ok${cfg.danger ? ' danger' : ''}" data-act="ok"></button>` +
        `</div></div>`;
      backdrop.querySelector('.kid-modal-title').textContent = cfg.title || (lang === 'en' ? 'Please confirm' : '確認一下哦');
      backdrop.querySelector('.kid-modal-msg').textContent = cfg.message || '';
      backdrop.querySelector('[data-act="cancel"]').textContent = cfg.cancelText || c.cancelDefault;
      backdrop.querySelector('[data-act="ok"]').textContent = cfg.confirmText || c.confirmDefault;

      const close = (val) => {
        document.removeEventListener('keydown', onKey);
        backdrop.remove();
        if (prevFocus && typeof prevFocus.focus === 'function') {
          try { prevFocus.focus(); } catch (e) {}
        }
        resolve(val);
      };
      const onKey = (e) => { if (e.key === 'Escape') close(false); };
      document.addEventListener('keydown', onKey);
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop || e.target.dataset.act === 'cancel') close(false);
        if (e.target.dataset.act === 'ok') close(true);
      });
      document.body.appendChild(backdrop);
      const okBtn = backdrop.querySelector('[data-act="ok"]');
      if (okBtn) setTimeout(() => okBtn.focus(), 20);
    });
  }

  /** 自動注入「← 首頁」與「音效開關」至 .topbar */
  function injectTopbarControls(options) {
    const opts = options || {};
    const lang = opts.lang === 'en' ? 'en' : 'zh';
    const c = COPY[lang];
    const hasUnsavedFn = opts.hasUnsavedQuiz;

    const brand = document.querySelector('.topbar .brand');
    if (brand && !brand.querySelector('.home-back-btn')) {
      const backBtn = document.createElement('a');
      backBtn.href = './index.html';
      backBtn.className = 'home-back-btn';
      backBtn.textContent = c.home;
      backBtn.addEventListener('click', async (e) => {
        if (typeof hasUnsavedFn === 'function' && hasUnsavedFn()) {
          e.preventDefault();
          const ok = await confirmAction({
            lang,
            title: c.leaveTitle,
            message: c.leaveMsg,
            confirmText: c.leaveOk,
            cancelText: c.leaveCancel
          });
          if (ok) global.location.href = './index.html';
        }
      });
      brand.prepend(backBtn);
    }

    if (brand && !brand.querySelector('.exam-cd-topbar-pill')) {
      try {
        const FILE_TO_SECTION = {
          'chinese.html': 'chi_review',
          'chi_dictation.html': 'chi_dictation',
          'eng.html': 'eng_review',
          'eng_dictation.html': 'eng_dictation',
          'math.html': 'math_review',
          'gs.html': 'gs_review',
          'putonghua.html': 'pth_review'
        };
        const path = String((global.location && global.location.pathname) || '').split(/[?#]/)[0];
        const file = path.slice(path.lastIndexOf('/') + 1).toLowerCase();
        const secId = FILE_TO_SECTION[file];
        if (secId) {
          let label = '';
          let urgency = 'calm';
          let tooltip = '';
          if (global.StudyCountdown && typeof global.StudyCountdown.getNearestForSection === 'function') {
            const nearest = global.StudyCountdown.getNearestForSection(secId);
            if (nearest) {
              label = global.StudyCountdown.formatMiniLabel(nearest);
              urgency = nearest.countdown.urgency;
              tooltip = `${nearest.displayTitle}（${nearest.date}）`;
            }
          } else {
            const raw = localStorage.getItem('study_exam_countdown_v1');
            const list = raw ? JSON.parse(raw) : [];
            if (Array.isArray(list) && list.length) {
              const now = new Date();
              const todayMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
              let best = null;
              for (let i = 0; i < list.length; i++) {
                const it = list[i];
                if (!it || it.sectionId !== secId || !it.date) continue;
                const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(it.date).trim());
                if (!m) continue;
                const tMs = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).getTime();
                const diff = Math.round((tMs - todayMs) / 86400000);
                if (diff >= 0 && (!best || diff < best.diff)) {
                  best = { it, diff };
                }
              }
              if (best) {
                const tp = best.it.type || '日程';
                label = best.diff === 0 ? `今日${tp}` : (best.diff === 1 ? `明天${tp}` : `${tp} ${best.diff} 天`);
                urgency = best.diff > 7 ? 'calm' : (best.diff >= 3 ? 'soon' : 'urgent');
                tooltip = `${(best.it.title || tp)}（${best.it.date}）`;
              }
            }
          }
          if (label) {
            const pill = document.createElement('span');
            pill.className = `exam-cd-topbar-pill cd-${urgency}`;
            pill.textContent = label;
            if (tooltip) pill.title = tooltip;
            brand.appendChild(pill);
          }
        }
      } catch (e) {}
    }

    const nav = document.querySelector('.topbar .nav-tabs, .topbar .tabs, .topbar .topbar-controls');
    if (nav && !nav.querySelector('.sound-toggle-btn')) {
      const soundBtn = document.createElement('button');
      soundBtn.type = 'button';
      soundBtn.className = 'sound-toggle-btn';
      soundBtn.title = c.soundTitle;
      soundBtn.setAttribute('aria-pressed', Sound.isEnabled() ? 'true' : 'false');
      soundBtn.textContent = Sound.isEnabled() ? c.soundOn : c.soundOff;
      soundBtn.addEventListener('click', () => {
        const on = Sound.toggle();
        soundBtn.textContent = on ? c.soundOn : c.soundOff;
        soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (on) Sound.correct();
      });
      nav.appendChild(soundBtn);
    }
  }

  /** 啟發式分步提示：第 1 步給思維方向，第 2 步給遮罩答案後的解題線索 */
  function getProgressiveHint(q, step, lang) {
    const l = lang === 'en' ? 'en' : 'zh';
    const c = COPY[l];
    if (!q) return c.hintStep1Fallback;
    if (step === 1) {
      if (q.step1Hint) return (l === 'en' ? '💡 Step 1 Hint: ' : '💡 第一步提示：') + q.step1Hint;
      if (q.subhint) return (l === 'en' ? '💡 Clue: ' : '💡 思考方向：') + q.subhint;
      if (q.unitLabel) return `💡 先確認題目的已知條件，算完後記得留意單位「${q.unitLabel}」哦！`;
      if (q.type === 'pr' && Array.isArray(q.wrongIdxs) && q.wrongIdxs.length) {
        return `💡 Look carefully at word #${q.wrongIdxs[0] + 1} in the sentence — check its tense, agreement, or preposition!`;
      }
      if (q.type === 'rw' && q.answer) {
        const firstWord = String(q.answer).trim().split(/\s+/)[0];
        return `💡 Hint: The sentence starts with "${firstWord}".`;
      }
      if (q.type === 'typo' && q.sentence && q.wrongChar) {
        const idx = Array.from(q.sentence).indexOf(q.wrongChar);
        if (idx >= 0) return `💡 小提示：錯別字出現在句子前半或第 ${idx + 1} 個字附近，仔細看看字形和部首哦！`;
      }
      if (q.type === 'order' && Array.isArray(q.sentences) && q.sentences.length) {
        return `💡 排句小提示：先找出交代背景／時間起點的第一句（「${q.sentences[0].slice(0, 10)}…」）。`;
      }
      return c.hintStep1Fallback;
    }

    const rawExp = q.errorHint || q.explain || '';
    if (!rawExp) return c.hintStep2Fallback;
    let masked = String(rawExp);
    const answersToMask = [];
    if (typeof q.answer === 'string' && q.answer.trim()) answersToMask.push(q.answer.trim());
    if (Array.isArray(q.answer)) q.answer.forEach((a) => { if (a) answersToMask.push(String(a)); });
    if (Array.isArray(q.blanks)) q.blanks.forEach((a) => { if (a) answersToMask.push(String(a)); });
    if (q.correctChar) answersToMask.push(String(q.correctChar));
    if (q.correctFix) answersToMask.push(String(q.correctFix));

    answersToMask
      .filter((a) => a.length >= 2)
      .sort((a, b) => b.length - a.length)
      .forEach((ans) => {
        masked = masked.split(ans).join(l === 'en' ? '[ ? ]' : '【？】');
      });
    return (l === 'en' ? '🧩 Deeper Clue: ' : '🧩 進階思路：') + masked;
  }

  /** 數學公式錦囊彈窗（渲染 data/math_gen.js 既有之 FORMULA_NOTES） */
  function openFormulaModal(notes) {
    if (!Array.isArray(notes) || !notes.length) return;
    let activeKey = notes[0].key;
    const backdrop = document.createElement('div');
    backdrop.className = 'kid-modal-backdrop';
    backdrop.innerHTML =
      `<div class="kid-modal-card kid-formula-card" role="dialog" aria-modal="true" aria-label="數學公式錦囊">` +
      `<div class="kid-formula-head"><h3>📘 數學公式錦囊</h3><button type="button" class="kid-modal-btn cancel" data-close="1" style="min-height:36px;padding:0 12px;">關閉</button></div>` +
      `<div class="kid-formula-tabs"></div>` +
      `<div class="kid-formula-body"></div>` +
      `</div>`;

    const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    const renderTab = () => {
      const tabsEl = backdrop.querySelector('.kid-formula-tabs');
      const bodyEl = backdrop.querySelector('.kid-formula-body');
      tabsEl.innerHTML = notes.map((n) =>
        `<button type="button" class="kid-f-tab${n.key === activeKey ? ' active' : ''}" data-fkey="${esc(n.key)}">${esc(n.label)}</button>`
      ).join('');
      const cur = notes.find((n) => n.key === activeKey) || notes[0];
      bodyEl.innerHTML = (cur.cards || []).map((card) =>
        `<div class="kid-f-card"><h4>${esc(card.title)}</h4><ul>${(card.points || []).map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>`
      ).join('');
      tabsEl.querySelectorAll('.kid-f-tab').forEach((btn) => {
        btn.addEventListener('click', () => { activeKey = btn.dataset.fkey; renderTab(); });
      });
    };

    const close = () => {
      document.removeEventListener('keydown', onKey);
      backdrop.remove();
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop || e.target.dataset.close) close();
    });
    document.body.appendChild(backdrop);
    renderTab();
  }

  function safeText(text) {
    if (global.StudyGovernance && typeof global.StudyGovernance.sanitizeFeedback === 'function') {
      return global.StudyGovernance.sanitizeFeedback(text);
    }
    return String(text || '');
  }

  function escHtml(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function formatDiffLabel(code, lang) {
    const isEn = lang === 'en';
    const map = isEn
      ? { L1: 'Basic', L2: 'Standard', L3: 'Challenge', 'L1–L2': 'Basic–Standard', 'L1–L3': 'Basic–Challenge', 'L2–L3': 'Standard–Challenge' }
      : { L1: '基礎', L2: '適中', L3: '挑戰', 'L1–L2': '基礎–適中', 'L1–L3': '基礎–挑戰', 'L2–L3': '適中–挑戰' };
    return map[code] || String(code || '');
  }

  /** 渲染精簡學習路徑推薦條（僅呈現最優先 1–2 條、單行簡短理由） */
  function renderLearningPathBox(container, opts) {
    if (!container || !global.StudyLearning) return null;
    const lang = opts && opts.lang === 'en' ? 'en' : 'zh';
    const pathData = global.StudyLearning.buildLearningPath(opts);
    const title = lang === 'en' ? 'Recommended Practice' : '推薦練習';
    const dueLabel = pathData.dueCount > 0
      ? (lang === 'en' ? `Due Review: ${pathData.dueCount}` : `到期複習 ${pathData.dueCount} 題`)
      : '';
    const btnText = lang === 'en' ? 'Start' : '開始練習';
    const topRecs = (pathData.recommendations || []).slice(0, 2);

    const cleanBadge = (b) => String(b || '').replace(/^[^\u4e00-\u9fffA-Za-z0-9]+\s*/, '');

    container.innerHTML =
      `<div class="kid-path-box" role="region" aria-label="${escHtml(title)}">` +
      `<div class="kid-path-head">` +
      `<div class="kid-path-title">${escHtml(title)}</div>` +
      (dueLabel ? `<span class="kid-path-due">${escHtml(dueLabel)}</span>` : '') +
      `</div>` +
      `<div class="kid-path-list">` +
      topRecs.map((rec, idx) =>
        `<div class="kid-path-item">` +
        `<div class="kid-path-info">` +
        `<div class="kid-path-meta"><span>${escHtml(cleanBadge(rec.badge))}</span>` +
        (rec.unitCode ? `<span>· ${escHtml(rec.unitCode)}</span>` : '') +
        `<span>· ${escHtml(formatDiffLabel(rec.targetDifficulty, lang))}</span></div>` +
        `<div class="kid-path-reason">${escHtml(safeText(rec.reason))}</div>` +
        `</div>` +
        `<button type="button" class="kid-path-go" data-rec-idx="${idx}">${escHtml(btnText)}</button>` +
        `</div>`
      ).join('') +
      `</div></div>`;

    container.querySelectorAll('[data-rec-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = topRecs[Number(btn.dataset.recIdx)];
        if (rec && typeof opts.onStartRecommendation === 'function') {
          opts.onStartRecommendation(rec);
        }
      });
    });
    return pathData;
  }

  /** 渲染精簡錯題知識點自動歸類 */
  function renderMistakeClustersBox(container, opts) {
    if (!container || !global.StudyLearning) return null;
    const lang = opts && opts.lang === 'en' ? 'en' : 'zh';
    const cat = global.StudyLearning.categorizeMistakes(opts.mistakeEntries || [], opts.subject, undefined, lang);
    if (!cat.clusters.length) {
      container.innerHTML = '';
      return cat;
    }
    const head = lang === 'en'
      ? `By Topic (${cat.total}${cat.dueTotal ? ` · ${cat.dueTotal} due` : ''})`
      : `按知識點整理（共 ${cat.total} 題${cat.dueTotal ? ` · 到期 ${cat.dueTotal}` : ''}）`;
    const btnText = lang === 'en' ? 'Practise' : '練習這類';

    container.innerHTML =
      `<div class="kid-kp-clusters" role="region" aria-label="${escHtml(head)}">` +
      `<div class="kid-kp-clusters-head">${escHtml(head)}</div>` +
      `<div class="kid-kp-grid">` +
      cat.clusters.slice(0, 6).map((cl, idx) => {
        const diffSummary = ['L1', 'L2', 'L3']
          .filter(d => cl.diffs[d] > 0)
          .map(d => `${formatDiffLabel(d, lang)} ${cl.diffs[d]}`)
          .join(' · ');
        return `<div class="kid-kp-card">` +
          `<div class="kid-kp-top"><span>${escHtml(cl.knowledgePoint)}</span><span class="kid-kp-pill">${cl.count}${lang === 'en' ? ' Qs' : ' 題'}</span></div>` +
          `<div class="kid-kp-tags">` +
          (cl.dueCount > 0 ? `<span class="kid-kp-pill due">${lang === 'en' ? 'Due ' : '到期 '}${cl.dueCount}</span>` : '') +
          (diffSummary ? `<span class="kid-kp-pill">${escHtml(diffSummary)}</span>` : '') +
          `</div>` +
          `<div class="kid-kp-advice">${escHtml(safeText(cl.practiceAdvice))}</div>` +
          (typeof opts.onPracticeCluster === 'function'
            ? `<button type="button" class="kid-kp-btn" data-cl-idx="${idx}">${escHtml(btnText)}</button>`
            : '') +
          `</div>`;
      }).join('') +
      `</div></div>`;

    container.querySelectorAll('[data-cl-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cl = cat.clusters[Number(btn.dataset.clIdx)];
        if (cl && typeof opts.onPracticeCluster === 'function') {
          opts.onPracticeCluster(cl);
        }
      });
    });
    return cat;
  }

  /** 渲染乾淨的題目知識點與難度標籤（無裝飾符號、不增加壓力） */
  function formatQuestionMetaHtml(q, lang) {
    if (!q || typeof q !== 'object') return '';
    const isEn = lang === 'en';
    const kp = q.knowledgePoint || q.tag || q.topic || '';
    const diff = q.calibratedDifficulty || q.difficulty || q.diff || q.level || 'L2';
    const diffText = isEn
      ? (diff === 'L1' ? 'Basic' : diff === 'L3' ? 'Challenge' : 'Standard')
      : (diff === 'L1' ? '基礎' : diff === 'L3' ? '挑戰' : '適中');
    const scopePill = q.curriculumScope === 'p5b_ext'
      ? `<span class="kid-qmeta-pill scope-ext">${isEn ? 'P5B Ext' : '五下延伸'}</span>`
      : (q.outOfP5ACore ? `<span class="kid-qmeta-pill scope-ext">${isEn ? 'Extension' : '跨課題延伸'}</span>` : '');
    return `<span class="kid-qmeta-strip" aria-label="${isEn ? 'Topic and difficulty' : '知識點與難度'}">` +
      (kp ? `<span class="kid-qmeta-pill">${escHtml(kp)}</span>` : '') +
      `<span class="kid-qmeta-pill diff-${escHtml(diff)}">${escHtml(diffText)}</span>` +
      scopePill +
      `</span>`;
  }

  /** 純靜態子路徑相容 Service Worker 註冊（直接進入子頁深連結時亦能自動啟用離線快取） */
  function registerServiceWorkerRel() {
    try {
      if (global.navigator && 'serviceWorker' in global.navigator && /^https?:$/.test(global.location.protocol)) {
        global.navigator.serviceWorker.register('./sw.js', { scope: './' }).catch((err) => {
          if (global.StudyLogger) global.StudyLogger.warn('sw.register', err);
        });
      }
    } catch (e) {
      if (global.StudyLogger) global.StudyLogger.warn('sw.register', e);
    }
  }

  /** 自動補齊鍵盤跳過導航連結，提升無障礙體驗 */
  function ensureSkipLink(lang) {
    try {
      if (typeof document === 'undefined' || !document.body || document.querySelector('.skip-link')) return;
      const mainTarget = document.querySelector('main, .container, .wrap');
      if (!mainTarget) return;
      if (!mainTarget.id) mainTarget.id = 'mainContent';
      const a = document.createElement('a');
      a.className = 'skip-link';
      a.href = '#' + mainTarget.id;
      a.textContent = lang === 'en' ? 'Skip to main content' : '跳至主要內容';
      document.body.insertBefore(a, document.body.firstChild);
    } catch (e) {}
  }

  const origInjectTopbar = injectTopbarControls;
  function injectTopbarWithA11y(options) {
    const lang = options && options.lang === 'en' ? 'en' : 'zh';
    ensureSkipLink(lang);
    registerServiceWorkerRel();
    return origInjectTopbar(options);
  }

  global.KidUX = {
    Sound,
    burstStars,
    confirmAction,
    injectTopbarControls: injectTopbarWithA11y,
    getProgressiveHint: (q, step, lang) => safeText(getProgressiveHint(q, step, lang)),
    openFormulaModal,
    renderLearningPathBox,
    renderMistakeClustersBox,
    formatQuestionMetaHtml,
    registerServiceWorkerRel,
    ensureSkipLink,
    getErrorReasons: (lang) => COPY[lang === 'en' ? 'en' : 'zh'].reasons,
    okTitle: (lang) => safeText(pick(COPY[lang === 'en' ? 'en' : 'zh'].okTitles)),
    errTitle: (lang) => safeText(pick(COPY[lang === 'en' ? 'en' : 'zh'].errTitles)),
    safeText
  };
})(typeof window !== 'undefined' ? window : globalThis);
