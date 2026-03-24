import { editorToolbar } from "../../components/toolbar.js";
import { badge } from "../../components/badges.js";

function statusBadge(status) {
  if (status === "ok") return badge("OK", "success");
  if (status === "warning") return badge("Warnung", "warning");
  if (status === "error") return badge("Fehler", "error");
  if (status === "manual") return badge("Manuell", "info");
  return badge("KI Vorschlag", "info");
}

function markerClass(point) {
  if (point.status === "ok") return "ok";
  if (point.status === "warning") return "warning";
  if (point.status === "error") return "error";
  if (point.status === "manual") return "manual";
  return point.source === "ki" ? "ki" : "manual";
}

function pointPosition(pointId) {
  const positions = {
    P001: { x: 28, y: 32 },
    P002: { x: 42, y: 40 },
    P003: { x: 49, y: 44 },
    P004: { x: 62, y: 54 },
    P005: { x: 71, y: 58 }
  };
  return positions[pointId] || { x: 30, y: 30 };
}

export function editorView({ state, data, setState }) {
  const selected = data.weldPoints.find((p) => p.id === state.selectedPoint) || data.weldPoints[1];
  const activePartData = data.parts.find((part) => part.name === state.activePart);
  const statusText = {
    ok: "OK",
    warning: "Warnung",
    manual: "KI Vorschlag",
    error: "Regelverletzung"
  };

  return {
    title: "3D Editor",
    description: "Bearbeitung im Kontext des gewählten Bauteils mit KI-Vorschlägen, manuellen Korrekturen und Regelprüfung",
    subline: `${state.activeProject} > Bauteile > ${activePartData?.partLabel || state.activePart} > 3D Review    Bauteilklasse: ${activePartData?.partClass || "Unbekannt"}    Modell: ${state.currentModel}    Regelwerk: ${state.activeRuleset}`,
    actions: [
      { id: "undo", label: "Undo", kind: "btn-ghost" },
      { id: "redo", label: "Redo", kind: "btn-ghost" },
      { id: "back-to-parts", label: "Zurück zu Bauteilen", kind: "btn-ghost" },
      { id: "save", label: "Speichern", kind: "btn" },
      { id: "validate", label: "Validieren", kind: "btn-ghost" },
      { id: "export", label: "Export", kind: "btn-ghost" }
    ],
    content: `
      <div class="editor-layout">
        <aside class="editor-panel leftPanel">
          <h3>Punktliste</h3>
          <label class="field"><span class="muted">Suche</span><input placeholder="Punkt-ID oder Zone suchen" /></label>
          <div class="cad-filter-box">
            <label><input type="checkbox" checked /> KI Punkte</label><br />
            <label><input type="checkbox" checked /> Manuelle Punkte</label><br />
            <label><input type="checkbox" checked /> Warnungen</label><br />
            <label><input type="checkbox" checked /> Regelverletzungen</label>
          </div>
          <div class="tree-list">
            ${data.weldPoints
              .map(
                (point) => `
              <button class="tree-item ${state.selectedPoint === point.id ? "active" : ""}" data-point-id="${point.id}">
                <strong>${point.id}</strong> - ${statusText[point.status] || "KI Vorschlag"}
                <span class="muted">${point.confidence == null ? "Conf - " : `Conf ${point.confidence.toFixed(2)}`}</span>
              </button>`
              )
              .join("")}
          </div>
          <div class="editor-summary">
            <div class="cad-status-note">Gesamt: 184</div>
            <div class="cad-status-note">KI gesetzt: 171</div>
            <div class="cad-status-note">Manuell: 13</div>
          </div>
        </aside>

        <section class="viewport-wrap centerPanel">
          <div class="viewport-toolbar">
            ${editorToolbar({ heatmapEnabled: state.heatmapEnabled })}
          </div>
          <div class="viewport">
            <div class="part-shape"></div>
            <div class="slot" style="left:26%;top:32%;width:82px;height:40px"></div>
            <div class="slot" style="left:46%;top:26%;width:118px;height:54px"></div>
            <div class="slot" style="left:65%;top:43%;width:88px;height:44px"></div>
            <div class="slot" style="left:34%;top:60%;width:104px;height:54px"></div>
            <div class="no-go-zone"></div>
            <div class="heatmap-layer ${state.heatmapEnabled ? "enabled" : ""}"></div>

            <div class="conflict-line warning" style="left:42%;top:40%;width:8.5%;transform:rotate(26deg);"></div>
            <div class="conflict-line error" style="left:49%;top:44%;width:14%;transform:rotate(20deg);"></div>

            ${data.weldPoints
              .map((point) => {
                const pos = pointPosition(point.id);
                return `<button class="point-marker ${markerClass(point)} ${state.selectedPoint === point.id ? "active" : ""}" data-point-id="${point.id}" style="left:${pos.x}%;top:${pos.y}%;"></button>`;
              })
              .join("")}
          </div>
          <div class="status-bar">
            <span>Punkte: 184</span>
            <span>Warnungen: 2</span>
            <span>Fehler: 0</span>
            <span>Änderungen: nicht gespeichert</span>
            <span>Regelwerk: RW_Steel_20mm</span>
          </div>
        </section>

        <aside class="editor-panel rightPanel">
          <h3>Punktdetails</h3>
          <label class="field"><span class="muted">ID</span><input class="input" value="${selected.id}" /></label>
          <label class="field"><span class="muted">Typ</span><input class="input" value="${selected.type}" /></label>
          <label class="field"><span class="muted">Koordinaten</span><input class="input" value="X ${selected.coords.x} · Y ${selected.coords.y} · Z ${selected.coords.z}" /></label>
          <label class="field"><span class="muted">Confidence</span><input class="input" value="${selected.confidence == null ? "–" : selected.confidence.toFixed(2)}" /></label>
          <label class="field"><span class="muted">Regelprüfung</span><input class="input" value="Mindestabstand unterschritten" /></label>
          <label class="field"><span class="muted">Override / Kommentar</span><textarea class="input" rows="3" placeholder="Begründung für bewusstes Abweichen vom Regelwerk">${selected.rationale}</textarea></label>

          <div class="editor-actions">
            <button class="tool tool-primary">Bestätigen</button>
            <button class="tool">Verschieben</button>
            <button class="tool tool-danger">Löschen</button>
          </div>
        </aside>
      </div>
    `,
    mount(root) {
      root.querySelectorAll("[data-point-id]").forEach((element) => {
        element.addEventListener("click", () => {
          setState({ selectedPoint: element.getAttribute("data-point-id"), unsavedChanges: true });
        });
      });

      root.querySelector("[data-editor-action='heatmap']")?.addEventListener("click", () => {
        setState({ heatmapEnabled: !state.heatmapEnabled });
      });

      document.querySelector("[data-topbar-action='back-to-parts']")?.addEventListener("click", () => {
        setState({ activeView: "parts" });
      });
    }
  };
}
