import { escapeHtml } from "../js/utils.js";

export function inputField({ label, value = "", placeholder = "", id = "" }) {
  return `
    <label class="field">
      <span class="muted">${escapeHtml(label)}</span>
      <input id="${escapeHtml(id)}" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}" />
    </label>
  `;
}

export function textareaField({ label, value = "", id = "" }) {
  return `
    <label class="field">
      <span class="muted">${escapeHtml(label)}</span>
      <textarea id="${escapeHtml(id)}" rows="3">${escapeHtml(value)}</textarea>
    </label>
  `;
}
