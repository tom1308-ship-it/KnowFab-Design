export function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function fmtPercent(value) {
  return `${Math.round(value * 100)}%`;
}

export function byId(id) {
  return document.getElementById(id);
}
