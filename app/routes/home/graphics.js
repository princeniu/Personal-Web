// Avoid loading the WebGL bundles at all on a constrained device or network.
export function shouldSkipForDevice() {
  if (typeof navigator === 'undefined') return false;
  const memory = navigator.deviceMemory; // not on every browser
  if (typeof memory === 'number' && memory > 0 && memory < 4) return true;
  const conn = navigator.connection;
  if (conn?.saveData) return true;
  if (conn?.effectiveType && /^(slow-2g|2g)$/.test(conn.effectiveType)) return true;
  return false;
}
