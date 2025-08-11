export function isValidUrl(v) {
  try {
    new URL(v);
    return true;
  } catch {
    return false;
  }
}
export function isValidShortcode(s) {
  if (!s) return false;
  return /^[A-Za-z0-9]{4,16}$/.test(s);
}
export function toIntOrNull(v) {
  const n = parseInt(v, 10);
  return Number.isNaN(n) ? null : n;
}