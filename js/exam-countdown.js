/**
 * js/exam-countdown.js
 * 測驗／考試日數倒數共用模組（純前端、離線 PWA 可用、零外部依賴）
 * - 使用 localStorage（study_exam_countdown_v1）並具備 try/catch 降級保護
 * - 以裝置本地午夜 00:00 對齊計算日曆天數差，避免時區與夏令時間誤差
 * - 支援家長 PIN（1234）鎖定日程編輯
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.StudyCountdown = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function () {
  'use strict';

  const STORAGE_KEY = 'study_exam_countdown_v1';
  const COLLAPSE_KEY = 'study_exam_countdown_collapsed_v1';
  const UNLOCK_KEY = 'study_exam_countdown_unlocked_v1';
  const PARENT_PIN = '1234';

  const SECTIONS = [
    { id: 'chi_review', label: '中文科溫習', baseName: '中文科', file: 'chinese.html', color: '#565272', light: '#e7e6ef' },
    { id: 'chi_dictation', label: '中文科默書', baseName: '中文科默書', file: 'chi_dictation.html', color: '#565272', light: '#e7e6ef' },
    { id: 'eng_review', label: 'English Review', baseName: '英文科', file: 'eng.html', color: '#2b5f6e', light: '#dfedf0' },
    { id: 'eng_dictation', label: 'English Dictation', baseName: '英文默書', file: 'eng_dictation.html', color: '#2b5f6e', light: '#dfedf0' },
    { id: 'math_review', label: '數學科溫習', baseName: '數學科', file: 'math.html', color: '#335c81', light: '#e0ecf5' },
    { id: 'gs_review', label: '常識科溫習', baseName: '常識科', file: 'gs.html', color: '#456850', light: '#dce8db' },
    { id: 'pth_review', label: '普通話溫習', baseName: '普通話', file: 'putonghua.html', color: '#626b54', light: '#e7eae1' },
    { id: 'general', label: '全科／其他', baseName: '全科', file: '', color: '#34404a', light: '#eaecef' }
  ];

  const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];

  const SECTION_MAP = Object.create(null);
  const FILE_MAP = Object.create(null);
  SECTIONS.forEach((s) => {
    SECTION_MAP[s.id] = s;
    if (s.file) FILE_MAP[s.file.toLowerCase()] = s.id;
  });

  const TYPES = ['默書', '測驗', '考試', '口試', '其他'];

  let memoryFallback = null;
  let memoryUnlocked = false;
  let memoryCollapsed = false;

  function parseLocalDate(dateStr) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || '').trim());
    if (!m) return null;
    const y = Number(m[1]);
    const mo = Number(m[2]);
    const d = Number(m[3]);
    const dt = new Date(y, mo - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
    return dt;
  }

  function formatDateYMD(dt) {
    const d = dt instanceof Date ? dt : new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getEncourageText(diff) {
    if (diff < 0) return '此日程已結束';
    if (diff === 0) return '今日上場，發揮平日水準';
    if (diff === 1) return '明天上場，今晚早點休息';
    if (diff <= 3) return '最後衝刺，重點複習錯題';
    if (diff <= 7) return '進入備戰期，每天練一點';
    return '時間充裕，按步穩健溫習';
  }

  /** 以裝置本地午夜 00:00 對齊計算日曆天數差 */
  function calcCountdown(dateStr, nowDate) {
    const target = parseLocalDate(dateStr);
    if (!target) {
      return {
        valid: false, diff: NaN, statusText: '日期無效', urgency: 'expired', state: 'invalid',
        monthLabel: '', dateWithWeekday: '', encourage: '', progressPct: 0
      };
    }
    const ref = nowDate instanceof Date ? nowDate : new Date();
    const todayMidnight = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate());
    const diff = Math.round((target.getTime() - todayMidnight.getTime()) / 86400000);
    const monthLabel = `${target.getMonth() + 1}月`;
    const dateWithWeekday = `${target.getMonth() + 1}/${target.getDate()}（${WEEKDAYS[target.getDay()]}）`;
    const encourage = getEncourageText(diff);
    const progressPct = diff < 0
      ? 100
      : Math.max(10, Math.min(100, Math.round(((14 - Math.min(diff, 14)) / 14) * 100)));

    if (diff > 1) {
      return {
        valid: true, diff, statusText: `還有 ${diff} 天`,
        urgency: diff > 7 ? 'calm' : (diff >= 4 ? 'soon' : 'urgent'),
        state: 'upcoming', monthLabel, dateWithWeekday, encourage, progressPct
      };
    }
    if (diff === 1) {
      return {
        valid: true, diff: 1, statusText: '明天', urgency: 'urgent', state: 'tomorrow',
        monthLabel, dateWithWeekday, encourage, progressPct
      };
    }
    if (diff === 0) {
      return {
        valid: true, diff: 0, statusText: '今天', urgency: 'urgent', state: 'today',
        monthLabel, dateWithWeekday, encourage, progressPct
      };
    }
    return {
      valid: true, diff, statusText: '已結束', urgency: 'expired', state: 'expired',
      monthLabel, dateWithWeekday, encourage, progressPct
    };
  }

  function sanitizeItem(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const sectionId = SECTION_MAP[raw.sectionId] ? raw.sectionId : 'general';
    const type = TYPES.includes(raw.type) ? raw.type : '其他';
    const date = String(raw.date || '').trim();
    if (!parseLocalDate(date)) return null;
    const title = String(raw.title || '').trim().slice(0, 40);
    const scope = String(raw.scope == null ? '' : raw.scope).trim().slice(0, 120);
    const id = String(raw.id || '').trim() || `cd_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
    return { id, sectionId, type, title, date, scope };
  }

  function load() {
    try {
      if (typeof localStorage === 'undefined') return Array.isArray(memoryFallback) ? memoryFallback.slice() : [];
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(sanitizeItem).filter(Boolean);
    } catch (e) {
      return Array.isArray(memoryFallback) ? memoryFallback.slice() : [];
    }
  }

  function save(list) {
    const clean = (Array.isArray(list) ? list : []).map(sanitizeItem).filter(Boolean);
    memoryFallback = clean.slice();
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function formatDisplayTitle(item) {
    if (!item) return '';
    if (item.title && String(item.title).trim()) return String(item.title).trim();
    const sec = SECTION_MAP[item.sectionId] || SECTION_MAP.general;
    const type = TYPES.includes(item.type) ? item.type : '其他';
    if (sec.baseName.endsWith(type)) return sec.baseName;
    return `${sec.baseName}${type}`;
  }

  function formatMiniLabel(item, nowDate) {
    if (!item) return '';
    const info = calcCountdown(item.date, nowDate);
    if (!info.valid || info.diff < 0) return '';
    const type = TYPES.includes(item.type) ? item.type : '日程';
    if (info.diff === 0) return `今日${type}`;
    if (info.diff === 1) return `明天${type}`;
    return `${type} ${info.diff} 天`;
  }

  function getAllSorted(nowDate) {
    const items = load().map((item) => ({
      ...item,
      section: SECTION_MAP[item.sectionId] || SECTION_MAP.general,
      displayTitle: formatDisplayTitle(item),
      countdown: calcCountdown(item.date, nowDate)
    }));
    items.sort((a, b) => {
      const aExp = a.countdown.diff < 0 ? 1 : 0;
      const bExp = b.countdown.diff < 0 ? 1 : 0;
      if (aExp !== bExp) return aExp - bExp;
      if (aExp === 0) return a.countdown.diff - b.countdown.diff || a.date.localeCompare(b.date);
      return b.countdown.diff - a.countdown.diff;
    });
    return items;
  }

  function getUpcoming(limit, nowDate) {
    const upcoming = getAllSorted(nowDate).filter((x) => x.countdown.valid && x.countdown.diff >= 0);
    return typeof limit === 'number' && limit > 0 ? upcoming.slice(0, limit) : upcoming;
  }

  function getNearestForSection(sectionId, nowDate) {
    if (!sectionId) return null;
    const upcoming = getUpcoming(0, nowDate);
    return upcoming.find((x) => x.sectionId === sectionId) || null;
  }

  function add(input) {
    const item = sanitizeItem({ ...(input || {}), id: '' });
    if (!item) return null;
    const list = load();
    list.push(item);
    save(list);
    return item;
  }

  function update(id, patch) {
    if (!id) return null;
    const list = load();
    const idx = list.findIndex((x) => x.id === id);
    if (idx === -1) return null;
    const merged = sanitizeItem({ ...list[idx], ...(patch || {}), id });
    if (!merged) return null;
    list[idx] = merged;
    save(list);
    return merged;
  }

  function remove(id) {
    if (!id) return false;
    const list = load();
    const next = list.filter((x) => x.id !== id);
    if (next.length === list.length) return false;
    save(next);
    return true;
  }

  function clearExpired(nowDate) {
    const list = load();
    const kept = list.filter((x) => {
      const c = calcCountdown(x.date, nowDate);
      return c.valid && c.diff >= 0;
    });
    const removed = list.length - kept.length;
    if (removed > 0) save(kept);
    return removed;
  }

  function isCollapsed() {
    try {
      if (typeof localStorage !== 'undefined') return localStorage.getItem(COLLAPSE_KEY) === '1';
    } catch (e) {}
    return memoryCollapsed;
  }

  function setCollapsed(val) {
    memoryCollapsed = Boolean(val);
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(COLLAPSE_KEY, memoryCollapsed ? '1' : '0');
    } catch (e) {}
  }

  function verifyPin(pin) {
    return String(pin == null ? '' : pin).trim() === PARENT_PIN;
  }

  function isUnlocked() {
    try {
      if (typeof sessionStorage !== 'undefined') return sessionStorage.getItem(UNLOCK_KEY) === '1';
    } catch (e) {}
    return memoryUnlocked;
  }

  function unlock(pin) {
    if (!verifyPin(pin)) return false;
    memoryUnlocked = true;
    try {
      if (typeof sessionStorage !== 'undefined') sessionStorage.setItem(UNLOCK_KEY, '1');
    } catch (e) {}
    return true;
  }

  function lock() {
    memoryUnlocked = false;
    try {
      if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem(UNLOCK_KEY);
    } catch (e) {}
  }

  function getSectionByFile(pathname) {
    const clean = String(pathname || '').split(/[?#]/)[0];
    const base = clean.slice(clean.lastIndexOf('/') + 1).toLowerCase();
    return FILE_MAP[base] || '';
  }

  return {
    STORAGE_KEY,
    PARENT_PIN,
    SECTIONS,
    SECTION_MAP,
    TYPES,
    formatDateYMD,
    calcCountdown,
    formatDisplayTitle,
    formatMiniLabel,
    load,
    save,
    getAllSorted,
    getUpcoming,
    getNearestForSection,
    add,
    update,
    remove,
    clearExpired,
    isCollapsed,
    setCollapsed,
    verifyPin,
    isUnlocked,
    unlock,
    lock,
    getSectionByFile
  };
});
