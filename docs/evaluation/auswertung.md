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
| Gut | Favoritenfunktion «top»; Portionen anpassbar; Zubereitung sichtbar, nicht nur Zutaten; Filter nach Kategorie (z. B. Frühstück) | Webseite «top»; benutzerfreundlich; einfache Bedienung |
| Gestört / gefehlt | Bilder von Gerichten fehlen | Bilder fehlen; wenig Rezepte |
| Unklar | – | Beim «Bearbeiten» unklar, ob die Änderung nur für ihn oder für alle gilt |
| Ideen | Nährwerte pro Gericht (Kalorien usw.) | Empfehlungen nach Nährwertziel, z. B. «heute 80 g Protein» |

## Issue Map

Feedback pro Arbeitsschritt (= Testaufgabe). ➕ positiv, ⚠️ Usability-Problem (Fx), 💡 Idee/Anforderung.

| Arbeitsschritt | TP1 | TP2 |
|---|---|---|
| 1 Rezept finden (Suche/Filter) | ➕ Filter nach Kategorie | ⚠️ F3 wenig Rezepte zur Auswahl |
| 2 Portionen anpassen | ➕ Portionen anpassbar | – |
| 3 Rezept erfassen | ⚠️ F2 Bilder fehlen | ⚠️ F2 Bilder fehlen |
| 4 Rezept bearbeiten | – («Rezept anklicken, danach ändern») | ⚠️ F1 unklar, ob Änderung für alle gilt |
| 5 Favorit setzen | ➕ Favoritenfunktion «top» | ⚠️ F5 Favoriten-Liste erst nach einem Moment gefunden |
| 6 Rezept löschen | ➕ «sehr benutzerfreundlich», «einfach zu bedienen» | ⚠️ F6 «bisschen» Angst, aus Versehen zu löschen |
| Gesamt | ➕ Zubereitung sichtbar · 💡 F4 Nährwerte (Kalorien) | ➕ benutzerfreundlich, einfache Bedienung · 💡 F4 Empfehlung nach Nährwertziel |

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

## Handlungsempfehlungen (hohe Priorität)

- **F1:** Beim Erfassen und Bearbeiten einen gut sichtbaren Hinweis anzeigen, dass Rezepte für alle sichtbar sind. Langfristig: persönliche Sammlungen mit Benutzerkonto.
- **F2:** Bild-Upload beim Erfassen/Bearbeiten; Bild auf Karte und Detailseite anzeigen.

## Fazit zum Konzept

Alle durchgeführten Aufgaben wurden gelöst, die zentralen Workflows (finden, anpassen, erfassen, bearbeiten, favorisieren, löschen) funktionieren. Das Konzept muss nicht grundsätzlich angepasst werden; die Issues betreffen Rückmeldungen und fehlende Zusatzinhalte (Bilder, Nährwerte).
