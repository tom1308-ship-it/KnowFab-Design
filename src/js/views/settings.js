import { inputField } from "../../components/forms.js";

export function settingsView() {
  return {
    title: "Einstellungen",
    description: "System, Standardwerte und Editor-Verhalten",
    actions: [{ id: "save-settings", label: "Speichern", kind: "btn" }],
    content: `
      <div class="settings-grid">
        <article class="card">
          <h3>Allgemein</h3>
          ${inputField({ label: "Mandant", value: "knowfab Design Demo Tenant" })}
          ${inputField({ label: "Standardprojekt", value: "TK_China_2026" })}
          ${inputField({ label: "Standardregelwerk", value: "RW_Steel_20mm" })}
        </article>
        <article class="card">
          <h3>Editor Verhalten</h3>
          <div class="toggle-row"><span>Live-Regelprüfung</span><span class="toggle-dot"></span></div>
          <div class="toggle-row"><span>Snap aktiv</span><span class="toggle-dot"></span></div>
          <div class="toggle-row"><span>Heatmap standardmäßig anzeigen</span><span class="toggle-dot"></span></div>
          <div class="toggle-row"><span>Änderungen protokollieren</span><span class="toggle-dot"></span></div>
        </article>
      </div>
    `
  };
}
