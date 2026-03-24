export function reportsView({ data }) {
  return {
    title: "Reports",
    description: "Dokumentation, Nachweise und Exporte",
    actions: [{ id: "new-report", label: "Neuer Report", kind: "btn" }],
    content: `
      <div class="page-section">
        <article class="card filters">
          <label class="field"><span class="muted">Projekt</span><select><option>Alle Projekte</option><option>TK_China_2026</option></select></label>
          <label class="field"><span class="muted">Datum</span><select><option>Letzte 30 Tage</option><option>Letzte 90 Tage</option></select></label>
          <label class="field"><span class="muted">Reporttyp</span><select><option>Alle</option><option>Freigabe</option><option>Audit</option><option>Modellgüte</option></select></label>
          <label class="field"><span class="muted">Suche</span><input placeholder="Reportname suchen" /></label>
        </article>
        <div class="reports-grid">
          ${data.reports
            .map(
              (item) => `
            <article class="card">
              <h4>${item}</h4>
              <p class="muted">Zugriff und Download</p>
              <button class="btn-ghost">Öffnen</button>
            </article>`
            )
            .join("")}
        </div>
      </div>
    `
  };
}
