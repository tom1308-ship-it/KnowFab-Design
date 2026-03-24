const state = {
  activeView: "dashboard",
  activeProject: "Fahrzeug A",
  activePart: "Fahrzeug A · Seitenteil Links",
  selectedPoint: "P002",
  currentModel: "Model_SidePanel_v3",
  selectedFitModel: "Model_SidePanel_v3",
  activeRuleset: "RW_Steel_20mm",
  heatmapEnabled: true,
  openWarnings: 2,
  unsavedChanges: true
};

const listeners = new Set();

export function getState() {
  return { ...state };
}

export function setState(patch) {
  Object.assign(state, patch);
  listeners.forEach((listener) => listener(getState()));
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
