import { renderTable } from "../../components/tables.js";
import { badge } from "../../components/badges.js";

function toneByStatus(status) {
  if (status === "offen" || status === "Warnung") return "warning";
  if (status === "blockiert" || status === "kritisch") return "error";
  if (status === "OK" || status === "freigegeben") return "success";
  return "info";
}

export function validationView({ data, state }) {
  const hasHardViolations = data.hardViolations.length > 0;
  const openOverrides = data.overrideRequired.filter((item) => item.status === "offen").length;
  const gateState = hasHardViolations ? "blockiert" : openOverrides > 0 ? "freigabefaehig" : "freigegeben";

  const gateLabel =
    gateState === "blockiert"
      ? badge("BLOCKIERT", "error")
      : gateState === "freigabefaehig"
        ? badge("FREIGABEFÄHIG", "warning")
        : badge("FREIGEGEBEN", "success");

  const warningRows = data.validationResults.map((item) => [
    item.id,
    item.type,
    item.description,
    item.recommendation,
    badge(item.status, toneByStatus(item.status))
  ]);

  const preCheckRows = data.validationPreCheck.map((item) => [item.check, badge(item.status, toneByStatus(item.status)), item.detail]);

  const hardViolationRows = data.hardViolations.map((item) => [
    item.id,
    item.rule,
    item.detail,
    badge(item.severity, toneByStatus(item.severity)),
    item.action
  ]);

  const overrideRows = data.overrideRequired.map((item) => [
    item.id,
    item.reason,
    item.owner,
    badge(item.status, toneByStatus(item.status))
  ]);

  const releaseRows = data.releaseByClass.map((item) => [
    item.partClass,
    item.model,
    badge(item.status, toneByStatus(item.status)),
    item.updated
  ]);

  return {
    title: "Validierung",
    description: "Regelprüfung, harte Verstöße, Overrides und Freigabestatus pro Bauteilklasse",
    subline: `Aktives Bauteil: ${state.activePart} · Modell: ${state.currentModel} · Regelwerk: ${state.activeRuleset}`,
    actions: [
      { id: "run-check", label: "Check ausführen", kind: "btn-ghost" },
      { id: "export-pdf", label: "Validierungsreport", kind: "btn" },
      { id: "release", label: "Freigeben", kind: "btn-ghost" }
    ],
    content: `
      <div class="page-section">
        <article class="card release-gate">
          <div class="release-gate-head">
            <div>
              <h3>Freigabeentscheidung</h3>
              <p class="small">Entscheidung auf Basis von harten Verstößen, offenen Overrides und Pre-Check.</p>
            </div>
            <div class="release-state-label">${gateLabel}</div>
          </div>
          <div class="release-traffic">
            <div class="traffic-item ${gateState === "blockiert" ? "active error" : ""}">
              <span class="traffic-dot error"></span>
              <span>BLOCKIERT</span>
            </div>
            <div class="traffic-item ${gateState === "freigabefaehig" ? "active warning" : ""}">
              <span class="traffic-dot warning"></span>
              <span>FREIGABEFÄHIG</span>
            </div>
            <div class="traffic-item ${gateState === "freigegeben" ? "active success" : ""}">
              <span class="traffic-dot success"></span>
              <span>FREIGEGEBEN</span>
            </div>
          </div>
          <div class="release-actions">
            <button class="btn-danger">Freigabe blockieren</button>
            <button class="btn-warning">Freigabefähig markieren</button>
            <button class="btn">Freigeben</button>
          </div>
        </article>

        <div class="validation-top-grid">
          <article class="card">
            <h3>Summary</h3>
            <div class="metric-row">
              <div class="metric-box"><div class="small">Punkte</div><div class="n">${data.validationOverview.points}</div></div>
              <div class="metric-box"><div class="small">Warnungen</div><div class="n">${data.validationOverview.warnings}</div></div>
              <div class="metric-box"><div class="small">Fehler</div><div class="n">${data.validationOverview.errors}</div></div>
            </div>
          </article>
          <article class="card">
            <h3>Regelübersicht</h3>
            <div class="stat-row"><span class="muted">Mindestabstand</span><span>20 mm</span></div>
            <div class="stat-row"><span class="muted">Randabstand</span><span>12 mm</span></div>
            <div class="stat-row"><span class="muted">Zonenprüfung</span><span>OK</span></div>
            <div class="stat-row"><span class="muted">Max. Punktdichte</span><span>8 / 100 cm²</span></div>
          </article>
          <article class="card">
            <h3>Export</h3>
            <div class="export-list">
              <div class="export-item">PDF Bericht</div>
              <div class="export-item">CSV Punktliste</div>
              <div class="export-item">JSON Export</div>
              <div class="export-item">Audit Log</div>
            </div>
          </article>
        </div>

        <article class="card">
          <h3>Pre-Check</h3>
          ${renderTable(["Prüfung", "Status", "Detail"], preCheckRows)}
        </article>

        <article class="card">
          <h3>Harte Verstöße</h3>
          ${renderTable(["Punkt", "Regel", "Detail", "Schwere", "Empfehlung"], hardViolationRows)}
        </article>

        <article class="card">
          <h3>Override-pflichtige Punkte</h3>
          ${renderTable(["Punkt", "Begründung", "Verantwortlich", "Status"], overrideRows)}
        </article>

        <article class="card">
          <h3>Freigabestatus pro Bauteilklasse</h3>
          ${renderTable(["Bauteilklasse", "Modell", "Status", "Aktualisiert"], releaseRows)}
        </article>

        <article class="card">
          <h3>Warnings Table</h3>
          ${renderTable(["ID", "Typ", "Beschreibung", "Empfehlung", "Status"], warningRows)}
        </article>
      </div>
    `
  };
}
