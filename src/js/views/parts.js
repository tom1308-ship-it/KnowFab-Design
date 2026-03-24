import { renderTable } from "../../components/tables.js";
import { badge } from "../../components/badges.js";

function partStatusBadge(status) {
  if (status === "freigegeben") return badge(status, "success");
  if (status === "training nötig") return badge(status, "warning");
  return badge(status, "info");
}

export function partsView({ data, setState }) {
  const fitBadge = (confidence) => {
    if (confidence >= 0.9) return badge(`${Math.round(confidence * 100)}%`, "success");
    if (confidence >= 0.75) return badge(`${Math.round(confidence * 100)}%`, "warning");
    return badge(`${Math.round(confidence * 100)}%`, "error");
  };

  const rows = data.parts.map((part) => [
    part.project,
    part.partLabel,
    part.geometry,
    part.partClass,
    part.recommendedModel || part.appliedModel,
    fitBadge(part.fitConfidence || 0),
    part.generatedPoints == null ? "-" : String(part.generatedPoints),
    partStatusBadge(part.status),
    `<div class="table-action-group"><button class="btn-ghost table-action" data-run-fit-check="${part.name}">Fit-Check</button><button class="btn-ghost table-action" data-open-editor="${part.name}" data-part-model="${part.recommendedModel || part.appliedModel}">Im Editor öffnen</button></div>`
  ]);

  return {
    title: "Bauteile",
    description: "Bauteile projektübergreifend sehen, passendes Modell per Fit-Check bewerten und dann in Review oder Training verzweigen",
    actions: [{ id: "import-part", label: "Bauteil importieren", kind: "btn" }],
    content: `
      <div class="page-section">
        <article class="context-banner">
          <div>
            <p class="context-banner-label">Operativer Ablauf</p>
            <strong>Bauteil auswählen, Fit-Check starten, dann Modell verwenden oder neues Modell ableiten</strong>
            <p class="small">Ein neues Bauteil bekommt nicht automatisch ein fixes Modell. Zuerst wird geprüft, welches Bibliotheksmodell wirklich passt und wie hoch die Konfidenz ist.</p>
          </div>
        </article>
        <article class="card filters">
          <label class="field"><span class="muted">Projekt</span><select><option>Alle</option><option>Fahrzeug A</option><option>Fahrzeug B</option></select></label>
          <label class="field"><span class="muted">Bauteilklasse</span><select><option>Alle</option><option>Seitenteil</option><option>Frontklappe</option><option>Heckklappe</option></select></label>
          <label class="field"><span class="muted">Modell</span><select><option>Alle</option><option>Model_SidePanel_v3</option><option>Model_SidePanel_Narrow_v2</option><option>Model_FrontHood_v2</option><option>Model_FrontHood_Reinforced_v1</option><option>Model_Tailgate_v2</option><option>Model_Tailgate_v1</option></select></label>
          <label class="field"><span class="muted">Status</span><select><option>Alle</option><option>review</option><option>freigegeben</option><option>training nötig</option></select></label>
          <label class="field"><span class="muted">Suche</span><input placeholder="Bauteilname suchen" /></label>
        </article>
        ${renderTable(["Projekt", "Bauteil", "Geometrie", "Bauteilklasse", "Modellvorschlag", "Fit", "Punkte", "Status", "Aktion"], rows)}
      </div>
    `,
    mount(root) {
      root.querySelectorAll("[data-run-fit-check]").forEach((button) => {
        button.addEventListener("click", () => {
          const activePart = button.getAttribute("data-run-fit-check");
          const project = data.parts.find((part) => part.name === activePart)?.project;
          const recommendedModel = data.parts.find((part) => part.name === activePart)?.recommendedModel;

          setState({
            activeView: "fit-check",
            activeProject: project || "Fahrzeug A",
            activePart,
            currentModel: recommendedModel || "Model_SidePanel_v3",
            selectedFitModel: recommendedModel || "Model_SidePanel_v3"
          });
        });
      });

      root.querySelectorAll("[data-open-editor]").forEach((button) => {
        button.addEventListener("click", () => {
          const activePart = button.getAttribute("data-open-editor");
          const currentModel = button.getAttribute("data-part-model");
          const project = data.parts.find((part) => part.name === activePart)?.project;

          setState({
            activeView: "editor",
            activeProject: project || "Fahrzeug A",
            activePart,
            currentModel,
            selectedFitModel: currentModel,
            selectedPoint: "P002"
          });
        });
      });
    }
  };
}
