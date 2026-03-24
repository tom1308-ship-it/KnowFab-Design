import { renderSidebar, bindSidebarEvents } from "../components/sidebar.js";
import { renderTopbar } from "../components/topbar.js";
import { dashboardView } from "./views/dashboard.js";
import { projectsView } from "./views/projects.js";
import { partsView } from "./views/parts.js";
import { fitCheckView } from "./views/fit-check.js";
import { editorView } from "./views/editor.js";
import { modelsView } from "./views/models.js";
import { rulesView } from "./views/rules.js";
import { trainingView } from "./views/training.js";
import { validationView } from "./views/validation.js";
import { reportsView } from "./views/reports.js";
import { settingsView } from "./views/settings.js";

const viewMap = {
  dashboard: dashboardView,
  projects: projectsView,
  parts: partsView,
  "fit-check": fitCheckView,
  editor: editorView,
  models: modelsView,
  rules: rulesView,
  training: trainingView,
  validation: validationView,
  reports: reportsView,
  settings: settingsView
};

export function createRouter({ getState, setState, subscribe, data, nodes }) {
  function render() {
    const state = getState();
    const factory = viewMap[state.activeView] || dashboardView;
    const view = factory({ state, data, setState });

    nodes.sidebar.innerHTML = renderSidebar(state);
    bindSidebarEvents(nodes.sidebar, (nextView) => setState({ activeView: nextView }));

    nodes.topbar.innerHTML = renderTopbar(view);
    nodes.viewRoot.innerHTML = view.content;

    if (typeof view.mount === "function") {
      view.mount(nodes.viewRoot);
    }
  }

  subscribe(render);
  render();
}
