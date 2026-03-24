export function trainingView({ data, state }) {
  const metrics = data.trainingData.metrics;
  const fitCheck = data.fitChecks.find((entry) => entry.part === state.activePart);

  return {
    title: "Training",
    description: "Leitet aus ähnlichen Referenzbauteilen ein neues Modell ab, wenn die Bibliothek kein ausreichend passendes Modell liefert",
    subline: `Bauteil: ${state.activePart} · Ausgangsmodell: ${state.currentModel}`,
    actions: [
      { id: "preview", label: "Vorschau", kind: "btn-ghost" },
      { id: "start-training", label: "Training starten", kind: "btn" }
    ],
    content: `
      <div class="training-layout">
        <div class="training-top-grid">
          <article class="card">
            <h3>Trainingsbasis</h3>
            <div class="stat-row"><span class="muted">Historische Bauteile</span><span>${data.trainingData.historicalParts}</span></div>
            <div class="stat-row"><span class="muted">Historische Fügepunkte</span><span>${data.trainingData.historicalWeldPoints}</span></div>
            <div class="stat-row"><span class="muted">Bestätigte Labels</span><span>${data.trainingData.labels}</span></div>
            <div class="stat-row"><span class="muted">Datensatzversion</span><span>${data.trainingData.datasetVersion}</span></div>
            <div class="stat-row"><span class="muted">Referenzfamilien</span><span>${data.trainingData.referenceFamilies.join(" · ")}</span></div>
          </article>
          <article class="card">
            <h3>Ableitungsstrategie</h3>
            <div class="stat-row"><span class="muted">Zielmodell</span><span>${state.currentModel}_Derived</span></div>
            <div class="stat-row"><span class="muted">Regelwerk berücksichtigen</span><span>${data.trainingData.rulesEnabled}</span></div>
            <div class="stat-row"><span class="muted">Feature Set</span><span>${data.trainingData.featureSet}</span></div>
            <div class="stat-row"><span class="muted">Epochs / Batch</span><span>${data.trainingData.epochs} / ${data.trainingData.batchSize}</span></div>
            <div class="stat-row"><span class="muted">Seed-Modelle</span><span>${data.trainingData.seedModels.join(" · ")}</span></div>
          </article>
        </div>

        <div class="training-bottom">
          <article class="card">
            <h3>Training und Evaluierung</h3>
            <svg class="chart-svg" viewBox="0 0 700 300" preserveAspectRatio="none" aria-label="Precision und Recall Verlauf">
              <line x1="40" y1="250" x2="660" y2="250" stroke="#2b3b57" stroke-width="2" />
              <line x1="40" y1="40" x2="40" y2="250" stroke="#2b3b57" stroke-width="2" />
              <polyline points="40,230 120,180 200,150 280,118 360,98 440,86 520,72 620,60" fill="none" stroke="#3b82f6" stroke-width="4" />
              <polyline points="40,235 120,210 200,180 280,165 360,150 440,118 520,105 620,96" fill="none" stroke="#22c55e" stroke-width="4" />
              <text x="54" y="70" fill="#8ea3c2" font-size="12">Precision</text>
              <text x="54" y="92" fill="#8ea3c2" font-size="12">Recall</text>
            </svg>
          </article>
          <article class="card">
            <h3>Aktuelles Ergebnis</h3>
            <div class="metric-row">
              <div class="metric-box"><div class="small">Precision</div><div class="n">${metrics.precision}</div></div>
              <div class="metric-box"><div class="small">Recall</div><div class="n">${metrics.recall}</div></div>
              <div class="metric-box"><div class="small">F1</div><div class="n">${metrics.f1}</div></div>
            </div>
            <div class="list-item">${data.trainingData.strategy}</div>
            <div class="list-item">${fitCheck ? fitCheck.summary : "Ein neues Modell wird nur aufgebaut, wenn kein Bibliotheksmodell ausreichend passt."}</div>
          </article>
        </div>
      </div>
    `
  };
}
