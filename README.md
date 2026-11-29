# wled-tools-template

Gemeinsame Vorlage für die WLED-Werkzeuge (Install, Calculator, Compile, FAQ). Stack: Vite + React 19 + TypeScript strict, Bootstrap 5.3, i18next. Konzept: `docs/02-architektur-konzept.md` im Arbeitsbereich.

## Aufbau

| Pfad               | Inhalt                                                                                                                                                                                          | Wer ändert                                                 |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `src/shared/`      | Kopf (Werkzeug-Umschalter, Sprache, Darstellung), bunter Titel, Fußbereich mit Links, Shop-Links je Region, Karussell, Rechtstexte-Anzeige, Sprache, Dunkelmodus, Besucherzähler, Design-Tokens | **nur hier in der Vorlage**, danach `npm run shared:stamp` |
| `src/app/`         | Beispielseite: `site.ts` (Titel, Farbfolge, Sprachen, Rechtstexte), Übersetzungen                                                                                                               | jedes Projekt selbst                                       |
| `SHARED_VERSION`   | Version und Prüfsumme von `src/shared/`                                                                                                                                                         | `shared:stamp` (Vorlage) bzw. `sync-shared` (Projekt)      |
| `public/carousel/` | Karussellbilder (WebP, max. 1200 px)                                                                                                                                                            | Vorlage                                                    |

## Daten statt Code

- **Shop-Links** (`src/shared/shop.json`): Links für Nordamerika und alle anderen, Regionsregel wie im alten Rechner, Karussellbilder. Den Amazon-Link für Nordamerika abschalten: `northAmerica.enabled` auf `false` setzen (G-04).
- **Werkzeuge** im Umschalter: `src/shared/tools.json`.
- **Titel und Farbfolge** pro Seite in `src/app/site.ts`; Farben für den Dunkelmodus in `src/shared/components/rainbowColors.ts`.
- **Rechtstexte:** Impressum und Datenschutzerklärung sind für alle Seiten gleich (`src/shared/legal/`, RU/UA zeigen Englisch). Die Datenschutzerklärung nennt die Domain der Seite aus `tools.json`; in `src/app/site.ts` steuern `counter`, `legal.webSerial` (Satz zu USB und WLAN-Einrichtung) und `legal.privacyAddendum` (eigener Abschnitt, z. B. Compile) die seitenspezifischen Teile. Den Wortlaut nur nach Freigabe des Inhabers ändern; `tests/unit/legal.test.ts` hält ihn per Hash fest.

## Befehle (in allen Projekten gleich)

```
npm run dev          # Entwicklungsserver
npm run check        # tsc, eslint, prettier, actionlint (Workflows), src/shared unverändert
npm test             # Vitest
npm run build        # Produktions-Build nach dist/
npm run e2e          # Playwright headless: Desktop/Tablet/Handy × DE/EN × hell/dunkel, axe, Screenshot-Vergleich
npm run e2e:base     # Vorschau-Build unter /preview-test/ prüfen (G-39), danach normaler Build
npm run e2e:update   # Vergleichsbilder (Windows) neu aufnehmen (nur nach gewollter Änderung)
npm run e2e:fetch-linux # Linux-Vergleichsbilder aus dem Workflow „Screenshots“ holen (gh)
npm run lhci         # Lighthouse: Performance ≥ 90, Barrierefreiheit ≥ 95, SEO ≥ 95
npm run shared:stamp # (nur Vorlage) SHARED_VERSION nach Änderung an src/shared aktualisieren
npm run sync-shared -- <pfad zur Vorlage>   # (Projekt) src/shared aus der Vorlage übernehmen
```

## Gemeinsamen Code ändern

1. In der Vorlage `src/shared/` ändern, Version in `package.json` erhöhen, `npm run shared:stamp`, alle Prüfungen grün.
2. Im Projekt `npm run sync-shared -- ../wled-tools-template`, prüfen, committen.
3. `npm run check` schlägt im Projekt fehl, wenn `src/shared/` dort von Hand geändert wurde.

## Workflows

- `ci.yml`: bei Pull Requests und auf `main`, ruft nur npm-Skripte auf.
- `deploy.yml`: auf `main` Build und Veröffentlichung per `actions/deploy-pages`.

## Hinweise

- Tests im Browser laufen immer headless. Playwright verwendet feste Sprache und Zeitzone (de-DE, Europe/Berlin), damit die Shop-Links und damit die Vergleichsbilder nicht vom Rechner abhängen.
- `npm test` startet Vitest über `scripts/run-vitest.mjs`, das unter Windows einen kleinen Laufwerksbuchstaben (`c:\`) korrigiert.
- Der Besucherzähler zählt nie in Entwicklung, Tests oder automatisierten Browsern.
