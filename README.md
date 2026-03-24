# knowfab Design

Klickbarer Frontend-Prototyp von knowfab Design, einer industriellen SaaS-Anwendung zur Verwaltung von Bauteilen, Modelltraining, automatisierter Fügepunktverteilung, Regelprüfung, Validierung und manueller Korrektur im 3D-Editor.

## Zweck

Dieses Repository enthält eine reine Frontend-Demo mit HTML, CSS und Vanilla JavaScript. Es gibt kein Backend, keine API-Integration und kein echtes CAD/3D-Rendering.

## Start

```bash
npm install
npm run dev
```

Alternativ:

```bash
npm run start
```

Danach im Browser die angezeigte lokale URL öffnen.

## Ordnerstruktur

- `index.html`: Einstiegspunkt
- `public/`: statische Assets
- `src/css/`: globale Styles, Komponenten- und Seitenstyles
- `src/js/`: App-Logik, Router, State, Demo-Daten und Views
- `src/components/`: wiederverwendbare UI-Bausteine
- `docs/`: Architektur-, Navigation- und Design-Dokumentation

## Hinweise

- Alle Daten sind Mock-Daten in `src/js/data.js`
- Keine Persistenz (Speichern ist rein visuell)
- Struktur ist modular vorbereitet für spätere Migration auf React/Vue
