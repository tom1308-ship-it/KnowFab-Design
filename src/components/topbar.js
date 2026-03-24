import { escapeHtml } from "../js/utils.js";

export function renderTopbar({ title, description, subline = "", actions = [] }) {
  return `
    <div class="page-header">
      <h1>${escapeHtml(title)}</h1>
      <p>${escapeHtml(description)}</p>
      ${subline ? `<p class="topbar-subline">${escapeHtml(subline)}</p>` : ""}
    </div>
    <div class="topbar-actions">
      ${actions
        .map(
          (action) =>
            `<button class="${action.kind || "btn-ghost"}" data-topbar-action="${action.id}">${escapeHtml(action.label)}</button>`
        )
        .join("")}
    </div>
  `;
}
