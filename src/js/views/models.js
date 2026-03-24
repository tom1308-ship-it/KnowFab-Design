import { renderTable } from "../../components/tables.js";
import { badge } from "../../components/badges.js";

function modelStatusBadge(status) {
  if (status === "bereit") return badge(status, "success");
  if (status === "training") return badge(status, "warning");
  return badge(status, "info");
}

export function modelsView({ data, state, setState }) {
  const fitCheck = data.fitChecks.find((entry) => entry.part === state.activePart);
  const rows = data.modelCatalog.map((model) => [
    model.id,
    model.partClass,
    model.family,
    modelStatusBadge(model.trainingStatus),
    model.bestFor,
    model.referenceParts.join(" · "),
    `${model.precision.toFixed(2)} / ${model.recall.toFixed(2)} / ${model.f1.toFixed(2)}`,
    model.active ? badge("in Bibliothek", "info") : badge("nur Referenz", "warning")
  ]);

  return {
    title: "Modellbibliothek",
    description: "Bibliothek mit mehreren Modellen pro Bauteilfamilie, aus der per Fit-Check ein passendes Modell gewählt wird",
    actions: [
      { id: "new-model", label: "Neues Modell", kind: "btn" },
      { id: "go-fit-check", label: "Aktives Bauteil prüfen", kind: "btn-ghost" }
    ],
    content: `
      <div class="page-section">
        <article class="card">
          <h3>Bibliothekslogik</h3>
          <div class="notice"><strong>Prinzip</strong><div class="small">Es gibt mehrere Modelle je Bauteilfamilie. Ein neues Bauteil bekommt nicht automatisch ein Modell, sondern erst einen Fit-Check gegen die Bibliothek.</div></div>
          ${
            fitCheck
              ? `<div class="notice"><strong>Aktives Bauteil</strong><div class="small">${state.activePart}: ${fitCheck.summary}</div></div>`
              : ""
          }
        </article>
        ${renderTable(["Modell", "Bauteilklasse", "Familie", "Status", "Geeignet fur", "Referenzbauteile", "Precision / Recall / F1", "Bibliothek"], rows)}
      </div>
    `,
    mount() {
      document.querySelector("[data-topbar-action='go-fit-check']")?.addEventListener("click", () => {
        setState({ activeView: "fit-check" });
      });
    }
  };
}
