# AGENTS.md – Kochbuch für Studis

## Projekt
Prototyp einer Rezeptbuch-App für Studierende, die günstig und schnell kochen wollen (Modul Prototyping HS26, ZHAW).
Stack: SvelteKit 3 (Svelte 5, TypeScript), Postgres (Netlify DB / Neon), Vitest. Deployment: Netlify.

## Befehle
- `npm run dev` – Entwicklungsserver (ohne DATABASE_URL läuft lokal automatisch PGlite in `.pglite/`)
- `npm run test` – Unit- und Datenbanktests (Vitest, PGlite in-memory)
- `npm run check` – Typen prüfen
- `npm run build` – Produktions-Build (adapter-netlify)

## Struktur
- `src/routes/` – Seiten: Übersicht `/`, Detail `/rezepte/[id]`, Erfassen `/rezepte/neu`, Bearbeiten `/rezepte/[id]/bearbeiten`
- `src/lib/recipes.ts` – Typen und reine Funktionen (Validierung, Portionenrechner, Formatierung)
- `src/lib/server/db.ts` – DB-Verbindung (Netlify Database oder postgres.js in Produktion, PGlite lokal)
- `src/lib/server/schema.ts` – Tabellen und Beispielrezepte (werden beim ersten Start angelegt)
- `src/lib/server/recipes.ts` – Datenzugriff (CRUD, Suche, Favoriten)
- `src/lib/components/RecipeForm.svelte` – gemeinsames Formular für Erfassen und Bearbeiten
- `src/env.ts` – Umgebungsvariable `DATABASE_URL` (optional; sonst Netlify Database)

## Konventionen
- Svelte 5 Runes (`$state`, `$derived`, `$props`), keine Legacy-Syntax.
- Formulare mit SvelteKit Form Actions (`+page.server.ts`) und `use:enhance`; Validierung serverseitig in `parseRecipeForm`.
- Imports über `#lib/...` mit Dateiendung.
- UI-Texte auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»), Code und Kommentare auf Englisch.
- SQL nur mit Parametern (`$1`, `$2`, …), nie mit String-Verkettung von Nutzereingaben.

## Arbeitsregeln
- Für neue Funktionen in `src/lib/` Tests schreiben (`*.test.ts`).
- Vor jedem Commit müssen `npm run check` und `npm run test` grün sein.
- Keine neuen Dependencies ohne Rückfrage.
- Commits: Conventional Commits mit Issue-Referenz, z. B. `feat: Einkaufsliste (closes #7)`.
