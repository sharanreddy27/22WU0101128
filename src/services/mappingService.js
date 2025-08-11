// mappingService.js
import { logger } from './loggerMiddleware';

const STORAGE_KEY = 'shortener:mappings';
const DEFAULT_MINUTES = 30;

export function loadAll() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}
function saveAll(arr) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}

export function findByShortcode(code) {
  const all = loadAll();
  return all.find(m => m.shortcode === code);
}

export function addMapping({ shortcode, longUrl, validityMinutes, custom = false }) {
  const all = loadAll();
  if (all.some(m => m.shortcode === shortcode)) {
    const e = new Error('SHORTCODE_TAKEN');
    e.code = 'SHORTCODE_TAKEN';
    throw e;
  }
  const now = new Date();
  const minutes = Number.isInteger(validityMinutes) ? validityMinutes : DEFAULT_MINUTES;
  const expiresAt = new Date(now.getTime() + minutes * 60 * 1000).toISOString();
  const mapping = {
    shortcode,
    longUrl,
    createdAt: now.toISOString(),
    expiresAt,
    custom,
    clicks: []
  };
  all.push(mapping);
  saveAll(all);
  logger.log('CREATE_SHORT', { shortcode, longUrl, expiresAt, custom });
  return mapping;
}

function generateRandomShortcode(length = 6) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
    const arr = new Uint8Array(length);
    window.crypto.getRandomValues(arr);
    return Array.from(arr).map(v => chars[v % chars.length]).join('');
  } else {
    // fallback
    let s = '';
    for (let i = 0; i < length; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return s;
  }
}

export function makeUniqueShortcode(preferred) {
  const all = loadAll();
  if (preferred) {
    // basic validation: alphanumeric 4-16 chars
    if (!/^[A-Za-z0-9]{4,16}$/.test(preferred)) {
      const e = new Error('BAD_SHORTCODE');
      e.code = 'BAD_SHORTCODE';
      throw e;
    }
    if (all.some(m => m.shortcode === preferred)) {
      const e = new Error('SHORTCODE_TAKEN');
      e.code = 'SHORTCODE_TAKEN';
      throw e;
    }
    return preferred;
  }
  // generate avoiding collisions
  for (let i = 0; i < 10; i++) {
    const c = generateRandomShortcode(6);
    if (!all.some(m => m.shortcode === c)) return c;
  }
  // fallback to 8 chars
  let c;
  do {
    c = generateRandomShortcode(8);
  } while (all.some(m => m.shortcode === c));
  return c;
}

export function recordClick(shortcode, clickInfo = {}) {
  const all = loadAll();
  const idx = all.findIndex(m => m.shortcode === shortcode);
  if (idx === -1) return null;
  const record = { timestamp: new Date().toISOString(), ...clickInfo };
  all[idx].clicks.push(record);
  saveAll(all);
  logger.log('CLICK', { shortcode, clickInfo: record });
  return all[idx];
}