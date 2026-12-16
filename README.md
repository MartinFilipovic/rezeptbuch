# Kochbuch für Studis

Prototyp einer Rezeptbuch-App für Studierende, die günstig und schnell kochen wollen. Modul Prototyping HS26, ZHAW.

Die vollständige Projektdokumentation folgt in dieser Datei nach der Vorlage des Moduls.

## Lokal starten

```bash
npm install
npm run dev
```

Ohne `DATABASE_URL` nutzt die App lokal eine eingebettete Postgres-Datenbank (PGlite, Ordner `.pglite/`). Beim ersten Start werden Tabellen und Beispielrezepte angelegt.
