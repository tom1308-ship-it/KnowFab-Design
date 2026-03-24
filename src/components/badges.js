import { escapeHtml } from "../js/utils.js";

const map = {
  info: "badge-info",
  success: "badge-success",
  warning: "badge-warning",
  error: "badge-error"
};

export function badge(label, tone = "info") {
  return `<span class="badge ${map[tone] || map.info}">${escapeHtml(label)}</span>`;
}
