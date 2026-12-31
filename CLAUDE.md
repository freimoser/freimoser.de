@AGENTS.md

# freimoser.de

Persönliche Portfolio-Website von S. Thomas Freimoser mit Astro 7, TypeScript und CSS. Die Website wird statisch gebaut und über GitHub Pages veröffentlicht. Der Workflow in `.github/workflows/deploy.yml` läuft bei Pushes auf `main` und lässt sich manuell starten. `astro.config.mjs` verwendet `https://freimoser.de` direkt unter `/`. `REDESIGN.md` beschreibt den ursprünglichen Auftrag vor dem Wechsel zur eigenen Domain.

## Lokal starten

Node.js ab 22.12.0 verwenden. Im Repository-Ordner ausführen:

```sh
npm ci
npx astro dev --background
```

Die lokale Website ist standardmäßig unter `http://localhost:4321/` erreichbar. `npx astro dev status`, `npx astro dev logs` und `npx astro dev stop` verwalten den Server. `npm run build` prüft den statischen Build und erzeugt `dist/`.

## Orientierung im Code

- `src/pages/` enthält die Routen. Deutsch liegt unter `/`, Englisch unter `/en/`. Beide Sprachen nutzen dieselben Komponenten in `src/views/`. Impressum und Datenschutz sind auf Deutsch und werden aus beiden Sprachen verlinkt.
- `src/i18n/index.ts` verknüpft die Sprachrouten und enthält Navigationstexte, Kontaktlinks sowie die Helfer `path()` und `asset()`.
- `src/layouts/Layout.astro` enthält Navigation, Footer, Sprachwechsel, Canonical, `hreflang` und Open Graph. Die gemeinsamen Styles liegen in `src/styles/global.css`.
- Projektdaten, FAQ und Werdegang liegen in `src/data/`. Projektbilder liegen in `public/projekte/`. `src/pages/llms.txt.ts` erzeugt `/llms.txt` aus dem Projektbestand und dem Profiltext.

## Stand der Übergabe

- Arbeitsbranch `redesign/2026-dark-bilingual`, Ausgangscommit `a59e9aa` (Impressum und Datenschutz). Vor weiteren Änderungen mit `git status --short --branch` und `git diff` den vorhandenen Stand prüfen.
- Lokaler Arbeitsstand bei der Übergabe: Die Positionierung als Interim COO bei Petleo und Co-Founder und Geschäftsführer von Flexchange-Medical ist in Startseite, Über mich, Projekten, Kontakt, FAQ, Footer und `/llms.txt` eingearbeitet. Dazu kommen die zweisprachige Laufbahn in `src/data/career.ts` und ein aktualisiertes `public/og-image.png`.
- `src/data/career.ts` und `.claude/launch.json` waren bei der Übergabe noch ungetrackt. Die Laufbahndatei wird bereits von den Views importiert und gehört zum Redesign. Die Claude-Preview-Konfiguration verwendet `astro preview` und setzt einen Build voraus.
- `npm run build` war unter Windows mit `ASTRO_TELEMETRY_DISABLED=1` erfolgreich. Die visuelle Prüfung auf dem Mac steht aus. Ein frischer Klon enthält die lokalen Änderungen erst, wenn sie übertragen wurden.
