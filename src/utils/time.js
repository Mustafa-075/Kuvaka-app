export function timeNowISO() {
  return new Date().toISOString();
}

export function niceTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString();
}
