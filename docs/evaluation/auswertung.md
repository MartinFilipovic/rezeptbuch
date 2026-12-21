# Auswertung Usability-Test vom 16.12.2026

- **Getestete Version:** https://rezeptbuch-martin.netlify.app, Commit `7ca42b2`
- **Testaufgaben und Protokollvorlage:** [Usability-Test_Rezeptbuch_Vorlage.pdf](Usability-Test_Rezeptbuch_Vorlage.pdf)
- **Ausgefüllte Protokolle (anonymisiert):** [Usability-Test_Rezeptbuch_ausgefuellt.pdf](Usability-Test_Rezeptbuch_ausgefuellt.pdf)
- **Stichprobe:** 2 Testpersonen (TP1, TP2)

> Erfasst wurde das Feedback am Ende jedes Tests (Feedback Grid). Zeiten wurden nicht gestoppt; für TP1 und TP2 liegt eine nachträgliche Schätzung des Testleiters vor (ca. 2 Min. pro Aufgabe, Aufgabe 4 ca. 3 Min.).

## Aufgabenerfolg

| Aufgabe | TP1 | TP2 |
|---|---|---|
| 1 Rezept mit Eiern finden | gelöst | gelöst |
| 2 Mengen für 6 Personen | gelöst | gelöst |
| 3 Rüeblikuchen erfassen | gelöst | gelöst |
| 4 Zeit um 10 Min. anpassen | gelöst | gelöst |
| 5 Favorit setzen | gelöst | gelöst |
| 6 Rezept löschen | gelöst¹ | gelöst |
| **Erfolgsquote** | 6/6 | 6/6 |

¹ direkt im Anschluss an den Test durchgeführt.

## Feedback Grid zusammengefasst

| Kategorie | TP1 | TP2 |
|---|---|---|
| Gut | Die Favoritenfunktion gefiel TP1 sehr. Positiv fiel auf, dass sich die Mengen an die Anzahl Portionen anpassen lassen und dass beim Rezept nicht nur die Zutaten, sondern auch die Zubereitung steht. Auch die Filter nach Kategorie (z. B. Frühstück) wurden gelobt. | TP2 fand die Webseite benutzerfreundlich und einfach zu bedienen. |
| Gestört / gefehlt | Es fehlen Bilder der Gerichte. | Ebenfalls fehlende Bilder; ausserdem sind ihm zu wenige Rezepte vorhanden. |
| Unklar | – | Beim Klick auf «Bearbeiten» war unklar, ob die Änderung nur für ihn selbst oder für alle Nutzenden gilt. |
| Ideen | Nährwerte pro Gericht anzeigen, z. B. Kalorien. | Eine Suche bzw. Empfehlung nach Nährwertziel, z. B. wenn man sich vornimmt, «heute 80 g Protein» zu essen. |

## Issue Map

Feedback pro Arbeitsschritt (= Testaufgabe). ➕ positiv, ⚠️ Usability-Problem (Fx), 💡 Idee/Anforderung. *(Nachfrage)* = Antwort auf eine Rückfrage des Testleiters nach dem Test.

| Arbeitsschritt | TP1 | TP2 |
|---|---|---|
| 1 Rezept finden (Suche/Filter) | ➕ Filter nach Kategorie | ⚠️ F3 wenig Rezepte zur Auswahl |
| 2 Portionen anpassen | ➕ Portionen anpassbar | ohne Probleme gelöst |
| 3 Rezept erfassen | ohne Probleme gelöst | ohne Probleme gelöst |
| 4 Rezept bearbeiten | gelöst *(Nachfrage: «Rezept anklicken, danach ändern»)* | ⚠️ F1 unklar, ob Änderung für alle gilt |
| 5 Favorit setzen | ➕ Favoritenfunktion | ⚠️ F5 Favoriten-Liste erst nach einem Moment gefunden *(Nachfrage)* |
| 6 Rezept löschen | ➕ «sehr benutzerfreundlich», «einfach zu bedienen» | ⚠️ F6 «bisschen» Angst, aus Versehen zu löschen *(Nachfrage)* |
| Gesamt | ➕ Zubereitung sichtbar · ⚠️ F2 Bilder fehlen · 💡 F4 Nährwerte (Kalorien) | ➕ benutzerfreundlich, einfache Bedienung · ⚠️ F2 Bilder fehlen · 💡 F4 Empfehlung nach Nährwertziel |

## Bewertung der Issues

Schweregrad nach Nielsen: 0 = kein Problem, 1 = kosmetisch, 2 = klein, 3 = gross, 4 = Katastrophe.

