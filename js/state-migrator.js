/* 小五學生學習平台 — 題庫版本管理、變更紀錄與舊進度無損遷移模組
 * 確保題目 ID 變更、資料格式演進或舊版快取共存時，學生錯題本、連對與學習紀錄絕不失效。
 * 降級保護：localStorage 不可用或資料毀損時安全略過並記錄至 StudyLogger，絕不崩潰。
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.StudyMigrator = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (root) {
  'use strict';

  const SCHEMA_VERSION = 2;
  const MIGRATION_META_KEY = 'study_portal_migration_v2';

  const CONTENT_CHANGELOG = [
    {
      version: '2026.12.27-p2',
      date: '2026-12-27',
      summary: '第四批 P2：加入版本遷移機制、本地環形日誌、無障礙（焦點可見／減動效）、404 子路徑兜底、自動化單元測試與題庫變更檢查。'
    },
    {
      version: '2026.12.27-p1',
      date: '2026-12-27',
      summary: '第四批 P1：多維度規則式難度校準、SM-2 間隔重複、自適應選題、錯題知識點自動歸類、可解釋學習路徑與公平里程碑。'
    },
    {
      version: '2026.12.27-p0',
      date: '2026-12-27',
      summary: '第四批 P0：統一四科 Metadata 與覆蓋率矩陣、內容安全過濾；補齊英文舊庫 393 題解析、標記英文 5B 延伸題、修復數學 HK-U3-06 與動態課次。'
    }
  ];

  /**
   * 題目 ID 變更／合併對照表（舊 ID -> 新 ID）
   * 說明：P0 重複題保留原 ID 相容性；若日後題目改號或整併，只需於此登記即可無損遷移舊進度與錯題本。
   */
  const ID_MIGRATION_MAP = {
    eng: {
      // 重複舊題在進行進度遷移時可自動合併至主題 ID（保留原有連對與錯次）
      'lg-tm-fill-paid': 'c4-t2'
    },
    math: {},
    chi: {},
    gs: {}
  };

  function logWarn(msg, detail) {
    if (root && root.StudyLogger && typeof root.StudyLogger.warn === 'function') {
      root.StudyLogger.warn('migrator', msg, detail);
    }
  }

  function migrateId(subject, id, customMap) {
    const map = (customMap && customMap[subject]) || ID_MIGRATION_MAP[subject] || {};
    let cur = id;
    const visited = new Set();
    while (cur && map[cur] && !visited.has(cur)) {
      visited.add(cur);
      cur = map[cur];
    }
    return cur;
  }

  function migrateIdArray(arr, subject, customMap) {
    if (!Array.isArray(arr)) return { changed: false, value: [] };
    const seen = new Set();
    const out = [];
    let changed = false;
    for (const raw of arr) {
      if (typeof raw !== 'string' || !raw) { changed = true; continue; }
      const next = migrateId(subject, raw, customMap);
      if (next !== raw) changed = true;
      if (!seen.has(next)) {
        seen.add(next);
        out.push(next);
      } else {
        changed = true;
      }
    }
    return { changed, value: out };
  }

  function migrateKeyedObject(obj, subject, customMap, mergeFn) {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return { changed: false, value: {} };
    const out = {};
    let changed = false;
    for (const [k, v] of Object.entries(obj)) {
      const nextKey = migrateId(subject, k, customMap);
      if (nextKey !== k) changed = true;
      if (out[nextKey] !== undefined && typeof mergeFn === 'function') {
        out[nextKey] = mergeFn(out[nextKey], v, nextKey);
        changed = true;
      } else if (v && typeof v === 'object' && !Array.isArray(v) && nextKey !== k) {
        const cloned = Object.assign({}, v);
        if (cloned.id === k) cloned.id = nextKey;
        if (cloned.q && cloned.q.id === k) cloned.q = Object.assign({}, cloned.q, { id: nextKey });
        out[nextKey] = cloned;
      } else {
        out[nextKey] = v;
      }
    }
    return { changed, value: out };
  }

  function mergeMistakeRecord(a, b, nextId) {
    if (!a || typeof a !== 'object') return b;
    if (!b || typeof b !== 'object') return a;
    return Object.assign({}, a, b, {
      id: nextId || a.id || b.id,
      wrongCount: (Number(a.wrongCount) || 1) + (Number(b.wrongCount) || 1),
      streak: Math.max(Number(a.streak) || 0, Number(b.streak) || 0),
      reason: b.reason || a.reason || ''
    });
  }

  function migrateMathDynMistakes(arr) {
    if (!Array.isArray(arr)) return { changed: false, value: [] };
    let changed = false;
    const out = arr.filter(Boolean).map((q) => {
      if (q && q.type === 'DEC') {
        changed = true;
        return Object.assign({}, q, { type: q.strictZeros ? 'RND' : 'CAL' });
      }
      return q;
    });
    return { changed, value: out };
  }

  /**
   * 執行本地進度遷移（可於任意頁面啟動時安全呼叫，具冪等性）
   * @param {Storage} storageOverride 供單元測試注入 mock storage
   * @param {Object} customMap 供單元測試或日後新增 ID 變更規則時傳入
   */
  function migrateAllStates(storageOverride, customMap) {
    const store = storageOverride || (root && root.localStorage);
    if (!store) return { ok: true, skipped: true, reason: 'no_storage', migratedKeys: [] };

    const migratedKeys = [];
    const readJson = (key) => {
      try {
        const raw = store.getItem(key);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        logWarn(`無法解析儲存鍵 ${key}，保留原狀避免資料覆寫`, e);
        return null;
      }
    };
    const writeJson = (key, val) => {
      try {
        store.setItem(key, JSON.stringify(val));
        migratedKeys.push(key);
        return true;
      } catch (e) {
        logWarn(`寫入遷移鍵 ${key} 失敗`, e);
        return false;
      }
    };

    try {
      // 1. 英文狀態 (eng_review_platform_v1)
      const eng = readJson('eng_review_platform_v1');
      if (eng && typeof eng === 'object') {
        let dirty = false;
        if (Array.isArray(eng.seenIds)) {
          const r = migrateIdArray(eng.seenIds, 'eng', customMap);
          if (r.changed) { eng.seenIds = r.value; dirty = true; }
        }
        if (eng.mistakes && typeof eng.mistakes === 'object') {
          const r = migrateKeyedObject(eng.mistakes, 'eng', customMap, mergeMistakeRecord);
          if (r.changed) { eng.mistakes = r.value; dirty = true; }
        }
        if (dirty) {
          eng._schemaVersion = SCHEMA_VERSION;
          writeJson('eng_review_platform_v1', eng);
        }
      }

      // 2. 中文狀態 (chi_review_platform_v1)
      const chi = readJson('chi_review_platform_v1');
      if (chi && typeof chi === 'object') {
        let dirty = false;
        if (chi.seen && typeof chi.seen === 'object') {
          const r = migrateKeyedObject(chi.seen, 'chi', customMap, (a, b) => Boolean(a || b));
          if (r.changed) { chi.seen = r.value; dirty = true; }
        }
        if (chi.mistakes && typeof chi.mistakes === 'object') {
          const r = migrateKeyedObject(chi.mistakes, 'chi', customMap, mergeMistakeRecord);
          if (r.changed) { chi.mistakes = r.value; dirty = true; }
        }
        if (dirty) {
          chi._schemaVersion = SCHEMA_VERSION;
          writeJson('chi_review_platform_v1', chi);
        }
      }

      // 3. 常識狀態 (gs_p5_study_state_v1)
      const gs = readJson('gs_p5_study_state_v1');
      if (gs && typeof gs === 'object') {
        let dirty = false;
        if (Array.isArray(gs.seenIds)) {
          const r = migrateIdArray(gs.seenIds, 'gs', customMap);
          if (r.changed) { gs.seenIds = r.value; dirty = true; }
        }
        if (gs.mistakes && typeof gs.mistakes === 'object') {
          const r = migrateKeyedObject(gs.mistakes, 'gs', customMap, mergeMistakeRecord);
          if (r.changed) { gs.mistakes = r.value; dirty = true; }
        }
        if (dirty) {
          gs._schemaVersion = SCHEMA_VERSION;
          writeJson('gs_p5_study_state_v1', gs);
        }
      }

      // 4. 數學狀態（分散式 keys：mistakes / seen / streaks / reasons / dyn_mistakes）
      const mMist = readJson('math_review_mistakes_v1');
      if (Array.isArray(mMist)) {
        const r = migrateIdArray(mMist, 'math', customMap);
        if (r.changed) writeJson('math_review_mistakes_v1', r.value);
      }
      const mSeen = readJson('math_review_seen_v1');
      if (Array.isArray(mSeen)) {
        const r = migrateIdArray(mSeen, 'math', customMap);
        if (r.changed) writeJson('math_review_seen_v1', r.value);
      }
      const mStreaks = readJson('math_review_streaks_v1');
      if (mStreaks && typeof mStreaks === 'object') {
        const r = migrateKeyedObject(mStreaks, 'math', customMap, (a, b) => Math.max(Number(a) || 0, Number(b) || 0));
        if (r.changed) writeJson('math_review_streaks_v1', r.value);
      }
      const mReasons = readJson('math_review_reasons_v1');
      if (mReasons && typeof mReasons === 'object') {
        const r = migrateKeyedObject(mReasons, 'math', customMap, (a, b) => b || a);
        if (r.changed) writeJson('math_review_reasons_v1', r.value);
      }
      const mDyn = readJson('math_review_dyn_mistakes_v1');
      if (Array.isArray(mDyn)) {
        const r = migrateMathDynMistakes(mDyn);
        if (r.changed) writeJson('math_review_dyn_mistakes_v1', r.value);
      }

      // 4b. 普通話狀態 (pth_review_platform_v3)
      const pth = readJson('pth_review_platform_v3');
      if (pth && typeof pth === 'object') {
        let dirty = false;
        if (Array.isArray(pth.seenIds)) {
          const r = migrateIdArray(pth.seenIds, 'pth', customMap);
          if (r.changed) { pth.seenIds = r.value; dirty = true; }
        }
        if (pth.mistakes && typeof pth.mistakes === 'object') {
          const r = migrateKeyedObject(pth.mistakes, 'pth', customMap, mergeMistakeRecord);
          if (r.changed) { pth.mistakes = r.value; dirty = true; }
        }
        if (dirty) {
          pth._schemaVersion = SCHEMA_VERSION;
          writeJson('pth_review_platform_v3', pth);
        }
      }

      // 5. SM-2 排程儲存 (study_sm2_schedule_v1)
      const sm2 = readJson('study_sm2_schedule_v1');
      if (sm2 && sm2.items && typeof sm2.items === 'object') {
        let dirty = false;
        const nextItems = {};
        for (const [k, item] of Object.entries(sm2.items)) {
          if (!item || !item.subject || !item.id) continue;
          const mappedId = migrateId(item.subject, item.id, customMap);
          const nextKey = `${item.subject}::${mappedId}`;
          if (mappedId !== item.id || nextKey !== k) dirty = true;
          nextItems[nextKey] = Object.assign({}, item, { id: mappedId });
        }
        if (dirty) {
          sm2.items = nextItems;
          writeJson('study_sm2_schedule_v1', sm2);
        }
      }

      // 記錄遷移完成版本
      try {
        store.setItem(MIGRATION_META_KEY, JSON.stringify({
          schemaVersion: SCHEMA_VERSION,
          bankVersion: CONTENT_CHANGELOG[0].version,
          lastCheckedAt: Date.now()
        }));
      } catch (e) {}

      return { ok: true, schemaVersion: SCHEMA_VERSION, migratedKeys };
    } catch (err) {
      logWarn('執行進度遷移時發生例外，已安全中止', err);
      return { ok: false, error: String(err && err.message || err), migratedKeys };
    }
  }

  // 瀏覽器載入時自動執行冪等遷移
  if (root && root.localStorage) {
    try { migrateAllStates(root.localStorage); } catch (e) {}
  }

  return {
    SCHEMA_VERSION,
    MIGRATION_META_KEY,
    CONTENT_CHANGELOG,
    ID_MIGRATION_MAP,
    migrateId,
    migrateIdArray,
    migrateKeyedObject,
    migrateAllStates
  };
});
