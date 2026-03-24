# Projektstruktur

## Ordner

- `public/`: Icons, Logos, Bilder, Mock-Dateien und Favicon
- `src/css/`: Styling in thematischen Dateien (Reset, Variablen, Layout, Komponenten, Seiten, Editor)
- `src/js/`: Router, State-Management, Demo-Daten, Utilities und View-Module
- `src/components/`: wiederverwendbare Render-Funktionen für Sidebar, Topbar, Cards, Tabellen, Badges, Toolbar, Form-Elemente und Modals
- `docs/`: Architektur- und UX-Dokumentation

## Warum diese Struktur

- Trennung nach Verantwortlichkeiten (Styles, Komponenten, Views, Daten)
- Leicht in Komponenten-basierte Frameworks überführbar
- Einfache Wartung, da jeder Screen ein eigenes View-Modul hat

## Seitenzuordnung

- Dashboard: `src/js/views/dashboard.js`
- Projekte: `src/js/views/projects.js`
- Bauteile: `src/js/views/parts.js`
- 3D Editor: `src/js/views/editor.js`
- Regelwerke: `src/js/views/rules.js`
- Training: `src/js/views/training.js`
- Validierung: `src/js/views/validation.js`
- Reports: `src/js/views/reports.js`
- Einstellungen: `src/js/views/settings.js`