| # | Issue | Quelle | Schweregrad | Bewertung | GitHub-Issue |
|---|---|---|---|---|---|
| F1 | Unklar, ob Bearbeiten nur die eigene oder die gemeinsame Sammlung ändert | TP2 | 2 | Ändern mit hoher Priorität | [#1](https://github.com/MartinFilipovic/rezeptbuch/issues/1) |
| F2 | Bilder der Gerichte fehlen | TP1, TP2 | 2 | Ändern mit hoher Priorität | [#2](https://github.com/MartinFilipovic/rezeptbuch/issues/2) |
| F3 | Zu wenige Rezepte | TP2 | 1 | Ändern mit tiefer Priorität | [#6](https://github.com/MartinFilipovic/rezeptbuch/issues/6) |
| F4 | Nährwerte gewünscht (Kalorien, Protein) | TP1, TP2 | – (Anforderung) | Ändern mit tiefer Priorität | [#3](https://github.com/MartinFilipovic/rezeptbuch/issues/3) |
| F5 | Favoriten-Liste nicht sofort gefunden | TP2 | 1 | Ändern mit tiefer Priorität | [#4](https://github.com/MartinFilipovic/rezeptbuch/issues/4) |
| F6 | Unsicherheit beim Löschen | TP2 | 1 | Ändern mit tiefer Priorität | [#5](https://github.com/MartinFilipovic/rezeptbuch/issues/5) |
| P1 | Favoriten, Portionenrechner, Kategorie-Filter, einfache Bedienung positiv | TP1, TP2 | 0 | Nichts ändern | – |

<!-- ✏️ TODO Martin: Schweregrade und Prioritäten prüfen und bei Bedarf anpassen (Entwurf). -->

## Interpretation

Die Rückmeldungen der beiden Testpersonen lassen sich den Usability-Heuristiken nach Nielsen zuordnen. Das hilft zu verstehen, *warum* ein Problem auftritt, und nicht nur *dass* es auftritt.

| # | Beobachtung | Betroffene Heuristik | Deutung |
|---|---|---|---|
| F1 | Unklar, ob Bearbeiten für alle gilt | Übereinstimmung mit der realen Welt | Alle sehen dieselben Rezepte, aber das steht nirgends. Darum war unklar, ob eine Änderung auch für andere gilt. Deshalb dauerte Aufgabe 4 wohl auch am längsten. |
| F2 | Bilder fehlen | Ästhetisches und minimalistisches Design | Rezepte werden visuell ausgewählt. Ohne Bilder unterscheiden sich die Karten nur durch Text und Emoji. |
| F3 | Wenig Rezepte | – (Inhalt) | Mit 8 Beispielrezepten liefern Suche und Filter wenige Treffer; die App wirkt dadurch leerer, als sie ist. |
| F4 | Nährwerte gewünscht | – (neue Anforderung) | Zeigt, dass die Zielgruppe neben Preis und Zeit auch auf Ernährung achtet. |
| F5 | Favoriten-Liste erst nach einem Moment gefunden | Sichtbarkeit des Systemstatus | Nach dem Klick auf «Favorit» fehlt ein Hinweis, wo das Rezept nun zu finden ist. |
| F6 | «Bisschen» Angst vor versehentlichem Löschen | Benutzerkontrolle und Freiheit | Gelöschte Rezepte sind für immer weg. Man kann es nicht rückgängig machen, darum ist man unsicher. |

**Was sich bewährt hat:** Die Kernfunktionen für die Zielgruppe (Kategorie-Filter, Portionenrechner, Favoriten) wurden von beiden Testpersonen ohne Hilfe genutzt und ausdrücklich gelobt. Diese Funktionen bleiben unverändert.

## Grenzen des Tests

- **Kleine Stichprobe:** Mit 2 Testpersonen lassen sich die gröbsten Probleme finden, aber keine verlässlichen Aussagen über Häufigkeiten machen.
- **Keine gemessenen Zeiten:** Die Zeitangaben sind eine nachträgliche Schätzung des Testleiters.
- **Testleiter = Entwickler:** Die Testpersonen könnten sich mit Kritik zurückgehalten haben.
- **Teilweise Nachfragen nach dem Test:** F5 und F6 stammen aus Rückfragen nach dem Test und nicht aus direkter Beobachtung.

Für eine zweite Testrunde nach den Verbesserungen sind darum vorgesehen: gestoppte Zeiten pro Aufgabe, lautes Denken während des Tests und zusätzliche Testpersonen.

## Handlungsempfehlungen (hohe Priorität)

- **F1:** Beim Erfassen und Bearbeiten einen gut sichtbaren Hinweis anzeigen, dass Rezepte für alle sichtbar sind. Langfristig: persönliche Sammlungen mit Benutzerkonto.
- **F2:** Bild-Upload beim Erfassen/Bearbeiten; Bild auf Karte und Detailseite anzeigen.

## Was wir aus dem Test gelernt haben

- **Die App ist ein gemeinsames Kochbuch, wirkt aber wie ein persönliches.** Es gibt keine Benutzerkonten: Alle sehen dieselben Rezepte, und wer etwas bearbeitet oder löscht, ändert es für alle. Gelöschte Rezepte sind für alle weg. Das war vorher nicht als Problem erkannt worden und zeigte sich erst im Test (F1, F6).
- **Kurzfristige Lösung für den Prototyp:** Ein Hinweis «Rezepte sind für alle sichtbar» beim Erfassen und Bearbeiten (#1) und eine Möglichkeit, das Löschen rückgängig zu machen (#5).
- **Langfristige Lösung (Ausblick):** Benutzerkonten, damit jede Person ihre eigene Sammlung hat und fremde Rezepte nicht ändern oder löschen kann. Für diesen Prototyp ist das zu aufwendig und wird bewusst nicht umgesetzt.
- **Die Kernfunktionen stimmen:** Filter, Portionenrechner und Favoriten wurden ohne Hilfe genutzt und gelobt. Das Konzept muss nicht grundsätzlich geändert werden.

## Fazit zum Konzept

Alle durchgeführten Aufgaben wurden gelöst, die zentralen Workflows (finden, anpassen, erfassen, bearbeiten, favorisieren, löschen) funktionieren. Das Konzept muss nicht grundsätzlich angepasst werden; die Issues betreffen Rückmeldungen und fehlende Zusatzinhalte (Bilder, Nährwerte).
