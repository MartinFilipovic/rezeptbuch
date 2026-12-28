# Projektdokumentation - Kochbuch für Studis

<!-- ENTWURF: Abschnitte mit «✏️ TODO Martin» erfordern eigene Arbeit (Recherche, Skizzen, Mockup, Evaluation) und müssen vor der Abgabe selbst ausgefüllt bzw. überprüft werden. -->

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Kochbuch für Studis – Rezeptbuch-App für günstiges und schnelles Kochen |
| Verfasser/in | Martin Filipovic, WIN-03-25HS-VZBISA |
| GitHub-Repository | https://github.com/MartinFilipovic/rezeptbuch |
| Aktuelle App | https://rezeptbuch-nu.vercel.app (seit 23.12.2026 auf Vercel, siehe «Probleme und Lösungen» in [3.4.2](#342-umsetzung-technik)) |
| Getestete Version | https://rezeptbuch-martin.netlify.app (Stand 16.12.2026, bleibt online, solange das Netlify-Kontingent reicht) – Tag [`v0.1-usability-test`](https://github.com/MartinFilipovic/rezeptbuch/releases/tag/v0.1-usability-test). Der App-Code entspricht dem getesteten Commit [`7ca42b2`](https://github.com/MartinFilipovic/rezeptbuch/commit/7ca42b23326f4b37b5d1bc8460b9c3007274b7d0); danach wurde bis zum Tag nur die Dokumentation ergänzt. |
| Testzugänge | Nicht erforderlich (keine Anmeldung) |
| Figma / Referenz-Mockup | [Figma-Datei mit 4 verlinkten Screens](https://www.figma.com/design/9pSpULTlFUKCo4f8uDAeeU/Ohne-Namen?node-id=0-1) (abspielen mit ▶ oben rechts) |
| Weitere Artefakte [Optional] | _[Links, z. B. User Journey Map oder Projektboard]_ |

> **Zugriff:** Stellt sicher, dass alle Dozierenden auf das Repository, die App und die verlinkten Artefakte zugreifen können.

> **Testzugänge:** Verwendet eigens eingerichtete Testkonten mit unkritischen Daten. Bei einem öffentlichen Repository gebt ihr hier nur den vereinbarten Bereitstellungsweg an. Persönliche Passwörter, API-Schlüssel und andere Geheimnisse dürfen nicht im Repository stehen.

## Inhaltsverzeichnis

[Projektübersicht & Zugänge](#projektübersicht--zugänge)

1. [Ausgangslage](#1-ausgangslage)
2. [Lösungsidee](#2-lösungsidee)
3. [Vorgehen & Artefakte](#3-vorgehen--artefakte)
    1. [Understand & Define](#31-understand--define)
    2. [Sketch](#32-sketch)
    3. [Decide](#33-decide)
    4. [Prototype](#34-prototype)
    5. [Validate](#35-validate)
4. [Erweiterungen [Optional]](#4-erweiterungen-optional)
5. [Projektorganisation [Optional]](#5-projektorganisation-optional)
6. [KI-Deklaration](#6-ki-deklaration)
7. [Anhang [Optional]](#7-anhang-optional)

> **Hinweis:** Massgeblich sind die im **Unterricht** und auf **Moodle** kommunizierten Anforderungen.

## 1. Ausgangslage
Studierende haben wenig Zeit und ein knappes Budget. Trotzdem möchten viele selbst kochen statt in der Mensa oder am Imbiss zu essen. Rezepte sind heute verstreut (Screenshots, Social Media, Notizen, Kochbücher der Eltern), und bei den meisten Rezepten ist nicht ersichtlich, was sie kosten oder wie sie sich für eine andere Anzahl Personen anpassen lassen.

- **Problem:** Studierende finden im Alltag nicht schnell genug ein passendes Rezept, das günstig und in kurzer Zeit zubereitet ist, und haben ihre bewährten Rezepte nicht an einem Ort. Beispiele aus der Kurzbefragung (siehe 3.1): Mitstudierende kochen oft dieselben Gerichte, weil ihnen Ideen fehlen. Für die Zubereitung suchen sie im Internet oder auf YouTube und verlieren dabei ca. 30 Minuten. Zudem können sie schlecht einschätzen, wie viel sie pro Person brauchen und was eine Portion kostet. Dazu kommt wenig Zeit: Rund drei Viertel der Studierenden arbeiten neben dem Studium (BFS).
- **Ziele:**
  - Eigene Rezepte an einem Ort erfassen, wiederfinden, anpassen und löschen.
  - Auf einen Blick sehen, wie lange ein Rezept dauert und was eine Portion kostet.
  - Rezepte nach Zutat (z. B. «was habe ich noch im Kühlschrank?»), Kategorie, Zeit und Preis finden.
  - Mengen schnell auf die gewünschte Anzahl Portionen umrechnen (z. B. Meal Prep oder WG-Essen).
- **Primäre Zielgruppe:** Studierende (ca. 19–30 Jahre), die allein oder in einer WG wohnen, mit wenig Zeit und Budget selbst kochen und vor allem mit dem Smartphone arbeiten.
- **Weitere Stakeholder [Optional]:** Mitbewohnende (kochen mit), Dozierende des Moduls (Bewertung).

## 2. Lösungsidee
Eine mobile-taugliche Web-App, in der Studierende ihre Rezepte sammeln. Jedes Rezept zeigt Zeit, Portionen und Kosten pro Portion; die Übersicht lässt sich durchsuchen, filtern und nach Zeit oder Preis sortieren.

- **Kernfunktionalität:**
  1. **Rezept finden:** Übersicht → Suche nach Name oder Zutat, Filter nach Kategorie, Sortierung (neueste, schnellste, günstigste) → Rezept öffnen.
  2. **Rezept kochen:** Detailseite → Portionen mit +/− anpassen, Zutatenmengen und Kosten werden umgerechnet → Zubereitungsschritte lesen.
  3. **Rezept erfassen:** «+ Neues Rezept» → Formular (Grunddaten, Zutatenliste, Schritte) → Speichern → Detailseite mit Bestätigung.
  4. **Rezept bearbeiten:** Detailseite → «Bearbeiten» → Formular mit bestehenden Daten → Speichern.
  5. **Rezept löschen:** Detailseite → «Löschen» → Bestätigung → zurück zur Übersicht mit Meldung.
  6. **Favoriten:** Detailseite → «☆ Favorit» → Rezept erscheint unter «Favoriten».
- **Annahmen [Optional]:**
  - Kosten pro Portion und Zubereitungszeit sind für die Zielgruppe die wichtigsten Auswahlkriterien.
  - Die Suche nach Zutaten hilft, vorhandene Lebensmittel zu verwerten.
  - Ein Formular mit separaten Feldern für Menge, Einheit und Zutat ist schnell genug ausfüllbar.
- **Abgrenzung [Optional]:** Keine Benutzerkonten/Anmeldung (alle Testpersonen teilen sich eine Rezeptsammlung), keine Nährwerte, keine automatische Preisermittlung: Die Kosten der 20 Beispielrezepte wurden aus Migros-Preisen vom 23.12.2026 berechnet ([Preiserhebung](docs/preise/migros-preise-2026-12-23.md)), bei eigenen Rezepten gibt man die Kosten selbst ein.

## 3. Vorgehen & Artefakte
Die Durchführung erfolgt phasenbasiert; dokumentiert die wichtigsten Ergebnisse je Phase.

### 3.1 Understand & Define
Die Artefakte zu Understand, Sketch und Decide wurden im Dezember 2026 erstellt, auf Basis des Prototyps und der Testergebnisse.

- **Zielgruppenverständnis:**
  - **Eigene Sicht als Studierender** (Stand 23.12.2026):
    - Ich weiss oft nicht, was ich kochen soll.
    - Viele Rezepte brauchen zu viele oder zu teure Zutaten.
    - Übrig gebliebene Lebensmittel werden häufig nicht verwertet.
    - Ich koche meistens abends nach der Uni zu Hause, mit ca. 20–30 Minuten pro Mahlzeit und etwa CHF 5–8 pro Portion.
  - **Bestehende Lösungen** (so suche ich heute Rezepte): Google, Instagram und YouTube.
    - Gut: grosse Auswahl und viele neue Ideen.
    - Schlecht: Preisangaben fehlen oft, Zutatenmengen muss man selbst umrechnen, und gespeicherte Rezepte findet man später teilweise nicht mehr.
  - **Recherche:**
    - Für Verpflegung rechnet die Universität Zürich in ihrem Budget für Studierende mit ca. CHF 450 pro Monat (CHF 250 zuhause, CHF 200 auswärts), auf Basis der BFS-Erhebung 2020 ([UZH-Budgetvorlage](https://www.studienfinanzierung.uzh.ch/dam/jcr:dd3e9d27-09d0-4b35-acf4-e9c9447b4de9/Budgetvorlage_UZH.pdf)).
    - Rund drei Viertel der Studierenden arbeiten neben dem Studium, im Schnitt 9,7 Stunden pro Semesterwoche ([BFS, Studien- und Lebensbedingungen 2020](https://statistik.admin.ch/en/news/2020-0438)).
    - In der Schweiz werden zu wenig Gemüse, Früchte und Hülsenfrüchte gegessen ([BLV, menuCH](https://www.blv.admin.ch/de/menuch-ergebnisse)).
  - **Kurzbefragung von Mitstudierenden** (23.12.2026, mündlich, 2 Personen): Sie sehen es fast gleich wie ich.
    - Sie kochen oft dieselben Gerichte und haben keine Ideen für neue.
    - Für die Zubereitung schlagen sie im Internet oder auf YouTube nach und verlieren dabei ca. 30 Minuten.
    - Sie können schlecht einschätzen, wie viel sie pro Person brauchen.
  - **Proto-Personas** (auf Basis meiner eigenen Erfahrung und der Kurzbefragung):
    - **Persona 1: Luca Meier**
      - Steckbrief: 25 Jahre, studiert Betriebsökonomie an der ZHAW, eigene Wohnung.
      - Ziele und Herausforderungen: Möchte mit wenig Zeitaufwand selbst kochen. Arbeitet neben dem Studium und hat einen unregelmässigen Tagesablauf. Kocht häufig dieselben Gerichte, weil ihm neue Ideen fehlen.
      - Typischer Satz: «Ich habe keine Lust, nach einem langen Tag noch eine halbe Stunde nach einem Rezept zu suchen.»
    - **Persona 2: Jonas Keller – der budgetbewusste Student**
      - Steckbrief: 22 Jahre, studiert Wirtschaftsinformatik an der ZHAW, wohnt in einer Wohngemeinschaft mit Freunden.
      - Ziele und Herausforderungen: Möchte günstig kochen und Lebensmittelverschwendung vermeiden. Hat ein begrenztes monatliches Budget. Hat Schwierigkeiten, die richtigen Zutatenmengen für mehrere Personen zu bestimmen.
      - Typischer Satz: «Ich möchte mit den Zutaten, die ich bereits zu Hause habe, etwas Leckeres kochen, ohne unnötig Geld auszugeben.»
  - **How-Might-We-Fragen:**
    1. Wie könnten wir Studierenden helfen, ohne grossen Suchaufwand passende und abwechslungsreiche Gerichte zu finden?
    2. Wie könnten wir Studierenden helfen, trotz eines begrenzten Budgets gut und abwechslungsreich zu kochen?
    3. Wie könnten wir Studierenden helfen, die benötigten Zutatenmengen für unterschiedliche Personenzahlen einfach und zuverlässig zu bestimmen?
- **Wesentliche Erkenntnisse:**
  - Zeit und Geld sind knapp: Ein Rezept muss auf einen Blick zeigen, wie lange es dauert und was eine Portion kostet. Bestehende Quellen zeigen den Preis meistens nicht.
  - Das Problem ist oft nicht das Kochen, sondern die Frage «Was koche ich heute?». Eine durchsuchbare und filterbare Sammlung hilft dabei.
  - Mengen umrechnen ist mühsam, und es ist schwer einzuschätzen, wie viel man pro Person braucht. Deshalb rechnet die App die Mengen automatisch auf die gewünschte Anzahl Portionen um.
  - Nachschlagen kostet Zeit (ca. 30 Minuten). Deshalb stehen Zutaten und Schritte an einem Ort, mit Kochmodus zum Abhaken und Timer.
  - Ohne Ideen kocht man immer dasselbe. Beispielrezepte und Filter nach Preis, Zeit und Kategorie geben neue Ideen.
  - Rezepte aus Social Media gehen verloren. Eine eigene Sammlung mit Favoriten löst das.
  - Resten verwerten bleibt ein Bedürfnis. Die Suche nach Zutaten hilft teilweise, eine eigene Funktion «Was habe ich zuhause?» wäre eine mögliche Erweiterung.

### 3.2 Sketch
- **Variantenüberblick:** ✏️ TODO Martin: _[kurz]_
- **Skizzen:** ✏️ TODO Martin: _[Eigene Skizzen mehrerer Varianten (z. B. Kartenübersicht vs. Liste, Formular auf einer Seite vs. Schritt-für-Schritt-Assistent); Unterschiede kurz dokumentieren.]_

### 3.3 Decide
- **Gewählte Variante & Begründung:** Gewählt habe ich die Variante, die im Mockup unten umgesetzt ist: eine Desktop-Ansicht mit der Navigation oben, mit Suche und Filtern direkt über den Rezeptkarten und mit der Einkaufsliste als eigenem Screen. ✏️ TODO Martin (nach den Skizzen): _[kurz nennen, welche anderen Varianten es gab und warum sie verworfen wurden]_
  - **Entscheidkriterien:**
    - **Schnell ein Rezept finden:** In der Kurzbefragung suchten die Studierenden oft lange auf YouTube oder kochten immer dasselbe. Deshalb sind Suche und Filter (Kategorie, Preis, Zeit) gleich oben.
    - **Budget sichtbar machen:** Der Preis pro Portion steht auf jeder Rezeptkarte, und die Einkaufsliste hilft, nur das Nötige zu kaufen (Persona Jonas, HMW-Frage zum Budget).
    - **Mengen ohne Rechnen:** Der Portionenrechner auf der Detailseite rechnet die Zutaten für mehrere Personen um (Problem von Jonas in der WG).
    - **Einfache Bedienung:** Die Navigation ist auf jedem Screen gleich und das Design schlicht, damit man sich ohne Erklärung zurechtfindet.
    - **Machbar im Zeitrahmen:** Die Variante ist mit wenigen Seiten umsetzbar, da ich das Projekt allein mache.
- **End-to-End-Ablauf:** Der Hauptablauf ist: Rezept finden → ansehen und Portionen wählen → Zutaten auf die Einkaufsliste → einkaufen → kochen. Eigene Rezepte erfasst man über «+ Neues Rezept». Die einzelnen Schritte zeigt das Ablaufdiagramm in [3.4](#34-prototype).
  - **User Journey Map** (Persona Jonas, ein Kochabend in der WG; Entwurf mit KI auf Basis der Persona und der Kurzbefragung, siehe Kap. 6):

    | Phase | Was macht Jonas? | Was denkt oder fühlt er? | Problem | Wie hilft die App? |
    |---|---|---|---|---|
    | 1. Hunger, keine Idee | Steht nach der Vorlesung vor dem Kühlschrank, die WG will mitessen | «Schon wieder Pasta?» – unmotiviert | Kocht immer dasselbe, keine Ideen | Übersicht mit Beispielrezepten und Kategorien gibt Ideen |
    | 2. Rezept suchen | Sucht nach etwas Günstigem mit Reis, den er noch hat | «Hoffentlich nicht wieder 30 Minuten YouTube» – leicht gestresst | Online-Suche dauert lange, Preise fehlen | Suche nach Zutat, Filter nach Preis und Zeit, Preis pro Portion auf jeder Karte |
    | 3. Rezept ansehen | Öffnet «Gebratener Reis mit Ei», stellt 4 Portionen ein | «Wie viel brauche ich für vier?» – unsicher | Mengen für mehrere Personen umrechnen ist mühsam | Portionenrechner rechnet Mengen und Kosten automatisch um |
    | 4. Einkaufen | Setzt die Zutaten auf die Einkaufsliste und geht in die Migros | «Nur kaufen, was fehlt» – will sparen | Vergisst Zutaten oder kauft zu viel | Einkaufsliste mit genauen Mengen zum Abhaken |
    | 5. Kochen | Kocht mit dem Handy in der Hand | «Bei welchem Schritt war ich?» – konzentriert | Verliert am Herd den Überblick | Schritte abhaken, Timer direkt beim Schritt |
    | 6. Danach | Die WG fand es gut, er will es wieder kochen | Zufrieden, günstig gegessen | Gute Rezepte gehen sonst verloren | Als Favorit speichern oder eigenes Rezept erfassen |
- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). Selbst in Figma erstellt, ohne KI-Funktionen. 4 verlinkte Screens für den Hauptablauf: Rezept finden, ansehen, erfassen und einkaufen.

  | Rezeptübersicht | Rezeptdetails | Neues Rezept | Einkaufsliste |
  |---|---|---|---|
  | <img src="docs/mockup/01-rezeptuebersicht.png" width="200"> | <img src="docs/mockup/02-rezeptdetails.png" width="200"> | <img src="docs/mockup/03-neues-rezept.png" width="200"> | <img src="docs/mockup/04-einkaufsliste.png" width="200"> |
  | Titel «Günstig & schnell kochen», Suche mit Kategorie und Sortierung, Rezeptkarten mit Bildplatzhalter, Kategorie, Zeit und Preis pro Portion | Kennzahlen oben, Button «Auf die Einkaufsliste», Zutaten mit Portionen +/−, Zubereitung in Schritten, Gesamtkosten | Formular in Abschnitten (Grunddaten, Zutaten, Zubereitung), Pflichtfelder mit *, «+ Zutat hinzufügen» | Zutaten des gewählten Rezepts zum Abhaken, geschätzte Kosten, «Weitere Rezepte ansehen» |

  Die Rezeptkarte ist als wiederverwendbare Komponente («Rezeptkarte / Wireframe») angelegt.

  - **Verlinkungen (klickbar):**
    - Klick auf die erste Rezeptkarte öffnet die Rezeptdetails.
    - «+ Neues Rezept» öffnet das Formular; «Rezept speichern» und «Abbrechen» führen zurück zur Übersicht.
    - «Auf die Einkaufsliste» öffnet die Einkaufsliste.
    - Über die Navigation oben (Rezepte, Einkaufsliste, Neues Rezept) und «← Zurück zur Übersicht» wechselt man zwischen den Hauptseiten.
  - **Abweichungen der App vom Mockup:** In der App kamen später u. a. Preis- und Zeitfilter, Favoriten, Kochmodus mit Timer, Illustrationen und die Handy-Ansicht dazu (siehe Kapitel 4).
  - **Designentscheide:**
    - **Navigation oben:** auf jedem Screen gleich, für eine einheitliche Orientierung und schnellen Zugriff auf die wichtigsten Funktionen.
    - **Desktop-Ansicht:** mehr Platz für Rezeptkarten, Zutaten und Formulare, dadurch bessere Übersicht. (Die App wurde später zusätzlich für das Handy optimiert.)
    - **Suche und Filter oben:** Rezepte schnell finden, ohne lange scrollen zu müssen.
    - **Einkaufsliste als 4. Screen:** erleichtert die Einkaufsplanung und hilft, unnötige Einkäufe zu vermeiden (passt zu Persona Jonas und zur HMW-Frage zum Budget).
    - **Schlichtes Design:** Fokus auf Benutzerfreundlichkeit und Funktion statt auf visuelle Details; Bildplatzhalter zeigen, wo später Bilder hinkommen.

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)
- **Informationsarchitektur:**
  - Hauptnavigation (oben, immer sichtbar): «Rezepte» (Übersicht), «Favoriten» (gefilterte Übersicht), «Einkaufsliste», «+ Neues Rezept» (primäre Aktion, farbig hervorgehoben).
  - Übersicht → Detail → Bearbeiten; von jeder Unterseite führt ein «Zurück»-Link eine Ebene nach oben.
  - Seiten: Übersicht `/`, Detail `/rezepte/[id]`, Erfassen `/rezepte/neu`, Bearbeiten `/rezepte/[id]/bearbeiten`, Einkaufsliste `/einkaufsliste`.
  - Workflows des Prototyps:

```mermaid
flowchart LR
    U["Übersicht<br/>Suche und Filter"] -->|Rezept anklicken| D["Rezeptdetail"]
    U -->|"+ Neues Rezept"| N["Rezept erfassen"]
    N -->|Speichern| D
    D -->|Bearbeiten| E["Rezept bearbeiten"]
    E -->|Speichern| D
    D -->|"Auf die Einkaufsliste"| L["Einkaufsliste"]
    D -->|Löschen| U
```

  Innerhalb der Detailseite: Portionen anpassen, als Favorit markieren, Schritte abhaken und Timer starten. Über die Navigation oben erreicht man jederzeit Rezepte, Favoriten, Einkaufsliste und «+ Neues Rezept»; «Zurück» führt eine Ebene nach oben. Nach dem Löschen kann man es 24 Stunden lang rückgängig machen.
- **User Interface Design:** 
  - **Übersicht:** Begrüssungsbereich mit Kennzahlen, Suche und Filter, Rezeptkarten mit Illustration, Kategorie-Etikett, Zeit und Preis pro Portion.

    ![Übersicht Desktop](docs/screenshots/uebersicht.png)
  - **Detailseite:** Kennzahlen oben, links Zutaten mit Portionenrechner, rechts die Zubereitung zum Abhaken.

    ![Detailseite](docs/screenshots/portionenrechner.png)
  - **Formular «Neues Rezept»:** in Abschnitte gegliedert (Grunddaten, Zutaten, Zubereitung), Pflichtfelder mit *.

    ![Formular Neues Rezept](docs/screenshots/formular-neu.png)
  - **Handy-Ansicht:** einspaltig, Filter untereinander, grosse Buttons.

    ![Übersicht Handy](docs/screenshots/uebersicht-handy.png) ![Detailseite Handy](docs/screenshots/detail-handy.png)
- **Designentscheidungen:**
  - **Mobile first:** Gekocht wird mit dem Handy in der Hand. Grosse Touch-Ziele (mind. 44 px), einspaltiges Layout auf kleinen Bildschirmen, kompakte Navigation.
  - **Kosten pro Portion statt Gesamtkosten** auf den Karten, weil Rezepte mit unterschiedlicher Portionenzahl sonst nicht vergleichbar sind.
  - **Portionenrechner direkt bei den Zutaten** (+/−), mit Brüchen (½, ¼) statt Dezimalzahlen, weil Mengen so in der Küche lesbar sind.
  - **Löschen mit Bestätigung im Seitenfluss** statt Browser-Dialog. Nach der Evaluation (F6): Die Bestätigung sagt, dass das Rezept für alle gelöscht wird, und nach dem Löschen gibt es «↶ Rückgängig».
  - **Hinweis «Rezepte sind für alle sichtbar»** oben im Formular (nach der Evaluation, F1), weil die App ein gemeinsames Kochbuch ohne Benutzerkonten ist.
  - **Kochmodus auf der Detailseite:** Schritte abhaken und Timer direkt beim Schritt, weil man beim Kochen mit dem Handy schnell den Überblick verliert.
  - **Foto-Upload statt Bild-Adresse** (nach der Evaluation, F2): Fotos werden im Browser verkleinert, damit der Upload auch mit dem Handy schnell geht.
  - **Rückmeldungen:** Erfolgsmeldung nach Speichern/Löschen, Fehlermeldungen direkt beim betroffenen Feld plus Zusammenfassung oben im Formular; Eingaben bleiben bei Fehlern erhalten.
  - **Zutaten als Zeilen (Menge, Einheit, Name)** statt Freitext, damit der Portionenrechner Mengen umrechnen kann. Komma und Brüche («1,5», «1/2») werden akzeptiert.
  - Warme, ruhige Farbgebung (Orange als Akzentfarbe für primäre Aktionen), Emoji je Kategorie als Platzhalter, wenn kein Bild vorhanden ist.

#### 3.4.2. Umsetzung (Technik)
- **Technologie-Stack:** SvelteKit 3 (verbindliche Vorgabe) mit Svelte 5 (Runes) und TypeScript. Bibliotheken: [`postgres`](https://github.com/porsager/postgres) (Datenbanktreiber), [`@netlify/database`](https://www.npmjs.com/package/@netlify/database) (stellt die Netlify-Datenbank bereit), [`@sveltejs/adapter-netlify`](https://svelte.dev/docs/kit/adapter-netlify); für Entwicklung und Tests [`@electric-sql/pglite`](https://pglite.dev/) (eingebettetes Postgres) und Vitest.
- **Tooling:** Visual Studio Code, Git/GitHub, Netlify. Den Einsatz von KI beschreibt Kapitel [6](#6-ki-deklaration).
- **Vorgehen bei der Implementierung:** Die erste lauffähige Version (Mindestumfang: CRUD für Rezepte mit Datenbank) wurde mit dem KI-Agenten Claude Code erstellt, auf Basis der Kursunterlagen und der Anforderungen. Reihenfolge: Projekt-Setup → Datenmodell und Datenzugriff mit automatisierten Tests → Seiten und Formulare → Prüfung im Browser (Desktop und Handy-Ansicht) → Deployment. Jeder funktionierende Schritt wurde committet. Details zum Zusammenspiel siehe [Kap. 6](#6-ki-deklaration).
- **Überarbeitungen nach der Evaluation:** Nach dem Usability-Test (16.12.2026) habe ich entschieden, welche Befunde umgesetzt werden: Hinweis «Rezepte sind für alle sichtbar» (F1), Foto-Upload (F2), mehr Beispielrezepte (F3), Rückmeldung beim Favoriten (F5) und Löschen rückgängig machen (F6). Nährwerte habe ich bewusst zurückgestellt. Dazu kamen eigene Ideen: Kochmodus mit Timer, später Illustrationen, Design-Feinschliff, Einkaufsliste und echte Migros-Preise. Umgesetzt hat sie der KI-Agent, geprüft habe ich sie jeweils in der App (Details in [3.5](#35-validate) und [Kap. 4](#4-erweiterungen-optional)).
- **Struktur & Komponenten:**
  - `src/routes/+page.svelte` / `+page.server.ts` – Übersicht mit Suche, Filter, Sortierung (GET-Parameter, damit Links teilbar sind und der Zurück-Button funktioniert)
  - `src/routes/rezepte/[id]/` – Detailseite mit Portionenrechner; Form Actions `favorite` und `delete`
  - `src/routes/rezepte/neu/` und `src/routes/rezepte/[id]/bearbeiten/` – Erfassen und Bearbeiten (Form Actions)
  - `src/lib/components/RecipeForm.svelte` – gemeinsames Formular (dynamische Zutatenzeilen, Fehleranzeige, Foto-Upload mit Verkleinerung im Browser)
  - `src/lib/components/StepTimer.svelte` – Timer für einen Zubereitungsschritt (Start, Pause, Signalton)
  - `src/lib/list-state.svelte.ts` – merkt sich die letzte Übersicht mit Filtern für «Zurück zur Übersicht»
  - `src/routes/bilder/[id]/+server.ts` – liefert hochgeladene Fotos aus
  - `src/lib/recipes.ts` – Typen und reine Funktionen: Validierung (`parseRecipeForm`), Umrechnung (`scaleAmount`), Formatierung (`formatAmount`, `formatChf`), Zeit im Schritt erkennen (`findStepMinutes`)
  - `src/lib/server/` – Datenbankzugriff (`db.ts`, `schema.ts`, `recipes.ts`, `images.ts`)
  - Kein globaler Store nötig: Daten kommen über `load`-Funktionen; lokaler UI-State (z. B. Portionen, Lösch-Bestätigung) mit `$state`/`$derived`.
- **Daten & Schnittstellen:**
  - Postgres-Datenbank (Netlify Database). Tabellen `recipes` (Titel, Beschreibung, Kategorie, Zeit, Portionen, Kosten, Bild-Adresse, Schritte, Favorit, Zeitstempel) und `ingredients` (Rezept-ID, Position, Name, Menge, Einheit; `ON DELETE CASCADE`). Nach der Evaluation dazugekommen: Spalte `deleted_at` (gelöschte Rezepte bleiben 24 Stunden wiederherstellbar), Tabelle `images` (hochgeladene Fotos) und `app_meta` (merkt sich, welche Beispielrezepte schon eingefügt wurden).
  - Tabellen und die 20 Beispielrezepte werden beim ersten Zugriff automatisch angelegt (`src/lib/server/schema.ts`). Eine bestehende Datenbank mit den ersten 8 Rezepten erhält die neuen Beispielrezepte einmalig.
  - **Kosten der Beispielrezepte:** am 23.12.2026 aus Preisen des Migros-Online-Shops berechnet (nur der benötigte Anteil der Packung, Annahmen offen dokumentiert in [`docs/preise/migros-preise-2026-12-23.md`](docs/preise/migros-preise-2026-12-23.md)). Vorher waren die Kosten geschätzt. **Entscheid:** Gerechnet wird mit den günstigsten passenden Produkten und nur mit dem verbrauchten Anteil. Dadurch sind einzelne Gerichte sehr günstig (z. B. Pasta Aglio e Olio ca. CHF 0.45 pro Portion). An der Kasse zahlt man mehr, weil man ganze Packungen kauft; dafür reichen diese für mehrere Mahlzeiten. Die App zeigt damit bewusst, wie günstig Kochen für Studierende sein kann. Ein kurzer Hinweis auf der Übersicht erklärt die Berechnung. Bestehende Datenbanken erhalten die neuen Kosten einmalig (`updateSeedPrices`), aber nur, wo niemand die Kosten geändert hat.
  - Lesen über `load`-Funktionen, Schreiben über SvelteKit Form Actions (funktionieren auch ohne JavaScript, mit `use:enhance` ohne Neuladen). Validierung auf dem Server.
  - Rezept und Zutaten werden in einer einzigen SQL-Anweisung gespeichert (atomar). Alle Abfragen sind parametrisiert (Schutz vor SQL-Injection).
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge). Bis zum Usability-Test lief die App auf Netlify, seit dem 23.12.2026 auf Vercel mit einer Neon-Postgres-Datenbank (Wechsel mit Einverständnis des Dozenten, siehe «Probleme und Lösungen»). Beide bauen bei jedem Push auf `main` automatisch neu; welcher Adapter verwendet wird, entscheidet `vite.config.ts` anhand der Umgebungsvariable `VERCEL`.
- **Besondere Entscheidungen:**
  - Keine Anmeldung: vereinfacht den Test, dafür sehen alle dieselben Rezepte.
  - Lokal läuft ohne Einrichtung eine eingebettete Datenbank (PGlite), in Produktion Postgres. Dieselben SQL-Anweisungen für beide.
  - Fotos werden in der Datenbank gespeichert (Base64) statt in einem separaten Dateispeicher. Für einen Prototyp mit kleinen, im Browser verkleinerten Fotos ist das einfacher und funktioniert lokal und online gleich.
  - Löschen als «Soft Delete» (`deleted_at`), damit «Rückgängig» möglich ist; nach 24 Stunden wird endgültig gelöscht.

- **Probleme und Lösungen:**

  | Datum | Problem | Ursache | Lösung |
  |---|---|---|---|
  | 21.12.2026 | Neue Version wurde auf Netlify nicht mehr veröffentlicht. | Die Gratis-Credits von Netlify waren aufgebraucht (jeder Produktions-Deploy kostet 15 von 300 Credits pro Monat). Viele Deploys entstanden durch reine Doku-Änderungen. | Netlify baut nur noch, wenn sich Code ändert (`ignore`-Regel in `netlify.toml`). Wechsel auf Vercel, nach Rückfrage beim Dozenten (22.12.2026). |
  | 23.12.2026 | Erste Version auf Vercel zeigte «Internal Error». | Auf Vercel war noch keine Datenbank verbunden. | Neon-Postgres über Vercel → Storage verbunden; Vercel setzt `DATABASE_URL` automatisch. Die App liest zusätzlich `POSTGRES_URL` und `STORAGE_DATABASE_URL` (`src/env.ts`). |
  | 23.12.2026 | App lief, zeigte aber «0 Rezepte». | Auf Vercel spricht die App die Datenbank direkt über `postgres.js` an, auf Netlify über `@netlify/database`. `postgres.js` gab die Zutatenliste so weiter, dass Postgres sie nicht als Liste erkannte («cannot extract elements from a scalar»). Ausserdem merkte sich die App die Beispielrezepte als «eingefügt», bevor das Einfügen geklappt hatte. | Zutatenliste wird als Text übergeben und in der Abfrage umgewandelt. Schlägt das Einfügen fehl, wird die Markierung zurückgesetzt; eine leere Datenbank mit Markierung wird repariert. Geprüft mit einem lokalen Postgres 16 und `postgres.js`. |
  | 23.12.2026 | Nach der Korrektur zeigte die App 32 statt 20 Rezepte. | Vercel startete zwei Server-Instanzen gleichzeitig. Die Reparatur aus der vorherigen Korrektur lief in beiden, so wurden 12 Beispielrezepte doppelt eingefügt. | Reparatur entfernt; ein einmaliger Aufräumschritt löscht doppelte Beispielrezepte (das älteste bleibt). Lokal mit doppelten Einträgen nachgestellt und geprüft. |

  Gelernt: Lokal und in den Tests lief die App mit PGlite, online mit einem anderen Treiber. Fehler, die nur mit einem Treiber auftreten, zeigen sich erst nach dem Deployment. Darum wurde dieser Weg zusätzlich lokal mit echtem Postgres getestet.

### 3.5 Validate

> **Hinweis:** Die Evaluation muss nachvollziehbar dokumentiert sein. Belegt die beschriebenen Beobachtungen und Resultate durch geeignete Nachweise und verlinkt diese im Feld «Nachweise». Die Materialien können im Repository abgelegt oder im Anhang aufgeführt werden. Personenbezogene Angaben sind zu anonymisieren.

- **Getestete Version:** Separat deployt; Link und Commit/Tag siehe «Getestete Version» in der [Projektübersicht](#projektübersicht--zugänge).
- **Ziele der Prüfung:**
  - Finden Testpersonen ohne Hilfe ein passendes Rezept (Suche, Filter)?
  - Sind Portionenrechner, Erfassen, Bearbeiten, Favoriten und Löschen verständlich?
  - Was fehlt der Zielgruppe noch (Input für Erweiterungen)?
- **Vorgehen:** Moderierter Test mit der deployten Version; die Testpersonen lösten 6 Aufgaben, danach wurde mündlich Feedback nach dem Feedback Grid (gut / gestört / unklar / Ideen) eingeholt und vom Testleiter notiert. Beide Tests fanden vor Ort statt. TP1 testete auf dem Laptop, TP2 auf dem Handy. So wurden beide Ansichten geprüft. TP1 dachte während des Tests laut (Thinking Aloud), TP2 nicht. Bei TP2 stützen sich die Beobachtungen deshalb vor allem auf das Verhalten und das Feedback danach.
- **Stichprobe:** 2 Testpersonen (TP1, TP2), Durchführung am 16.12.2026.
  - **TP1:** 23 Jahre, Student/in an der ZHAW, besucht ebenfalls das Modul Prototyping, wohnt bei den Eltern, kocht ab und zu selber.
  - **TP2:** 22 Jahre, Student/in an der ZHAW, besucht ebenfalls das Modul Prototyping, wohnt bei den Eltern, kocht fast nie selber.
  - **Einschränkung:** Beide gehören zur Zielgruppe (Studierende), wohnen aber noch bei den Eltern und kochen wenig. Studierende mit eigener Wohnung oder WG (wie die Personas Luca und Jonas) wurden nicht getestet. Weil beide das Fach kennen, sind sie zudem mit Web-Apps vertraut.
- **Aufgaben/Szenarien:** Ausgangslage: «Sie sind Student:in mit wenig Zeit und Budget und wollen Ihre Rezepte an einem Ort sammeln.»
  1. Sie haben noch Eier im Kühlschrank. Finden Sie ein Rezept, in dem Eier vorkommen.
  2. Heute Abend kommen 6 Freunde zum Essen. Finden Sie heraus, wie viel von jeder Zutat Sie dafür brauchen.
  3. Ihre Mutter hat Ihnen ihr Rezept für Rüeblikuchen verraten. Halten Sie es so fest, dass Sie es später wiederfinden.
  4. Beim Nachkochen merken Sie, dass der Kuchen 10 Minuten länger braucht. Passen Sie das an.
  5. Sie möchten Ihre Lieblingsrezepte schnell wiederfinden. Sorgen Sie dafür.
  6. Ein Rezept hat Ihnen nicht geschmeckt. Entfernen Sie es.
- **Kennzahlen & Beobachtungen:**
  - **Erfolgsquote:** 12 von 12 Aufgaben gelöst (100 %). TP2 löste alle 6 Aufgaben im Test; TP1 löste Aufgaben 1–5 im Test und holte Aufgabe 6 (Löschen) direkt danach nach («sehr benutzerfreundlich», «einfach zu bedienen»).
  - **Zeitbedarf TP1 und TP2** (nachträgliche Schätzung des Testleiters, nicht gestoppt): ca. 2 Min. pro Aufgabe, Aufgabe 4 (Bearbeiten) ca. 3 Min. (TP1 Aufgabe 6: keine Zeitangabe); passt zur Unklarheit beim Bearbeiten (F1).
  - Qualitative Findings aus dem Feedback Grid:
    - **Positiv (TP1, TP2):** Favoritenfunktion, Portionenrechner, Zubereitung direkt beim Rezept, Filter nach Kategorie, benutzerfreundliche und einfache Bedienung.
    - **F1 – Unklarheit beim Bearbeiten (TP2):** Unklar, ob eine Änderung nur für die eigene Person oder für alle gilt.
    - **F2 – Bilder fehlen (TP1, TP2).**
    - **F3 – Wenig Rezepte (TP2).**
    - **F4 – Nährwerte gewünscht (TP1, TP2):** Kalorien pro Gericht; Empfehlungen nach Nährwertziel («heute 80 g Protein»).
    - **F5 – Favoriten-Liste nicht sofort gefunden (TP2, Nachfrage nach dem Test):** «ja, aber brauchte einen Moment».
    - **F6 – Unsicherheit beim Löschen (TP2, Nachfrage nach dem Test):** «bisschen» Angst, aus Versehen etwas zu löschen.
- **Nachweise:** [Ausgefüllte, anonymisierte Protokolle (PDF)](docs/evaluation/Usability-Test_Rezeptbuch_ausgefuellt.pdf), [Auswertung mit Issue Map und Schweregraden](docs/evaluation/auswertung.md), [Testaufgaben/Vorlage](docs/evaluation/Usability-Test_Rezeptbuch_Vorlage.pdf)
- **Zusammenfassung der Resultate:** Beide Testpersonen bewerteten die App als benutzerfreundlich und einfach zu bedienen; besonders Favoriten, Portionenrechner und Kategorie-Filter kamen gut an. Am meisten vermisst wurden Bilder der Gerichte und Nährwertangaben. Ein Verständnisproblem gab es beim Bearbeiten: Es war nicht klar, dass alle dieselbe Rezeptsammlung teilen. Kleinere Unsicherheiten zeigten sich beim Wiederfinden der Favoriten und beim Löschen.
- **Wichtigste Erkenntnis:** Die App ist ein gemeinsames Kochbuch ohne Benutzerkonten: Wer ein Rezept bearbeitet oder löscht, ändert es für alle. Für die Testpersonen wirkte die App aber wie ein persönliches Kochbuch (F1, F6). Für den Prototyp wird das mit einem Hinweis und einer Rückgängig-Funktion gelöst; die eigentliche Lösung wären Benutzerkonten mit eigener Sammlung (Ausblick, nicht Teil dieses Prototyps).
- **Abgeleitete Verbesserungen** (priorisiert; Issue Map, Schweregrade nach Nielsen 0–4 und Handlungsempfehlungen siehe [Auswertung](docs/evaluation/auswertung.md)):
  1. **Hinweis «Rezepte sind für alle sichtbar» beim Erfassen/Bearbeiten** (F1, Schweregrad 2, hohe Priorität, [#1](https://github.com/MartinFilipovic/rezeptbuch/issues/1)): behebt ein Verständnisproblem mit wenig Aufwand.
  2. **Bild-Upload** (F2, Schweregrad 2, hohe Priorität, [#2](https://github.com/MartinFilipovic/rezeptbuch/issues/2)): von beiden Testpersonen genannt.
  3. **Nährwerte pro Portion inkl. Filter** (F4, Anforderung, [#3](https://github.com/MartinFilipovic/rezeptbuch/issues/3)): von beiden genannt, passt zur Zielgruppe.
  4. **Rückmeldung nach «Favorit» mit Link zur Favoriten-Liste** (F5, Schweregrad 1, [#4](https://github.com/MartinFilipovic/rezeptbuch/issues/4)).
  5. **Löschen rückgängig machen** (F6, Schweregrad 1, [#5](https://github.com/MartinFilipovic/rezeptbuch/issues/5)).
  6. **Mehr Beispielrezepte** (F3, Schweregrad 1, [#6](https://github.com/MartinFilipovic/rezeptbuch/issues/6)).
- **Umsetzung nach dem Test (21.12.2026):** Umgesetzt sind 1 (Hinweis), 2 (Foto-Upload), 4 (Favorit-Rückmeldung), 5 (Rückgängig) und 6 (20 statt 8 Beispielrezepte). Nährwerte (3) sind bewusst zurückgestellt. Zusätzlich behoben wurden zwei Fehler, die bei der Überprüfung nach dem Test auffielen: «Zurück zur Übersicht» verlor Suche und Filter, und die Portionenzahl oben auf der Detailseite passte sich beim Umrechnen nicht an. Details in Kapitel 4.

## 4. Erweiterungen [Optional]
Dokumentiert hier Erweiterungen über den Mindestumfang hinaus. Ordnet jede Erweiterung einem der beiden Unterkapitel zu und beschreibt sie einzeln.

> **Hinweis zur Bewertung:** Nur dokumentierte Erweiterungen werden bewertet. Für nicht dokumentierte Erweiterungen oder Erweiterungen, deren Beschreibung bzw. Nachweise die folgenden Vorgaben nicht erfüllen, werden keine Punkte vergeben.

### 4.1 Software-Erweiterungen

#### 4.1.1 Portionenrechner
- **Beschreibung & Nutzen:** Auf der Detailseite lässt sich die Portionenzahl mit +/− anpassen. Alle Zutatenmengen und die Kosten werden live umgerechnet und als gut lesbare Brüche (½, ¼, ⅓) angezeigt. Nutzen: Meal Prep und Kochen für die WG ohne Kopfrechnen.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt Anzeigen, Erfassen und Bearbeiten von Daten; die Umrechnung ist eine zusätzliche Funktion.
- **Umsetzung:** Reine Funktionen `scaleAmount` und `formatAmount` in [`src/lib/recipes.ts`](src/lib/recipes.ts), UI in [`src/routes/rezepte/[id]/+page.svelte`](src/routes/rezepte/%5Bid%5D/+page.svelte) (`servings` als `$derived`-Wert, der überschrieben werden kann). Tests in [`src/lib/recipes.test.ts`](src/lib/recipes.test.ts).
- **Nachweise:** Shakshuka von 2 auf 4 Portionen umgerechnet, mit Hinweis «Mengen umgerechnet von 2 auf 4 Portionen»:

  ![Portionenrechner](docs/screenshots/portionenrechner.png)
- **Bezug zur Evaluation:** Nein

#### 4.1.2 Suche, Filter und Sortierung
- **Beschreibung & Nutzen:** Volltextsuche über Titel, Beschreibung **und Zutaten**, Filter nach Kategorie, Favoriten, **maximalem Preis pro Portion** (bis 2/3/5 CHF) und **maximaler Zeit** (bis 15/30/45 Min.), Sortierung nach neueste/schnellste/günstigste (pro Portion)/Name. «Zurück zur Übersicht» behält Suche und Filter. Nutzen: Rezepte für vorhandene Zutaten und nach den Hauptkriterien der Zielgruppe (Zeit, Preis) finden.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt das Laden und Anzeigen; Suche, Filter und Sortierung gehen darüber hinaus.
- **Umsetzung:** `listRecipes` in [`src/lib/server/recipes.ts`](src/lib/server/recipes.ts) (parametrisierte SQL-Abfrage), Filterformular per GET in [`src/routes/+page.svelte`](src/routes/+page.svelte), letzte Übersicht in [`src/lib/list-state.svelte.ts`](src/lib/list-state.svelte.ts). Tests in [`src/lib/server/recipes.test.ts`](src/lib/server/recipes.test.ts).
- **Nachweise:** Suche «Tomaten» mit Filter «bis 2 CHF / Portion», 3 Treffer:

  ![Suche und Preisfilter](docs/screenshots/suche-filter.png)
- **Bezug zur Evaluation:** Teilweise. Suche und Kategorie-Filter wurden im Test gelobt. Preis- und Zeitfilter kamen danach dazu, weil «günstig und schnell» die Hauptkriterien der Zielgruppe sind; mit 20 statt 8 Beispielrezepten (F3) liefern die Filter auch mehr Treffer.

#### 4.1.3 Favoriten
- **Beschreibung & Nutzen:** Rezepte können mit einem Stern als Favorit markiert und über die Navigation «Favoriten» gesammelt angezeigt werden.
- **Abgrenzung zum Mindestumfang:** Zusätzliche Funktion über Erfassen/Bearbeiten hinaus.
- **Umsetzung:** Form Action `favorite` in [`src/routes/rezepte/[id]/+page.server.ts`](src/routes/rezepte/%5Bid%5D/+page.server.ts), `setFavorite` in [`src/lib/server/recipes.ts`](src/lib/server/recipes.ts). Nach dem Test: Bestätigung «Zu deinen Favoriten hinzugefügt» mit Link «Favoriten ansehen».
- **Nachweise:** Bestätigung nach dem Klick auf «Favorit»:

  ![Favorit Bestätigung](docs/screenshots/favorit-bestaetigung.png)
- **Bezug zur Evaluation:** Ja. Die Favoriten wurden gelobt, TP2 fand die Favoriten-Liste aber erst nach einem Moment (F5, [#4](https://github.com/MartinFilipovic/rezeptbuch/issues/4)). Die Bestätigung mit Link löst das.

#### 4.1.4 Kochmodus: Schritte abhaken und Timer
- **Beschreibung & Nutzen:** Beim Kochen lassen sich die Zubereitungsschritte abhaken (durchgestrichen, Anzeige «2 von 5 erledigt»). Enthält ein Schritt eine Zeitangabe («10 Minuten köcheln», «5–7 Minuten»), erscheint ein Timer-Knopf; der Timer zählt herunter und meldet sich am Ende mit Signalton und Vibration. Nutzen: Man verliert am Herd nicht den Überblick und braucht keine separate Timer-App.
- **Abgrenzung zum Mindestumfang:** Reine Zusatzfunktion für die Nutzung beim Kochen.
- **Umsetzung:** `findStepMinutes` und `formatCountdown` in [`src/lib/recipes.ts`](src/lib/recipes.ts) (mit Tests), Komponente [`src/lib/components/StepTimer.svelte`](src/lib/components/StepTimer.svelte), Abhaken in [`src/routes/rezepte/[id]/+page.svelte`](src/routes/rezepte/%5Bid%5D/+page.svelte).
- **Nachweise:** Linsen-Dal mit 2 abgehakten Schritten («2 von 5 erledigt») und laufendem 20-Minuten-Timer:

  ![Kochmodus](docs/screenshots/kochmodus.png)
- **Bezug zur Evaluation:** Nein. Eigene Idee des Studierenden nach dem Test.

#### 4.1.5 Foto-Upload
- **Beschreibung & Nutzen:** Statt einer Bild-Adresse kann direkt ein Foto vom Handy oder Computer hochgeladen werden, mit Vorschau. Grosse Fotos werden im Browser auf höchstens 1200 px verkleinert. Beim Bearbeiten kann das Bild ersetzt oder entfernt werden.
- **Abgrenzung zum Mindestumfang:** Datei-Upload und Bildspeicherung gehen über das Erfassen von Textdaten hinaus.
- **Umsetzung:** Upload und Verkleinerung in [`src/lib/components/RecipeForm.svelte`](src/lib/components/RecipeForm.svelte), Prüfung und Speicherung in [`src/lib/server/images.ts`](src/lib/server/images.ts) (nur JPG/PNG/WebP, max. 3 MB), Auslieferung über [`src/routes/bilder/[id]/+server.ts`](src/routes/bilder/%5Bid%5D/+server.ts). Test in [`src/lib/server/recipes.test.ts`](src/lib/server/recipes.test.ts).
- **Nachweise:** Formular «Bearbeiten» mit Vorschau eines hochgeladenen Testbilds:

  ![Foto-Upload Vorschau](docs/screenshots/foto-upload-vorschau.png)
- **Bezug zur Evaluation:** Ja. Beide Testpersonen vermissten Bilder (F2, [#2](https://github.com/MartinFilipovic/rezeptbuch/issues/2)).

#### 4.1.6 Löschen rückgängig machen
- **Beschreibung & Nutzen:** Nach dem Löschen erscheint «↶ Rückgängig». Gelöschte Rezepte lassen sich 24 Stunden lang wiederherstellen, danach werden sie endgültig entfernt. Die Bestätigung weist darauf hin, dass das Rezept für alle gelöscht wird.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt kein Löschen und keine Wiederherstellung.
- **Umsetzung:** Soft Delete mit Spalte `deleted_at`, Funktionen `deleteRecipe` und `restoreRecipe` in [`src/lib/server/recipes.ts`](src/lib/server/recipes.ts), Form Action `restore` in [`src/routes/+page.server.ts`](src/routes/+page.server.ts). Tests in [`src/lib/server/recipes.test.ts`](src/lib/server/recipes.test.ts).
- **Nachweise:** Bestätigung vor dem Löschen und Meldung mit «↶ Rückgängig» danach:

  ![Bestätigung Löschen](docs/screenshots/loeschen-bestaetigung.png) ![Meldung gelöscht mit Rückgängig](docs/screenshots/geloescht-rueckgaengig.png)
- **Bezug zur Evaluation:** Ja. TP2 hatte «bisschen» Angst, aus Versehen zu löschen (F6, [#5](https://github.com/MartinFilipovic/rezeptbuch/issues/5)).

#### 4.1.7 Illustrationen für die Beispielrezepte
- **Beschreibung & Nutzen:** Jedes der 20 Beispielrezepte hat eine eigene gezeichnete Illustration (Gericht von oben, im flachen Stil) statt eines Emojis auf einer leeren Fläche. Die Übersicht wirkt dadurch einladender, und man erkennt die Gerichte schneller. Eigene Fotos (Kapitel 4.1.5) ersetzen die Illustration, wenn man eines hochlädt.
- **Abgrenzung zum Mindestumfang:** Bilder sind nicht verlangt.
- **Umsetzung:**
  - 20 SVG-Dateien in [`static/illustrationen/`](static/illustrationen/), von der KI gezeichnet (keine fremden Vorlagen oder Bilder, daher keine Urheberrechtsfragen). Echte Fotos von Bildportalen waren aus der Arbeitsumgebung nicht erreichbar.
  - Die Beispielrezepte in [`src/lib/server/schema.ts`](src/lib/server/schema.ts) verweisen auf ihre Illustration. Bestehende Datenbanken erhalten die Illustrationen einmalig (`addSeedIllustrations`), aber nur für Beispielrezepte ohne eigenes Foto.
  - Bildbereich der Karten mit festem Seitenverhältnis, damit Fotos und Illustrationen gleich hoch sind. Alternativtext «Illustration: …» bzw. «Foto: …».
  - Test in [`src/lib/server/recipes.test.ts`](src/lib/server/recipes.test.ts) (Illustrationen werden ergänzt, eigene Fotos bleiben).
- **Nachweise:** Alle 20 Illustrationen: [`docs/screenshots/illustrationen-uebersicht.png`](docs/screenshots/illustrationen-uebersicht.png). Übersicht: ![Übersicht mit Illustrationen](docs/screenshots/uebersicht.png)
- **Bezug zur Evaluation:** Nein. Eigener Wunsch des Studierenden nach dem Wechsel auf Vercel (23.12.2026): Das Design wirkte ohne Bilder «mager».

#### 4.1.8 Design-Feinschliff der Übersicht
- **Beschreibung & Nutzen:**
  - **Begrüssungsbereich** oben auf der Übersicht: sagt in einem Satz, worum es geht, und zeigt Kennzahlen aus der Datenbank (Anzahl Rezepte, günstigste Portion, kürzeste Zeit). So sieht man sofort den Nutzen «günstig und schnell».
  - **Farbe pro Kategorie** bei den Etiketten (Frühstück gelb, Hauptgericht orange, Salat grün, Snack blau, Dessert rosa), damit man die Übersicht schneller überfliegen kann.
  - **Stern auf jeder Karte:** Favoriten direkt in der Übersicht markieren oder entfernen, ohne das Rezept zu öffnen.
- **Abgrenzung zum Mindestumfang:** Nicht verlangt.
- **Umsetzung:** [`src/routes/+page.svelte`](src/routes/+page.svelte) (Begrüssungsbereich, Kennzahlen mit `$derived.by`, Stern als eigenes Formular neben dem Link, mit `use:enhance`, funktioniert auch ohne JavaScript), Action `favorite` in [`src/routes/+page.server.ts`](src/routes/+page.server.ts), Kategorie-Farben in [`src/app.css`](src/app.css) (Textkontrast geprüft, dunkle Schrift auf hellem Grund). Lokal geprüft auf Desktop und Handy, mit und ohne JavaScript.
- **Nachweise:** 

  ![Übersicht mit Begrüssungsbereich](docs/screenshots/uebersicht.png)
- **Bezug zur Evaluation:** Teilweise. Die Favoritenfunktion gefiel TP1 sehr (F5), der Stern macht sie schneller erreichbar. Der Rest ist ein eigener Wunsch nach dem Test (23.12.2026), weil die Seite «mager» wirkte.

#### 4.1.9 Einkaufsliste
- **Beschreibung & Nutzen:** Auf der Rezeptseite legt «🛒 Auf die Einkaufsliste» alle Zutaten in der gewählten Anzahl Portionen auf eine Einkaufsliste. Gleiche Zutaten aus mehreren Rezepten werden zusammengezählt (z. B. Knoblauch aus zwei Rezepten). Im Laden hakt man ab, was im Korb ist; «Erledigte entfernen» und «Liste leeren» räumen auf. In der Navigation zeigt eine Zahl, wie viele Artikel noch offen sind.
- **Abgrenzung zum Mindestumfang:** Nicht verlangt.
- **Umsetzung:**
  - Reine Logik (umrechnen, zusammenzählen, gespeicherte Daten prüfen) in [`src/lib/shopping.ts`](src/lib/shopping.ts) mit Tests in [`src/lib/shopping.test.ts`](src/lib/shopping.test.ts).
  - Zustand mit Svelte-Runes in [`src/lib/shopping.svelte.ts`](src/lib/shopping.svelte.ts), gespeichert im Browser (`localStorage`).
  - Seite [`src/routes/einkaufsliste/+page.svelte`](src/routes/einkaufsliste/+page.svelte), Button auf der Rezeptseite, Link mit Zähler im Layout.
  - **Entscheid:** Die Einkaufsliste liegt bewusst nicht in der gemeinsamen Datenbank, sondern nur im eigenen Browser. Sonst würden alle (wie bei den Rezepten, siehe F1 in der Evaluation) dieselbe Liste sehen und sich gegenseitig Artikel abhaken. Ohne Benutzerkonten ist eine persönliche Liste nur so möglich.
  - Bekannte Grenze: Einzahl und Mehrzahl werden nicht zusammengezählt («Knoblauchzehe» und «Knoblauchzehen» erscheinen getrennt).
- **Nachweise:** Shakshuka und Linsen-Dal auf der Liste, 3 von 16 Artikeln abgehakt:

  ![Einkaufsliste](docs/screenshots/einkaufsliste.png)
- **Bezug zur Evaluation:** Nein, aber zur eigenen Recherche (3.1): Persona Jonas kocht für die WG und hat ein knappes Budget; mit der Liste kauft er genau die Mengen ein, die er für die gewählte Anzahl Personen braucht (HMW-Frage 3). Eigener Wunsch des Studierenden (23.12.2026).

<!-- Weitere mögliche Erweiterungen: Bildschirm im Kochmodus wach halten (Screen Wake Lock API, Idee des Studierenden vom 25.12.2026), Nährwerte (Protein, kcal) pro Portion als Richtwerte (#3), «Was habe ich zuhause?» mit mehreren Zutaten, Wochenplaner, Benutzerkonten mit eigener Sammlung. -->

### 4.2 Weitere Erweiterungen

#### 4.2.1 Automatisierte Tests und Agenten-Konfiguration
- **Beschreibung & Nutzen:** Unit- und Datenbanktests (Vitest mit In-Memory-Postgres) für Validierung, Umrechnung und alle Datenbankoperationen; `AGENTS.md` mit Projektkontext und Arbeitsregeln für KI-Agenten. Nutzen: Änderungen (auch durch KI) werden automatisch geprüft, Agenten arbeiten nach festen Konventionen.
- **Abgrenzung zum Mindestumfang:** Tests und Agenten-Konfiguration sind nicht verlangt.
- **Umsetzung:** [`src/lib/recipes.test.ts`](src/lib/recipes.test.ts), [`src/lib/server/recipes.test.ts`](src/lib/server/recipes.test.ts), [`AGENTS.md`](AGENTS.md). Ausführen mit `npm run test`.
- **Nachweise:** 

  ![Testausgabe 27 passed](docs/screenshots/tests-27-passed.png)
- **Bezug zur Evaluation:** Nein

## 5. Projektorganisation [Optional]

- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge). Code in `src/`, Agenten-Kontext in `AGENTS.md`, Dokumentation in dieser README.
- **Issue-Management:** Jede Verbesserung aus der Evaluation und jede offene Doku-/Abgabeaufgabe ist ein [GitHub Issue](https://github.com/MartinFilipovic/rezeptbuch/issues) mit User Story, Akzeptanzkriterien und Labels (`evaluation`, `prio-hoch`, `prio-tief`, `documentation`). Commits referenzieren das Issue (z. B. `feat: … (closes #1)`).
- **Commit-Praxis:** Sprechende Commits nach Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`), ein Commit pro funktionierendem Schritt.

## 6. KI-Deklaration
Die folgende Deklaration ist verpflichtend und beschreibt den Einsatz von KI im Projekt.

<!-- ✏️ TODO Martin: Diesen Entwurf prüfen und an die tatsächliche Arbeitsweise anpassen und ergänzen (z. B. eigener KI-Einsatz bei Recherche oder Texten). -->

### 6.1 KI-Tools
- **Eingesetzte Tools**: Claude (Anthropic), Modell Claude Opus 5.5, als Agent in Claude Code (Cloud-Umgebung über claude.ai).
- **Zweck & Umfang**:
  - Implementierung der ersten lauffähigen Version (alle Dateien in `src/`, Konfiguration, Tests) durch den Agenten.
  - Beispielrezepte (Texte) in `src/lib/server/schema.ts` von der KI verfasst.
  - Entwurf dieser Dokumentation (Gliederung gemäss Vorlage, technische Kapitel 3.4.2, 4, 5, Entwürfe für Ziele und Testaufgaben in 3.5).
  - Usability-Test: Testmaterial als Entwurf; Auswertung, Issue Map und Interpretation (`docs/evaluation/auswertung.md`) aus meinen Protokollen ausformuliert, ohne Inhalte hinzuzufügen.
  - Verbesserungen nach dem Test (Kapitel 4.1.2–4.1.6) und Wechsel auf Vercel/Neon inkl. Fehlerbehebung programmiert (siehe «Probleme und Lösungen» in 3.4.2).
  - Kosten der Beispielrezepte: Preise im Migros-Online-Shop über die Browser-Erweiterung «Claude in Chrome» in meinem Browser abgelesen (nur lesen) und daraus die Kosten pro Rezept berechnet; die Annahmen stehen in der Preisliste. Die Idee, echte Preise zu verwenden, kam von mir.
  - Design-Feinschliff der Übersicht (Kapitel 4.1.8) und Einkaufsliste (Kapitel 4.1.9) nach meinem Wunsch umgesetzt.
  - Illustrationen der 20 Beispielrezepte als SVG gezeichnet und eingebaut (Kapitel 4.1.7); den Stil habe ich anhand von 3 Beispielen ausgewählt.
  - Kapitel 3.1: Recherche mit Quellen (UZH/BFS, BLV) gesucht; meine Stichworte und die Kurzbefragung ins README übertragen und daraus die Erkenntnisse formuliert; Feedback zu meinen HMW-Fragen (die endgültige Formulierung habe ich gewählt).
  - Kapitel 3.3: Entwurf der User Journey Map auf Basis meiner Persona Jonas und der Kurzbefragung (von mir geprüft).
  - Figma-Mockup: Screens, Layout und Verlinkungen habe ich von Hand gestaltet; nur die Ebenen (Layer) habe ich mit der KI-Funktion von Figma benennen lassen.
  - Nicht mit KI: ✏️ TODO Martin _[z. B. Skizzen, Figma-Mockup (Vorgabe: ohne KI-Funktionen), Durchführung und Auswertung der Usability-Tests, …]_
- **Eigene Leistung (Abgrenzung):** ✏️ TODO Martin: _[Themenwahl, Zielgruppe, Anforderungen, Recherche, Skizzen, Mockup, Evaluation, Review und Überarbeitung des Codes, …]_

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:** Der Agent erhielt das Ziel (Rezeptbuch-App für Studierende), die Kursunterlagen (Aufgabenstellung, Folien, README-Vorlage) und die Vorgaben (SvelteKit, Datenbank, Netlify). Er arbeitete selbständig in der Schleife Planen → Umsetzen → Prüfen (Typprüfung, Tests, Build, Screenshots) und committete jeden funktionierenden Schritt. Konten (GitHub, Netlify) und Deployment-Freigaben blieben beim Studierenden. Nach dem Usability-Test entschied der Studierende, welche Verbesserungen umgesetzt werden (inkl. eigener Idee «Kochmodus mit Timer»); der Agent setzte sie um und dokumentierte sie in Kapitel 3.4 und 4. ✏️ TODO Martin: _[wann und wie hast du eingegriffen?]_
- **Prompt-Vorgehen & Kontext:** Auftrag in natürlicher Sprache auf Deutsch, ergänzt mit den Kursunterlagen als Kontext. Rückfragen des Agenten (z. B. zu Hosting und Konten) wurden im Chat beantwortet.
- **Konfiguration & Werkzeuge:** [`AGENTS.md`](AGENTS.md) mit Projektbeschreibung, Befehlen, Struktur, Konventionen und Arbeitsregeln.
- **Prüfung & Überarbeitung:** Automatisierte Tests (27 Tests), Typprüfung (`npm run check`), manuelle Prüfung im Browser durch den Agenten (Screenshots Desktop/Handy; dabei wurde z. B. ein Fehler gefunden, bei dem der Portionenrechner beim ersten Laden «0 Portionen» zeigte). Verwendete Bibliotheken sind etablierte Open-Source-Pakete (Lizenzen siehe Anhang). ✏️ TODO Martin: _[eigenes Review und eigene Tests beschreiben]_

### 6.3 Reflexion
✏️ TODO Martin: _[Nutzen, Grenzen, Risiken/Qualitätssicherung, …]_

## 7. Anhang [Optional]

> **Hinweis zu Quellen und Urheberrecht:** Bei Verwendung fremder Inhalte (z. B. Code, Texte, Bilder, Icons, Vorlagen oder Modelle) sind die Quellen und die geltenden Lizenzen bzw. Nutzungsbedingungen anzugeben und einzuhalten.

- **Quellen:**
  - SvelteKit, Svelte (MIT) – https://svelte.dev
  - postgres.js (Unlicense) – https://github.com/porsager/postgres
  - PGlite (Apache-2.0 / PostgreSQL License) – https://pglite.dev
  - @netlify/database – https://www.npmjs.com/package/@netlify/database
  - Vitest (MIT) – https://vitest.dev
  - Icons: System-Emojis des Betriebssystems.
  - Illustrationen der Beispielrezepte (`static/illustrationen/`): eigens für dieses Projekt mit KI als SVG gezeichnet, keine fremden Vorlagen.
  - Beispielrezepte: Texte mit KI erstellt (siehe Kap. 6), allgemein bekannte Grundrezepte.
  - Preise für die Kostenberechnung: Migros-Online-Shop, https://www.migros.ch, abgerufen am 23.12.2026 ([Preisliste](docs/preise/migros-preise-2026-12-23.md)).
- **Testskript & Materialien:** [docs/evaluation/Usability-Test_Rezeptbuch_Vorlage.pdf](docs/evaluation/Usability-Test_Rezeptbuch_Vorlage.pdf)
- **Rohdaten/Auswertung:** [Protokolle](docs/evaluation/Usability-Test_Rezeptbuch_ausgefuellt.pdf), [Auswertung](docs/evaluation/auswertung.md)

---

### Lokal starten

```bash
npm install
npm run dev      # http://localhost:5173
npm run test     # Tests
```

Ohne `DATABASE_URL` nutzt die App lokal eine eingebettete Postgres-Datenbank (PGlite, Ordner `.pglite/`). Auf Netlify wird die Datenbank über `@netlify/database` automatisch bereitgestellt und mit `getDatabase()` angesprochen. Alternativ kann jede Postgres-Datenbank (z. B. Neon) über die Umgebungsvariable `DATABASE_URL` verbunden werden.
