/* 小五學生學習平台 — 本地環形緩衝錯誤日誌模組（純本地排查，絕不上傳、不匯出）
 * 降級保護：捕獲未處理錯誤與 Speech / Canvas / Storage / IndexedDB 不可用異常，確保頁面不崩潰。
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.StudyLogger = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (root) {
  'use strict';

  const MAX_ENTRIES = 50;
  const buffer = new Array(MAX_ENTRIES);
  let head = 0;
  let count = 0;
  let seq = 0;

  function sanitizeMsg(val) {
    if (val instanceof Error) return `${val.name}: ${val.message}`.slice(0, 240);
    if (typeof val === 'string') return val.slice(0, 240);
    try { return JSON.stringify(val).slice(0, 240); }
    catch (e) { return String(val).slice(0, 240); }
  }

  function push(level, source, message, detail) {
    const entry = {
      seq: ++seq,
      ts: Date.now(),
      level: String(level || 'info'),
      source: String(source || 'app').slice(0, 48),
      message: sanitizeMsg(message),
      detail: detail !== undefined ? sanitizeMsg(detail) : ''
    };
    buffer[head] = entry;
    head = (head + 1) % MAX_ENTRIES;
    if (count < MAX_ENTRIES) count++;
    return entry;
  }

  function getEntries() {
    const out = [];
    const start = (head - count + MAX_ENTRIES) % MAX_ENTRIES;
    for (let i = 0; i < count; i++) {
      const item = buffer[(start + i) % MAX_ENTRIES];
      if (item) out.push(Object.assign({}, item));
    }
    return out;
  }

  function clear() {
    for (let i = 0; i < MAX_ENTRIES; i++) buffer[i] = undefined;
    head = 0;
    count = 0;
  }

  /** 安全執行高風險或可能缺能力的瀏覽器操作（Speech / Canvas / IndexedDB / Storage） */
  function safeCall(source, fn, fallbackValue) {
    try {
      return fn();
    } catch (err) {
      push('warn', source, err);
      return fallbackValue;
    }
  }

  /** 偵測瀏覽器關鍵能力（供降級提示與排查，不拋錯） */
  function detectCapabilities() {
    const caps = {
      localStorage: false,
      indexedDB: false,
      speechSynthesis: false,
      canvas2d: false,
      serviceWorker: false
    };
    safeCall('cap:localStorage', () => {
      if (root && root.localStorage) {
        const k = '__study_cap_test__';
        root.localStorage.setItem(k, '1');
        root.localStorage.removeItem(k);
        caps.localStorage = true;
      }
    });
    safeCall('cap:indexedDB', () => {
      caps.indexedDB = Boolean(root && root.indexedDB);
    });
    safeCall('cap:speech', () => {
      caps.speechSynthesis = Boolean(root && root.speechSynthesis && typeof root.SpeechSynthesisUtterance === 'function');
    });
    safeCall('cap:canvas', () => {
      if (root && root.document && typeof root.document.createElement === 'function') {
        const c = root.document.createElement('canvas');
        caps.canvas2d = Boolean(c && typeof c.getContext === 'function' && c.getContext('2d'));
      }
    });
    safeCall('cap:sw', () => {
      caps.serviceWorker = Boolean(root && root.navigator && 'serviceWorker' in root.navigator);
    });
    return caps;
  }

  // 在瀏覽器環境自動掛載全域錯誤捕獲（純本地記錄，不上傳）
  if (root && typeof root.addEventListener === 'function') {
    try {
      root.addEventListener('error', (ev) => {
        push('error', 'window.error', ev && (ev.message || (ev.error && ev.error.message)) || 'Unknown script error', ev && ev.filename ? `${ev.filename}:${ev.lineno}` : '');
      });
      root.addEventListener('unhandledrejection', (ev) => {
        push('error', 'unhandledrejection', ev && ev.reason ? ev.reason : 'Unhandled promise rejection');
      });
    } catch (e) {}
  }

  return {
    MAX_ENTRIES,
    log: (source, msg, detail) => push('info', source, msg, detail),
    warn: (source, msg, detail) => push('warn', source, msg, detail),
    error: (source, msg, detail) => push('error', source, msg, detail),
    getEntries,
    size: () => count,
    clear,
    safeCall,
    detectCapabilities
  };
});
