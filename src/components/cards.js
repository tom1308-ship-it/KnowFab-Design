import { escapeHtml } from "../js/utils.js";

export function renderKpiCards(items) {
  return `<div class="kpi-grid">${items
    .map(
      (item) => `
      <article class="card">
        <p class="muted">${escapeHtml(item.label)}</p>
        <h3>${escapeHtml(item.value)}</h3>
        <p>${item.hintHtml || escapeHtml(item.hint || "")}</p>
      </article>`
    )
    .join("")}</div>`;
}

export function infoCard(title, content) {
  return `<article class="card"><h4>${escapeHtml(title)}</h4>${content}</article>`;
}
