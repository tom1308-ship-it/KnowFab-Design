import { renderTable } from "../../components/tables.js";
import { badge } from "../../components/badges.js";

function statusBadge(status) {
  if (status === "Fertig") return badge(status, "success");
  if (status === "Training") return badge(status, "warning");
  return badge(status, "info");
}

function modelForPart(partName, data) {
  return data.projectParts.find((part) => part.part === partName)?.model || "Model_SidePanel_v3";
}

export function projectsView({ data, state, setState }) {
  const activeProject = data.projects.find((project) => project.name === state.activeProject) || data.projects[0];
  const projectSummary = data.projects.map((project) => {
    const projectParts = data.projectParts.filter((part) => part.project === project.name);
    const reviewCount = projectParts.filter((part) => part.status === "Review").length;
    const trainingCount = projectParts.filter((part) => part.status === "Training").length;

    return {
      ...project,
      reviewCount,
      trainingCount
    };
  });

  return {
    title: "Projektübersicht",
    description: "Projektliste mit Filtern und aufklappbaren Bauteilen als schneller Einstieg in den passenden Arbeitskontext",
    actions: [
      { id: "save-project", label: "Speichern", kind: "btn" },
      { id: "new-project", label: "Neues Projekt", kind: "btn-ghost" }
    ],
    content: `
      <div class="page-section">
        <article class="project-list-panel card full-width">
          <div class="project-list-head">
            <div>
              <h3>Projekte</h3>
            </div>
            <span class="project-count">${data.projects.length} Projekte</span>
          </div>

          <div class="project-toolbar">
            <label class="field">
              <span class="muted">Suche</span>
              <input data-project-search placeholder="Projekt, Organisation oder Bauteil suchen" />
            </label>
            <label class="field">
              <span class="muted">Status</span>
              <select data-project-status>
                <option value="Alle">Alle</option>
                <option value="Aktiv">Aktiv</option>
                <option value="Review">Review</option>
                <option value="Training">Training</option>
              </select>
            </label>
            <label class="field">
              <span class="muted">Bauteilklasse</span>
              <select data-part-class>
                <option value="Alle">Alle</option>
                <option value="Seitenteil">Seitenteil</option>
                <option value="Frontklappe">Frontklappe</option>
                <option value="Heckklappe">Heckklappe</option>
              </select>
            </label>
          </div>

          <div class="project-list" data-project-list>
            ${projectSummary
              .map(
                (project) => `
              <details
                class="project-tree ${project.name === activeProject.name ? "active" : ""}"
                data-project-group
                data-project-name="${project.name.toLowerCase()}"
                data-project-organization="${project.organization.toLowerCase()}"
                data-project-status-value="${project.status}"
                ${project.name === activeProject.name ? "open" : ""}
              >
                <summary class="project-tree-summary" data-project-switch="${project.name}">
                  <div class="project-list-top">
                    <div class="project-tree-title">
                      <span class="project-tree-caret" aria-hidden="true"></span>
                      <strong>${project.name}</strong>
                    </div>
                    ${badge(project.status, project.status === "Aktiv" ? "success" : project.status === "Training" ? "warning" : "info")}
                  </div>
                  <div class="project-list-meta">${project.category} · ${project.organization}</div>
                  <div class="project-list-stats">
                    <span>${project.parts} Bauteile</span>
                    <span>${project.models} Modelle</span>
                    <span>${project.reviewCount} Reviews</span>
                    <span>${project.trainingCount} Training</span>
                  </div>
                </summary>
                <div class="project-tree-children">
                  ${data.projectParts
                    .filter((part) => part.project === project.name)
                    .map(
                      (part) => `
                    <button
                      class="project-part-item ${part.part === state.activePart ? "active" : ""}"
                      data-project-action="fit-check"
                      data-part="${part.part}"
                      data-project-name="${project.name}"
                      data-part-label="${part.partLabel.toLowerCase()}"
                      data-part-class-value="${part.partClass}"
                    >
                      <span>${part.partLabel}</span>
                      ${statusBadge(part.status)}
                    </button>`
                    )
                    .join("")}
                </div>
              </details>`
              )
              .join("")}
          </div>
        </article>
      </div>
    `,
    mount(root) {
      const applyProjectFilters = () => {
        const searchValue = (root.querySelector("[data-project-search]")?.value || "").trim().toLowerCase();
        const statusValue = root.querySelector("[data-project-status]")?.value || "Alle";
        const partClassValue = root.querySelector("[data-part-class]")?.value || "Alle";

        root.querySelectorAll("[data-project-group]").forEach((group) => {
          const name = group.getAttribute("data-project-name") || "";
          const organization = group.getAttribute("data-project-organization") || "";
          const status = group.getAttribute("data-project-status-value") || "";
          const statusMatch = statusValue === "Alle" || status === statusValue;
          let visibleChildCount = 0;

          group.querySelectorAll("[data-part]").forEach((partButton) => {
            const partLabel = partButton.getAttribute("data-part-label") || "";
            const partClass = partButton.getAttribute("data-part-class-value") || "";
            const searchMatch =
              !searchValue || name.includes(searchValue) || organization.includes(searchValue) || partLabel.includes(searchValue);
            const classMatch = partClassValue === "Alle" || partClass === partClassValue;
            const showPart = statusMatch && searchMatch && classMatch;
            partButton.toggleAttribute("hidden", !showPart);
            if (showPart) visibleChildCount += 1;
          });

          group.toggleAttribute("hidden", !statusMatch || visibleChildCount === 0);
          if (visibleChildCount > 0 && searchValue) {
            group.setAttribute("open", "");
          }
        });
      };

      root.querySelector("[data-project-search]")?.addEventListener("input", applyProjectFilters);
      root.querySelector("[data-project-status]")?.addEventListener("change", applyProjectFilters);
      root.querySelector("[data-part-class]")?.addEventListener("change", applyProjectFilters);

      root.querySelectorAll("[data-project-switch]").forEach((summary) => {
        summary.addEventListener("click", () => {
          const nextProject = summary.getAttribute("data-project-switch");
          const firstPart = data.projectParts.find((part) => part.project === nextProject);
          setState({
            activeProject: nextProject,
            activePart: firstPart?.part || state.activePart,
            currentModel: firstPart?.model || state.currentModel
          });
        });
      });

      root.querySelectorAll("[data-project-action]").forEach((button) => {
        button.addEventListener("click", () => {
          const action = button.getAttribute("data-project-action");
          const part = button.getAttribute("data-part") || "Fahrzeug A · Seitenteil Links";
          const model = modelForPart(part, data);
          const project = data.projectParts.find((item) => item.part === part)?.project || state.activeProject;
          if (action === "fit-check") {
            setState({
              activeView: "fit-check",
              activeProject: project,
              activePart: part,
              currentModel: model,
              selectedFitModel: model
            });
          }
          if (action === "report") {
            setState({ activeView: "validation", activeProject: project, activePart: part, currentModel: model });
          }
          if (action === "train") {
            setState({ activeView: "training", activeProject: project, activePart: part, currentModel: model });
          }
        });
      });
    }
  };
}
