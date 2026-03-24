import { badge } from "../../components/badges.js";

function confidenceBadge(confidence) {
  if (confidence >= 0.9) return badge(`${Math.round(confidence * 100)}% Match`, "success");
  if (confidence >= 0.75) return badge(`${Math.round(confidence * 100)}% Match`, "warning");
  return badge(`${Math.round(confidence * 100)}% Match`, "error");
}

export function fitCheckView({ data, state, setState }) {
  const fitCheck = data.fitChecks.find((entry) => entry.part === state.activePart) || data.fitChecks[0];
  const part = data.parts.find((entry) => entry.name === fitCheck?.part) || data.parts[0];
  const selectedCandidate =
    fitCheck?.candidates.find((candidate) => candidate.modelId === state.selectedFitModel) || fitCheck?.candidates[0];

  return {
    title: "Model-Fit-Check",
    description: "Prüft fur ein konkretes Bauteil, welche Modelle aus der Bibliothek wirklich passen und wie hoch die Konfidenz ist",
    subline: `${state.activeProject} > Bauteile > ${part?.partLabel || state.activePart} > Model-Fit-Check`,
    actions: [
      { id: "back-to-parts", label: "Zurück zu Bauteilen", kind: "btn-ghost" },
      { id: "open-library", label: "Zur Modellbibliothek", kind: "btn-ghost" }
    ],
    content: `
      <div class="fit-check-layout">
        <article class="card">
          <h3>Bauteilprofil</h3>
          <div class="project-summary-grid">
            <div class="metric-row-inline"><span>Bauteil</span><strong>${part?.partLabel || state.activePart}</strong></div>
            <div class="metric-row-inline"><span>Klasse</span><strong>${part?.partClass || "Unbekannt"}</strong></div>
            <div class="metric-row-inline"><span>Geometrie</span><strong>${part?.geometry || "Unbekannt"}</strong></div>
          </div>
          <div class="notice">
            <strong>Empfehlung</strong>
            <div class="small">${fitCheck?.summary || "Fur dieses Bauteil sollten passende Modelle aus der Bibliothek bewertet werden."}</div>
          </div>
        </article>

        <div class="candidate-list">
          ${fitCheck.candidates
            .map(
              (candidate) => `
            <article class="card candidate-card ${candidate.modelId === selectedCandidate?.modelId ? "selected" : ""}">
              <div class="candidate-head">
                <div>
                  <h3>${candidate.modelId}</h3>
                  <p>${candidate.family}</p>
                </div>
                ${confidenceBadge(candidate.confidence)}
              </div>
              <div class="confidence-track">
                <span style="width:${Math.round(candidate.confidence * 100)}%"></span>
              </div>
              <div class="candidate-meta">
                <span>${candidate.usage}</span>
                <span>${candidate.referenceParts.join(" · ")}</span>
                <span>${candidate.recommendation}</span>
              </div>
              <div class="notice">
                <strong>Begründung</strong>
                <div class="small">${candidate.reason}</div>
              </div>
              <div class="table-action-group">
                <button class="btn-ghost table-action" data-select-fit-model="${candidate.modelId}">Modell wählen</button>
                <button class="btn table-action" data-use-fit-model="${candidate.modelId}">Im Editor verwenden</button>
                <button class="btn-warning table-action" data-train-from-fit="${candidate.modelId}">Neues Modell ableiten</button>
              </div>
            </article>`
            )
            .join("")}
        </div>
      </div>
    `,
    mount(root) {
      root.querySelectorAll("[data-select-fit-model]").forEach((button) => {
        button.addEventListener("click", () => {
          setState({ selectedFitModel: button.getAttribute("data-select-fit-model") });
        });
      });

      root.querySelectorAll("[data-use-fit-model]").forEach((button) => {
        button.addEventListener("click", () => {
          const nextModel = button.getAttribute("data-use-fit-model");
          setState({
            currentModel: nextModel,
            selectedFitModel: nextModel,
            activeView: "editor"
          });
        });
      });

      root.querySelectorAll("[data-train-from-fit]").forEach((button) => {
        button.addEventListener("click", () => {
          const nextModel = button.getAttribute("data-train-from-fit");
          setState({
            currentModel: nextModel,
            selectedFitModel: nextModel,
            activeView: "training"
          });
        });
      });

      document.querySelector("[data-topbar-action='back-to-parts']")?.addEventListener("click", () => {
        setState({ activeView: "parts" });
      });

      document.querySelector("[data-topbar-action='open-library']")?.addEventListener("click", () => {
        setState({ activeView: "models" });
      });
    }
  };
}
