import { escapeHtml } from "../js/utils.js";

export const navSections = [
  {
    label: "Operativ",
    items: [
      ["dashboard", "Dashboard"],
      ["projects", "Projekte"],
      ["parts", "Bauteile"]
    ]
  },
  {
    label: "Engineering",
    items: [
      ["models", "Modellbibliothek"],
      ["rules", "Regelwerke"],
      ["training", "Training"],
      ["validation", "Validierung"]
    ]
  },
  {
    label: "Betrieb",
    items: [
      ["reports", "Reports"],
      ["settings", "Einstellungen"]
    ]
  }
];

export function renderSidebar(state) {
  return `
    <div class="logo">
      <div class="logo-text">Know<span>Fab</span></div>
    </div>

    ${navSections
      .map(
        (section) => `
      <section>
        <p class="nav-group-title">${escapeHtml(section.label)}</p>
        <ul class="nav-list">
          ${section.items
            .map(
              ([id, label]) =>
                `<li><button class="nav-item ${state.activeView === id ? "active" : ""}" data-nav="${id}"><span class="nav-dot"></span>${escapeHtml(
                  label
                )}</button></li>`
            )
            .join("")}
        </ul>
      </section>`
      )
      .join("")}

    <div class="project-chip">
      <p class="chip-label">Aktives Projekt</p>
      <strong>${escapeHtml(state.activeProject)}</strong>
      <p class="muted">${escapeHtml(state.activePart)} · ${escapeHtml(state.currentModel)}</p>
    </div>

    <div class="sidebar-footer">Industrial AI Workflow: Projekt → Bauteil → Model-Fit-Check → Review oder Training</div>
  `;
}

export function bindSidebarEvents(root, onNavigate) {
  root.querySelectorAll("[data-nav]").forEach((item) => {
    item.addEventListener("click", () => onNavigate(item.getAttribute("data-nav")));
  });
}
