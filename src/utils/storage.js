const DB_NAME = 'yatranext_app_db';
const DB_VERSION = 1;
const STORE_NAME = 'kv';

export const STORAGE_KEYS = {
  SAVED_TRIPS: 'yatranext_saved_trips_v1',
  INQUIRIES: 'yatranext_inquiries_v1',
  INQUIRY_FORM_DRAFT: 'yatranext_inquiry_form_draft_v1',
  LAST_SEARCH: 'yatranext_last_search_v1',
  RECENT_SEARCHES: 'yatranext_recent_searches_v1',
  CUSTOM_ROUTES: 'yatranext_custom_routes_v1',
  PLANNER_PREFS: 'yatranext_planner_prefs_v1',
  REVIEWS: 'yatranext_reviews_v1',
};

function openAppDb() {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeToIndexedDb(key, value) {
  const db = await openAppDb();
  if (!db) return;

  await new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function readFromIndexedDb(key) {
  const db = await openAppDb();
  if (!db) return undefined;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const request = store.get(key);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(undefined);
    } catch {
      resolve(undefined);
    }
  });
}

export function readStoredValue(key, fallback, validator) {
  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (validator && !validator(parsed)) {
      return fallback;
    }
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function writeStoredValue(key, value) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors gracefully
  }

  void writeToIndexedDb(key, value);
}
