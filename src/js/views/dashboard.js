import { badge } from "../../components/badges.js";
import { renderTable } from "../../components/tables.js";

export function dashboardView({ data }) {
  const activeModels = data.modelCatalog.filter((m) => m.active).length;
  const reviewParts = data.projectParts.filter((part) => part.status === "Review").length;
  const openTrainings = data.projectParts.filter((part) => part.status === "Training").length;

  const kpis = [
    { label: "Aktive Projekte", value: String(data.projects.length), hintHtml: badge("fahrzeugbezogen", "info") },
    { label: "Bauteilklassen", value: String(data.partClasses.length), hintHtml: badge("modellgebunden", "info") },
    { label: "Modelle aktiv", value: `${activeModels}/${data.modelCatalog.length}`, hintHtml: badge("bauteiltypbezogen", "success") },
    { label: "Offene Reviews", value: String(reviewParts), hintHtml: badge("prüfen", "warning") },
    { label: "Trainingsbedarf", value: String(openTrainings), hintHtml: badge("heute", "error") }
  ];

  const projectRows = data.projects.map((project) => [project.name, badge(project.status, project.status === "Aktiv" ? "success" : "warning"), String(project.parts), `${project.models} Modelle`]);

  const classRows = data.partClasses.map((item) => [item.name, String(item.models), item.activeModel]);

  const workflowCards = [
    {
      step: "1. Bauteil",
      title: "Neues Bauteil in den Projektkontext bringen",
      text: "Ein neues CAD-Bauteil wird einem Projekt zugeordnet, geometrisch beschrieben und als Seitenteil, Frontklappe oder Heckklappe eingeordnet.",
      points: ["Projekt und Bauteilklasse festlegen", "Geometrie und Revision prüfen", "Bauteil für Matching vorbereiten"]
    },
    {
      step: "2. Modellbibliothek",
      title: "Passende Modelle aus der Bibliothek betrachten",
      text: "Für jede Bauteilfamilie gibt es mehrere Modelle. Sie unterscheiden sich nach Geometriefamilie, Referenzbauteilen und Einsatzbereich.",
      points: ["Mehrere Modelle je Bauteilfamilie", "Referenzbauteile und Eignung sichtbar", "Kein starres Alt-/Neu-Modell"]
    },
    {
      step: "3. Fit-Check",
      title: "System prüft, welches Modell wirklich passt",
      text: "Der Fit-Check vergleicht das neue Bauteil mit den Bibliotheksmodellen und zeigt Konfidenz, Begründung und Handlungsempfehlung.",
      points: ["Best Match mit Konfidenz", "Grenzfälle für manuelles Review", "Schwache Treffer als Trainingskandidaten"]
    },
    {
      step: "4. Review im Editor",
      title: "Geeignetes Modell im 3D Review verwenden",
      text: "Wenn die Passung ausreicht, wird das Modell auf das Bauteil angewendet und die erzeugten Punkte im Editor geprüft, bestätigt oder korrigiert.",
      points: ["Punkte visuell prüfen", "Warnungen und Konflikte bewerten", "Freigabe oder Nacharbeit entscheiden"]
    },
    {
      step: "5. Training",
      title: "Neues Modell aus ähnlichen Bauteilen ableiten",
      text: "Wenn kein Bibliotheksmodell ausreichend passt, wird aus ähnlichen Referenzbauteilen ein neues Modell oder eine neue Modellfamilie aufgebaut.",
      points: ["Seed-Modelle als Ausgangspunkt", "Ähnliche Referenzbauteile zusammenstellen", "Neue Modellfamilie evaluieren"]
    }
  ];
  const selectedWorkflow = workflowCards[0];

  return {
    title: "Dashboard",
    description: "Überblick über Fahrzeugprojekte, ihre Bauteile und den aktuellen Engineering-Status",
    actions: [
      { id: "export", label: "Export", kind: "btn-ghost" },
      { id: "save", label: "Speichern", kind: "btn-ghost" },
      { id: "new-project", label: "Neues Projekt", kind: "btn" }
    ],
    content: `
      <div class="page-section">
        <div class="kpi-grid kpi-grid-5">
          ${kpis
            .map(
              (item) => `
            <article class="card">
              <p class="muted">${item.label}</p>
              <h3>${item.value}</h3>
              <p>${item.hintHtml}</p>
            </article>`
            )
            .join("")}
        </div>

        <div class="dashboard-main-grid">
          <article class="card">
            <h3>Engineering-Workflow</h3>
            <div class="workflow-steps workflow-selector">
              ${workflowCards
                .map(
                  (item) => `
                <button class="workflow-step ${item.step === selectedWorkflow.step ? "active" : ""}" data-workflow-step="${item.step}">
                  ${item.step}
                </button>`
                )
                .join("")}
            </div>
            <article class="workflow-card" data-workflow-panel>
              <p class="workflow-card-step">${selectedWorkflow.step}</p>
              <h4 data-workflow-title>${selectedWorkflow.title}</h4>
              <p class="small" data-workflow-text>${selectedWorkflow.text}</p>
              <div class="workflow-chip-row" data-workflow-points>
                ${selectedWorkflow.points.map((point) => `<span class="workflow-chip">${point}</span>`).join("")}
              </div>
            </article>
            <ul class="activity-list">
              <li class="list-item"><strong>Fahrzeug A · Seitenteil Links</strong><div class="small">Fit-Check ergibt 93 % Match auf Model_SidePanel_v3. Das Bauteil ist ein klarer Kandidat für direktes Review im Editor.</div></li>
              <li class="list-item"><strong>Fahrzeug A · Frontklappe</strong><div class="small">Die Modellbibliothek liefert ein stabiles Match auf Model_FrontHood_v2. Das Modell kann ohne neues Training verwendet werden.</div></li>
              <li class="list-item"><strong>Fahrzeug B · Heckklappe</strong><div class="small">Kein Bibliotheksmodell passt ausreichend. Das Bauteil sollte über ähnliche Heckklappen als neue Modellfamilie trainiert werden.</div></li>
            </ul>
          </article>
          <article class="card">
            <h3>Projektstatus</h3>
            ${renderTable(["Projekt", "Status", "Bauteile", "Modelle"], projectRows)}
          </article>
          <article class="card">
            <h3>Bauteilklassen & aktive Modelle</h3>
            ${renderTable(["Bauteilklasse", "Modelle", "Aktives Modell"], classRows)}
          </article>
        </div>
      </div>
    `,
    mount(root) {
      const workflowCardsByStep = Object.fromEntries(workflowCards.map((item) => [item.step, item]));
      const titleNode = root.querySelector("[data-workflow-title]");
      const textNode = root.querySelector("[data-workflow-text]");
      const pointsNode = root.querySelector("[data-workflow-points]");

      root.querySelectorAll("[data-workflow-step]").forEach((button) => {
        button.addEventListener("click", () => {
          const next = workflowCardsByStep[button.getAttribute("data-workflow-step")];
          if (!next || !titleNode || !textNode || !pointsNode) return;

          root.querySelectorAll("[data-workflow-step]").forEach((item) => item.classList.remove("active"));
          button.classList.add("active");

          const stepLabel = root.querySelector("[data-workflow-panel] .workflow-card-step");
          if (stepLabel) stepLabel.textContent = next.step;
          titleNode.textContent = next.title;
          textNode.textContent = next.text;
          pointsNode.innerHTML = next.points.map((point) => `<span class="workflow-chip">${point}</span>`).join("");
        });
      });
    }
  };
}
