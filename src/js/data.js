export const demoData = {
  projects: [
    { name: "Fahrzeug A", status: "Aktiv", parts: 4, models: 3, organization: "OEM Nord", category: "Crossover" },
    { name: "Fahrzeug B", status: "Review", parts: 4, models: 3, organization: "OEM Süd", category: "Kompakt-SUV" }
  ],
  partClasses: [
    { name: "Seitenteil", models: 3, activeModel: "Model_SidePanel_v3" },
    { name: "Frontklappe", models: 2, activeModel: "Model_FrontHood_v2" },
    { name: "Heckklappe", models: 2, activeModel: "Model_Tailgate_v2" }
  ],
  modelCatalog: [
    {
      id: "Model_SidePanel_v3",
      partClass: "Seitenteil",
      version: "v3",
      trainingStatus: "bereit",
      precision: 0.92,
      recall: 0.9,
      f1: 0.91,
      trainingParts: 28,
      weldPoints: 1640,
      active: true,
      family: "Seitenteil Standard",
      bestFor: "Crossover und mittlere Seitenteile mit stabiler Lochgeometrie",
      coverage: "Breites Seitenteil-Spektrum",
      referenceParts: ["Seitenteil Links A", "Seitenteil Rechts A", "Seitenteil Rechts B"]
    },
    {
      id: "Model_SidePanel_Narrow_v2",
      partClass: "Seitenteil",
      version: "v2",
      trainingStatus: "bereit",
      precision: 0.89,
      recall: 0.86,
      f1: 0.87,
      trainingParts: 16,
      weldPoints: 1210,
      active: true,
      family: "Seitenteil Schmalbau",
      bestFor: "Schmale Seitenteile mit enger Fensterlinie",
      coverage: "Kompakte Plattformen",
      referenceParts: ["Seitenteil Links C", "Seitenteil Rechts C", "Seitenteil Links D"]
    },
    {
      id: "Model_FrontHood_v2",
      partClass: "Frontklappe",
      version: "v2",
      trainingStatus: "bereit",
      precision: 0.9,
      recall: 0.87,
      f1: 0.88,
      trainingParts: 24,
      weldPoints: 1380,
      active: true,
      family: "Frontklappe Standard",
      bestFor: "Frontklappen mit mittlerer Wölbung und klassischer Innenstruktur",
      coverage: "Mehrere OEM-Plattformen",
      referenceParts: ["Frontklappe A", "Frontklappe B", "Frontklappe C"]
    },
    {
      id: "Model_FrontHood_Reinforced_v1",
      partClass: "Frontklappe",
      version: "v1",
      trainingStatus: "review",
      precision: 0.86,
      recall: 0.84,
      f1: 0.85,
      trainingParts: 12,
      weldPoints: 1180,
      active: false,
      family: "Frontklappe Verstärkt",
      bestFor: "Frontklappen mit zusätzlichen Verstärkungsrippen",
      coverage: "Schwere Plattformen",
      referenceParts: ["Frontklappe Heavy A", "Frontklappe Heavy B"]
    },
    {
      id: "Model_Tailgate_v2",
      partClass: "Heckklappe",
      version: "v2",
      trainingStatus: "review",
      precision: 0.88,
      recall: 0.85,
      f1: 0.86,
      trainingParts: 20,
      weldPoints: 1260,
      active: true,
      family: "Heckklappe Standard",
      bestFor: "Heckklappen mit klassischer Öffnungsgeometrie",
      coverage: "Standard-Heckstrukturen",
      referenceParts: ["Heckklappe A", "Heckklappe B", "Heckklappe C"]
    },
    {
      id: "Model_Tailgate_v1",
      partClass: "Heckklappe",
      version: "v2",
      trainingStatus: "training",
      precision: 0.82,
      recall: 0.79,
      f1: 0.8,
      trainingParts: 12,
      weldPoints: 980,
      active: false,
      family: "Heckklappe Legacy",
      bestFor: "Ältere Geometrien mit geringer Datendichte",
      coverage: "Historische Plattformen",
      referenceParts: ["Heckklappe Legacy 1", "Heckklappe Legacy 2"]
    }
  ],
  projectParts: [
    {
      project: "Fahrzeug A",
      part: "Fahrzeug A · Seitenteil Links",
      partLabel: "Seitenteil Links",
      partClass: "Seitenteil",
      revision: "R3",
      model: "Model_SidePanel_v3",
      status: "Review",
      points: 176,
      validation: "1 Warnung",
      action: "open"
    },
    {
      project: "Fahrzeug A",
      part: "Fahrzeug A · Seitenteil Rechts",
      partLabel: "Seitenteil Rechts",
      partClass: "Seitenteil",
      revision: "R3",
      model: "Model_SidePanel_v3",
      status: "Fertig",
      points: 172,
      validation: "OK",
      action: "report"
    },
    {
      project: "Fahrzeug A",
      part: "Fahrzeug A · Frontklappe",
      partLabel: "Frontklappe",
      partClass: "Frontklappe",
      revision: "R2",
      model: "Model_FrontHood_v2",
      status: "Fertig",
      points: 148,
      validation: "OK",
      action: "report"
    },
    {
      project: "Fahrzeug A",
      part: "Fahrzeug A · Heckklappe",
      partLabel: "Heckklappe",
      partClass: "Heckklappe",
      revision: "R2",
      model: "Model_Tailgate_v2",
      status: "Review",
      points: 136,
      validation: "2 Warnungen",
      action: "open"
    },
    {
      project: "Fahrzeug B",
      part: "Fahrzeug B · Seitenteil Links",
      partLabel: "Seitenteil Links",
      partClass: "Seitenteil",
      revision: "R1",
      model: "Model_SidePanel_v3",
      status: "Training",
      points: null,
      validation: "offen",
      action: "train"
    },
    {
      project: "Fahrzeug B",
      part: "Fahrzeug B · Seitenteil Rechts",
      partLabel: "Seitenteil Rechts",
      partClass: "Seitenteil",
      revision: "R1",
      model: "Model_SidePanel_v3",
      status: "Review",
      points: 168,
      validation: "1 Warnung",
      action: "open"
    },
    {
      project: "Fahrzeug B",
      part: "Fahrzeug B · Frontklappe",
      partLabel: "Frontklappe",
      partClass: "Frontklappe",
      revision: "R1",
      model: "Model_FrontHood_v2",
      status: "Fertig",
      points: 144,
      validation: "OK",
      action: "report"
    },
    {
      project: "Fahrzeug B",
      part: "Fahrzeug B · Heckklappe",
      partLabel: "Heckklappe",
      partClass: "Heckklappe",
      revision: "R1",
      model: "Model_Tailgate_v2",
      status: "Training",
      points: null,
      validation: "offen",
      action: "train"
    }
  ],
  parts: [
    {
      project: "Fahrzeug A",
      name: "Fahrzeug A · Seitenteil Links",
      partLabel: "Seitenteil Links",
      geometry: "Seitenstruktur links",
      partClass: "Seitenteil",
      type: "SidePanelLeft",
      appliedModel: "Model_SidePanel_v3",
      recommendedModel: "Model_SidePanel_v3",
      fitConfidence: 0.93,
      generatedPoints: 176,
      historicalDatasets: 28,
      status: "review"
    },
    {
      project: "Fahrzeug A",
      name: "Fahrzeug A · Seitenteil Rechts",
      partLabel: "Seitenteil Rechts",
      geometry: "Seitenstruktur rechts",
      partClass: "Seitenteil",
      type: "SidePanelRight",
      appliedModel: "Model_SidePanel_v3",
      recommendedModel: "Model_SidePanel_v3",
      fitConfidence: 0.91,
      generatedPoints: 172,
      historicalDatasets: 28,
      status: "freigegeben"
    },
    {
      project: "Fahrzeug A",
      name: "Fahrzeug A · Frontklappe",
      partLabel: "Frontklappe",
      geometry: "Frontstruktur",
      partClass: "Frontklappe",
      type: "FrontHood",
      appliedModel: "Model_FrontHood_v2",
      recommendedModel: "Model_FrontHood_v2",
      fitConfidence: 0.89,
      generatedPoints: 148,
      historicalDatasets: 24,
      status: "freigegeben"
    },
    {
      project: "Fahrzeug A",
      name: "Fahrzeug A · Heckklappe",
      partLabel: "Heckklappe",
      geometry: "Heckstruktur",
      partClass: "Heckklappe",
      type: "Tailgate",
      appliedModel: "Model_Tailgate_v2",
      recommendedModel: "Model_Tailgate_v2",
      fitConfidence: 0.82,
      generatedPoints: 136,
      historicalDatasets: 20,
      status: "review"
    },
    {
      project: "Fahrzeug B",
      name: "Fahrzeug B · Seitenteil Links",
      partLabel: "Seitenteil Links",
      geometry: "Seitenstruktur links",
      partClass: "Seitenteil",
      type: "SidePanelLeft",
      appliedModel: "Model_SidePanel_v3",
      recommendedModel: "Model_SidePanel_Narrow_v2",
      fitConfidence: 0.71,
      generatedPoints: null,
      historicalDatasets: 28,
      status: "training nötig"
    },
    {
      project: "Fahrzeug B",
      name: "Fahrzeug B · Seitenteil Rechts",
      partLabel: "Seitenteil Rechts",
      geometry: "Seitenstruktur rechts",
      partClass: "Seitenteil",
      type: "SidePanelRight",
      appliedModel: "Model_SidePanel_v3",
      recommendedModel: "Model_SidePanel_v3",
      fitConfidence: 0.87,
      generatedPoints: 168,
      historicalDatasets: 28,
      status: "review"
    },
    {
      project: "Fahrzeug B",
      name: "Fahrzeug B · Frontklappe",
      partLabel: "Frontklappe",
      geometry: "Frontstruktur",
      partClass: "Frontklappe",
      type: "FrontHood",
      appliedModel: "Model_FrontHood_v2",
      recommendedModel: "Model_FrontHood_v2",
      fitConfidence: 0.9,
      generatedPoints: 144,
      historicalDatasets: 24,
      status: "freigegeben"
    },
    {
      project: "Fahrzeug B",
      name: "Fahrzeug B · Heckklappe",
      partLabel: "Heckklappe",
      geometry: "Heckstruktur",
      partClass: "Heckklappe",
      type: "Tailgate",
      appliedModel: "Model_Tailgate_v2",
      recommendedModel: "Model_Tailgate_v2",
      fitConfidence: 0.69,
      generatedPoints: null,
      historicalDatasets: 20,
      status: "training nötig"
    }
  ],
  fitChecks: [
    {
      part: "Fahrzeug A · Seitenteil Links",
      summary: "Model_SidePanel_v3 passt sehr gut. Das Bauteil kann mit hoher Konfidenz direkt im Editor geprüft werden.",
      candidates: [
        {
          modelId: "Model_SidePanel_v3",
          confidence: 0.93,
          family: "Seitenteil Standard",
          usage: "Direkt verwendbar",
          referenceParts: ["Seitenteil Links A", "Seitenteil Rechts A"],
          recommendation: "Bestehendes Modell verwenden",
          reason: "Geometriesignatur, Randzonen und Punktverteilung entsprechen stark den Referenz-Seitenteilen."
        },
        {
          modelId: "Model_SidePanel_Narrow_v2",
          confidence: 0.76,
          family: "Seitenteil Schmalbau",
          usage: "Nur mit zusätzlichem Review",
          referenceParts: ["Seitenteil Links C", "Seitenteil Rechts C"],
          recommendation: "Nur als Fallback",
          reason: "Einige Merkmale passen, die Fensterlinie und Rippenstruktur weichen jedoch sichtbar ab."
        }
      ]
    },
    {
      part: "Fahrzeug A · Heckklappe",
      summary: "Ein bestehendes Modell ist brauchbar, aber die Konfidenz ist nur mittel. Ein enges Review ist sinnvoll.",
      candidates: [
        {
          modelId: "Model_Tailgate_v2",
          confidence: 0.82,
          family: "Heckklappe Standard",
          usage: "Mit Review verwendbar",
          referenceParts: ["Heckklappe A", "Heckklappe B"],
          recommendation: "Bestehendes Modell testen",
          reason: "Die Grundstruktur passt, aber Ausschnitte und Verstärkungszonen unterscheiden sich in mehreren Bereichen."
        },
        {
          modelId: "Model_Tailgate_v1",
          confidence: 0.64,
          family: "Heckklappe Legacy",
          usage: "Nicht empfohlen",
          referenceParts: ["Heckklappe Legacy 1", "Heckklappe Legacy 2"],
          recommendation: "Neues Modell bevorzugen",
          reason: "Die Referenzbasis ist zu alt und deckt die aktuelle Geometriefamilie nur unzureichend ab."
        }
      ]
    },
    {
      part: "Fahrzeug B · Seitenteil Links",
      summary: "Kein Bibliotheksmodell passt ausreichend. Hier sollte aus ähnlichen Seitenteilen ein neues Modell abgeleitet werden.",
      candidates: [
        {
          modelId: "Model_SidePanel_Narrow_v2",
          confidence: 0.71,
          family: "Seitenteil Schmalbau",
          usage: "Als Trainingsbasis",
          referenceParts: ["Seitenteil Links C", "Seitenteil Rechts C"],
          recommendation: "Neues Modell daraus ableiten",
          reason: "Die Familie ist ähnlich, aber Lochbild, Länge und Randgeometrie liegen zu weit vom Zielbauteil entfernt."
        },
        {
          modelId: "Model_SidePanel_v3",
          confidence: 0.66,
          family: "Seitenteil Standard",
          usage: "Nicht direkt verwenden",
          referenceParts: ["Seitenteil Links A", "Seitenteil Rechts A"],
          recommendation: "Nur als Vergleich heranziehen",
          reason: "Das Modell ist robuster, passt aber schlechter auf die kompakte Geometrie dieses Seitenteils."
        }
      ]
    },
    {
      part: "Fahrzeug B · Heckklappe",
      summary: "Die aktuelle Bibliothek liefert nur schwache Treffer. Das Bauteil sollte uber ähnliche Heckklappen neu modelliert werden.",
      candidates: [
        {
          modelId: "Model_Tailgate_v2",
          confidence: 0.69,
          family: "Heckklappe Standard",
          usage: "Als Ausgangspunkt fur Training",
          referenceParts: ["Heckklappe A", "Heckklappe C"],
          recommendation: "Neues Modell trainieren",
          reason: "Die Grundfamilie stimmt, aber Steifigkeitszonen und Randverstärkungen unterscheiden sich deutlich."
        },
        {
          modelId: "Model_Tailgate_v1",
          confidence: 0.58,
          family: "Heckklappe Legacy",
          usage: "Nicht geeignet",
          referenceParts: ["Heckklappe Legacy 1"],
          recommendation: "Nicht verwenden",
          reason: "Die Datenbasis ist zu schmal und repräsentiert das neue Bauteil nicht ausreichend."
        }
      ]
    }
  ],
  weldPoints: [
    {
      id: "P001",
      type: "Spot",
      status: "ok",
      confidence: 0.94,
      source: "ki",
      coords: { x: 198.2, y: 90.1, z: 20.4 },
      rationale: "vergleichbare Geometrie in Referenzbauteilen"
    },
    {
      id: "P002",
      type: "Spot Weld",
      status: "warning",
      confidence: 0.81,
      source: "ki",
      coords: { x: 212.4, y: 84.3, z: 19.8 },
      rationale: "ähnliche Geometrie in historischen Daten, hohe Wahrscheinlichkeit in angrenzender Zone"
    },
    {
      id: "P003",
      type: "Spot",
      status: "manual",
      confidence: null,
      source: "manual",
      coords: { x: 226.8, y: 88.9, z: 19.2 },
      rationale: "manuell ergänzt nach technischer Rückmeldung"
    },
    {
      id: "P004",
      type: "Spot",
      status: "error",
      confidence: 0.67,
      source: "ki",
      coords: { x: 246.7, y: 104.2, z: 18.9 },
      rationale: "Regelverletzung in Randzone erkannt"
    },
    {
      id: "P005",
      type: "Spot",
      status: "ok",
      confidence: 0.89,
      source: "ki",
      coords: { x: 264.9, y: 110.6, z: 18.4 },
      rationale: "stabile Position auf Basis historischer Sequenzen"
    }
  ],
  rulesets: [
    {
      name: "RW_Steel_20mm",
      minDistance: "20 mm",
      edgeDistance: "12 mm",
      maxDensity: "8 Punkte / 100 cm²",
      materialGroup: "Stahl",
      zones: [
        "Zone A: Übergangsbereich Türfalz",
        "Zone B: Aussparung Kabeldurchführung",
        "Zone C: Toleranzreserve Anschlussmodul"
      ]
    }
  ],
  trainingData: {
    modelId: "Model_SidePanel_v3",
    partClass: "Seitenteil",
    historicalParts: 28,
    historicalWeldPoints: 1640,
    labels: "vollständig",
    rulesEnabled: "aktiv",
    datasetVersion: "DS_SIDEPANEL_2026_03_R3",
    epochs: 30,
    batchSize: 8,
    featureSet: "Geometrie + Familiesignatur + Historie",
    target: "passendes Modell finden oder neues Modell ableiten",
    strategy: "Bestehendes Modell prüfen, bei schwacher Passung neue Modellfamilie aufbauen",
    seedModels: ["Model_SidePanel_v3", "Model_SidePanel_Narrow_v2"],
    referenceFamilies: ["Seitenteil Standard", "Seitenteil Schmalbau"],
    metrics: {
      precision: 0.91,
      recall: 0.88,
      f1: 0.89
    }
  },
  validationResults: [
    {
      id: "P002",
      type: "Abstand",
      description: "Mindestabstand zu P003 um 2 mm unterschritten",
      recommendation: "Verschieben oder löschen",
      status: "offen"
    },
    {
      id: "P014",
      type: "Rand",
      description: "Randabstand in Übergangszone knapp unterschritten",
      recommendation: "Prüfen und bestätigen",
      status: "zur Entscheidung"
    }
  ],
  validationOverview: {
    points: 184,
    warnings: 2,
    errors: 1
  },
  validationPreCheck: [
    { check: "Bauteiltyp erkannt", status: "OK", detail: "Seitenteil → Bibliotheksmodell Model_SidePanel_v3" },
    { check: "Modell geladen", status: "OK", detail: "Bibliotheksmodell aktiv" },
    { check: "Regelwerk aktiv", status: "OK", detail: "RW_Steel_20mm" },
    { check: "Unvollständige Overrides", status: "Warnung", detail: "1 Override ohne Abschlusskommentar" }
  ],
  hardViolations: [
    {
      id: "P004",
      rule: "Mindestabstand",
      detail: "Zu P002 um 3 mm unterschritten",
      severity: "kritisch",
      action: "Verschieben oder Löschen"
    }
  ],
  overrideRequired: [
    {
      id: "P002",
      reason: "Mindestabstand kurzfristig unterschritten",
      owner: "M. Bauer",
      status: "offen"
    },
    {
      id: "P014",
      reason: "Randbereich mit Fertigungstoleranz",
      owner: "S. Klein",
      status: "zur Entscheidung"
    }
  ],
  releaseByClass: [
    { partClass: "Seitenteil", model: "Model_SidePanel_v3", status: "freigegeben", updated: "2026-03-10" },
    { partClass: "Frontklappe", model: "Model_FrontHood_v2", status: "freigegeben", updated: "2026-03-09" },
    { partClass: "Heckklappe", model: "Model_Tailgate_v2", status: "blockiert", updated: "2026-03-11" }
  ],
  reports: [
    "Freigabebericht Projekt",
    "Änderungshistorie",
    "Modellgüte Bericht",
    "Audit Log",
    "CSV / JSON Exporte",
    "Stakeholderreport"
  ]
};
