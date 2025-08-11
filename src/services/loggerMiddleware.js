// loggerMiddleware.js (fallback)
// If you have the official middleware; replace this file with it.
// The app calls logger.log(event, payload) everywhere.

const LOG_KEY = 'shortener:logs';

export const logger = {
  log: (event, payload = {}) => {
    try {
      const logs = JSON.parse(localStorage.getItem(LOG_KEY) || '[]');
      logs.push({ event, payload, ts: new Date().toISOString() });
      localStorage.setItem(LOG_KEY, JSON.stringify(logs));
    } catch (e) {
      // Silent fail (do not console.log)
    }
  }
};