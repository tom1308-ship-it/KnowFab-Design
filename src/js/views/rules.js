import { inputField, textareaField } from "../../components/forms.js";

export function rulesView({ data }) {
  const ruleset = data.rulesets[0];

  return {
    title: "Regelwerke",
    description: "Abstände, Randbedingungen, No-go-Zonen und Versionierung",
    actions: [
      { id: "version", label: "Version anlegen", kind: "btn-ghost" },
      { id: "save", label: "Speichern", kind: "btn" },
      { id: "release", label: "Freigeben", kind: "btn" }
    ],
    content: `
      <div class="two-col">
        <aside class="card">
          <h3>Regelgruppen</h3>
          <div class="rule-nav">
            <button class="rule-nav-item">Abstände</button>
            <button class="rule-nav-item">Randbedingungen</button>
            <button class="rule-nav-item">No-go-Zonen</button>
            <button class="rule-nav-item">Materialregeln</button>
            <button class="rule-nav-item">Versionen</button>
          </div>
        </aside>
        <section class="card">
          <h3>Regelwerk ${ruleset.name}</h3>
          ${inputField({ label: "Mindestabstand", value: ruleset.minDistance })}
          ${inputField({ label: "Randabstand", value: ruleset.edgeDistance })}
          ${inputField({ label: "Max. Dichte / Fläche", value: ruleset.maxDensity })}
          ${inputField({ label: "Materialgruppe", value: ruleset.materialGroup })}
          ${textareaField({
            label: "No-go-Zonen",
            value: ruleset.zones.join("\n")
          })}
        </section>
      </div>
    `
  };
}
