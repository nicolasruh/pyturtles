# Projektkontext: RUN/SMA-Zusammenführung

Repository: <https://github.com/nicolasruh/pyturtles>

Veröffentlichung: <https://nicolasruh.github.io/pyturtles/> – GitHub Pages,
Branch `main`, Repository-Stamm, statische Auslieferung mit `.nojekyll`.
Die relativen Pfade müssen auch unter dem Präfix `/pyturtles/` funktionieren.

## Ziel und Umfang der Überarbeitung

Diese Überarbeitung ist ein vorführbarer Vorschlag zur Zusammenführung des
freien RUN-Angebots mit dem geführten SMA-Kurs, nicht bereits deren produktive
Migration. Einstieg: **Python programmieren lernen mit PyTurtles**.

Die Änderungen liegen ausschliesslich in `turtle-kurs-RUN/`. Der Editor in
[turtle/](turtle/) ist eine angepasste Kopie aus `../turtle-main/`; die
Originalordner `../turtle-main/` und `../turtle-aufgaben-main/` bleiben unverändert.
Die Kopien erhalten spätere Änderungen der Originale nicht automatisch.

Die Website ist statisches HTML/CSS/JavaScript mit JSON-Inhalten. Python läuft
mit Skulpt im Browser. Kein Backend, keine Anmeldung, kein Cloud-Speicher.

## Lernkonzept und Adressen

Eine gemeinsame Übersichtsseite bietet drei direkt verlinkbare Ansichten,
jeweils mit einem kurzen erklärenden Untertitel:

| Ansicht | URL | Zweck |
| --- | --- | --- |
| Demos | `?bereich=demos` | Einfacher Einstieg durch Ausprobieren und Verändern |
| Aufgaben | `?bereich=aufgaben` | Freiere Vertiefung und Übung |
| Kurs | `?bereich=kurs` | Geführtes Lernen in aufeinander abgestimmten Serien |
| Freier Editor | `turtle/` | Unabhängig von Demo, Aufgabe oder Kurs programmieren |

Die drei Ansichten bilden einen zusammenhängenden Umschalter; der separate
Editor-Knopf steht rechts. Direktlinks zu Kursaufgaben
funktionieren weiterhin ohne Demo-/Aufgabenübersicht:
`turtle/?kurs=inhalte/sma&aufgabe=<id>`. Der bisherige Kursname
`turtle-aufgaben/beispiel` verweist im Prototyp auf dieselbe lokale Kopie und
denselben Fortschritt. Andere gültige Kursadressen bleiben unterstützt.

Im lokalen Kurs führt «Übersicht» zur Kursansicht der Hauptseite. Daneben öffnen
«Konzepte» und «Befehle» die passenden Doku-Bereiche. Unter «⋯» stehen
«Kursübersicht» (der Overlaydialog) und «Ohne Kurs programmieren».
Kurs-, Reihen- und Abschnittstitel der Übersicht öffnen jeweils die erste
zugehörige Aufgabe; der Overlaydialog verwendet dieselben Ziele.

## Inhalte und Darstellung

- 12 Demos und 79 freie Aufgaben in [RessourcenOinf/](RessourcenOinf/).
  Die ursprüngliche Entwurfsdemo ist nicht mehr im Angebot; «Zahlenraten»
  steht vor «Farblisten». Den Abschluss bildet die neue Demo «Objekte»:
  drei Turtles zeichnen selbständig, reagieren auf Pfeiltasten bzw. folgen
  der Maus. Ihr Code liegt neben der Markdown-Quelle in `main.py`.
  Der Generator lässt unveröffentlichte Demos aus und übernimmt lokalen
  Python-Code ohne erneuten Download.
  [inhalte/kursdaten.json](inhalte/kursdaten.json) enthält die aufbereiteten
  Inhalte, [inhalte/prototyp/kurs.json](inhalte/prototyp/kurs.json) die
  Editor-/Prüfungsdaten für diese Inhalte.
- Der SMA-Beispielkurs liegt als unveränderte Momentaufnahme in
  [inhalte/sma/kurs.json](inhalte/sma/kurs.json): sieben Reihen, 63 Aufgaben.
- Aufgabenkarten orientieren sich an py.oinf.ch: helle, leichte Darstellung,
  grosse Thumbnails, Titel und Erledigt-Anzeige oben, Sterne rechts oben,
  kleine Tags unten. Kein zusätzlicher «offen»-Status.
- Tags und Sterne verlinken die Aufgabenübersicht mit passendem Filter;
  Sortier-/Filtercontrols bleiben kompakt. «Filter entfernen» löscht
  Schwierigkeit und Konzept (auch aus der URL), nicht die Sortierwahl.
- Demos zeigen rechts neben «Erweiterungen» den Stand `x / y umgesetzt`.
  Unter «Mehr»: ähnliche Aufgaben, passende Kursübungen, benutzte Konzepte
  als Doku-Links und freie Aufgabenauswahl. Die Zuordnung steht in
  [demo-empfehlungen.js](demo-empfehlungen.js).
- Aufgaben zeigen eine minimale Aufgabenstellung, ein kleineres Bild daneben
  und «Habe ich umgesetzt». Erweiterungen sind Anregungen, keine eigene
  Fortschrittsanforderung.
- Aufgaben- und Erweiterungsbilder sind gleich kompakte Vorschauen.
  Ein Klick öffnet ein fensterzentriertes Bild; ×, Esc oder Hintergrundklick
  schliessen es wieder.
- Für Quadrat, Stern, Treppe, DashDot und Olympische Ringe ist eine
  Zielbildprüfung möglich; passende Läufe setzen die Umsetzungsmarkierung.
  Grösse und Position müssen ungefähr der Vorlage entsprechen. Andere
  Lösungen können weiterhin manuell markiert werden.
- Musterlösungen haben Python-Highlighting wie im Editor und benötigen vor
  jedem Öffnen eine Bestätigung. Ihr Code ist öffentlich; dies ist eine
  didaktische Hürde, kein Zugriffsschutz.

## Speicherung: bewusst lokal und vergleichbar

- Freier Editor, Demos und Aufgaben verwenden vergleichbare Controls:
  «Meine Programme», «Speichern unter …» und «Doku». In Demos und Aufgaben
  steht «Meine Programme» rechts neben dem Namensfeld. Ein Klick auf den
  schreibgeschützten Namen (oder Enter dort) öffnet denselben Speicherdialog
  wie «Speichern unter …»; es entsteht eine unabhängige benannte Kopie,
  der ursprüngliche Arbeitsstand wird nicht umbenannt.
- Demos erhalten automatisch eine Arbeitskopie namens `my <Titel>`.
  «Reset» stellt nach Bestätigung deren Startcode wieder her.
- Aufgaben speichern automatisch ihren Arbeitsstand. «Neu» öffnet nach
  erfolgreichem Speichern ein neues Programm im freien Editor.
- Benannte Kopien sind unabhängig und wechseln nicht den aktuellen Kontext.
  Die gemeinsame Programmliste filtert nach Demos, Aufgaben, Kursaufgaben,
  Beispielen und eigenen Programmen.
- Im geführten Kurs bleiben Speichercontrols verborgen; Aufgabenprogramme
  und gesamthafter Kursfortschritt werden weiter automatisch gespeichert.
- Teilen und `.py`-Export betreffen Code, nicht Fortschritt. Teilen öffnet
  nach Bestätigung den freien Editor. JSON-Sicherungen enthalten
  Codekopien mit Herkunft, keinen Kurs-/Aufgabenfortschritt.
- Beschädigte Speicherstände und konkurrierende Änderungen desselben
  Programms dürfen nicht still überschrieben werden. Bei Speicherfehlern
  bleibt der Code erhalten; ein Download ist nach ausdrücklicher Bestätigung
  weiterhin möglich.

Wichtige `localStorage`-Schlüssel:

| Schlüssel | Inhalt |
| --- | --- |
| `turtle.programme.v1` | Eigene Programme und benannte Kopien |
| `turtle.run.programme.v1` | Alte RUN-Liste; wird ohne Löschen übernommen |
| `turtle.run.kurs.inhalte/prototyp.v1` | Demo-/Aufgabenarbeitsstände |
| `turtle.kurs.turtle-aufgaben/beispiel.v1` | Gemeinsamer Fortschritt der SMA-Kursadressen |
| `turtle.run.design.v1` | Gemeinsame Designwahl |

Demo-Erweiterungen und Aufgaben-Selbstdeklarationen haben getrennte Schlüssel
in [run-fortschritt.js](turtle/assets/run-fortschritt.js). Speicherung ist an
Browser und Website-Ursprung gebunden, nicht automatisch auf andere Domains
oder Geräte übertragbar.

## Gemeinsamer Editor, Doku und Dialoge

[einheit.js](einheit.js) zeigt die kompakten Zusatzinformationen über einem
eingebetteten Editor. [run.css](turtle/assets/run.css) blendet dort den
ursprünglichen Kurskopf/Lernpfad aus; Startcode und Prüfung verwenden weiterhin
das gemeinsame Kursmodell.

[overlays.js](turtle/assets/overlays.js) übernimmt im eingebetteten Editor
Doku und native HTML-Dialoge in ein Shadow DOM der Elternseite. Dadurch sind
sie fensterbezogen, während Editorstyles von der Übersichtsseite getrennt
bleiben. Der Elementlookup berücksichtigt beide DOM-Bereiche.

- Doku: rechts, fensterhoch, maximal 380 px breit, ohne Veränderung der
  Editor-/Turtle-Geometrie. Sie bleibt beim Weiterarbeiten offen; ×, Esc oder
  der Doku-Knopf schliessen sie. Bei Platzmangel überdeckt sie Inhalt.
  Eine dauerhaft reservierte rechte Spalte ist bewusst nicht umgesetzt.
  Im Programm-Vollbild bleibt der Doku-Knopf im Programmkopf erreichbar;
  die Doku überlagert rechts das Turtle-Feld. Bei echtem iframe-Vollbild
  wandert der Shadow-Host vorübergehend ins Editor-Dokument und danach zurück.
- Doku/Dialoge übernehmen Farbtokens und Schrift direkt vom Editor, auch bei
  Design- und Betriebssystem-Farbschemawechseln. Die Übersicht bleibt bewusst
  hell. Ein Designknopf steht rechts oben.
- Eingaben, Bestätigungen und Hinweise verwenden gemeinsame HTML-Dialoge,
  auch Kopie, Reset, Löschen und Musterlösung. ×, Esc und Hintergrundklick
  brechen ab; Enter/OK bestätigt eine gültige Eingabe.
- Fokus wird zum Auslöser zurückgegeben, auch über die Dokumentgrenze.
  Esc während der Arbeit im Code soll den Editorfokus nicht wegnehmen.
  Dialoge haben bei Esc Vorrang vor der Doku.
- ARIA-ID-Verweise dürfen die iframe-/Shadow-DOM-Grenze nicht überschreiten.
  Eingebettete Doku-Controls verwenden deshalb eine lokal auflösbare
  Beschreibung statt eines ungültigen `aria-controls`.

[kursspeicher.js](turtle/assets/kursspeicher.js) ist für die Zusammenführung
paralleler Kursänderungen zuständig. [run-einbettung.js](turtle/assets/run-einbettung.js)
meldet die iframe-Höhe; Erfolgsmeldungen an die Elternseite werden auf
Ursprung, Absender, Nachrichtenart und Aufgaben-ID geprüft.

Die Skulpt-Laufzeit ergänzt `onmousemove(fun)` bzw. `Screen().onmousemove(fun)`
für Mausbewegungen ohne Klick; `None` meldet den Handler ab. Dies ist eine
explizit dokumentierte PyTurtles-Erweiterung, keine Standard-Python-Turtle-API.
Sie verwendet den vorhandenen Eventmanager inklusive Zoomkoordinaten,
Pausen und Fehlermeldungen; Turtle-Dragging wird nicht verändert.

## Starten, Prüfen und spätere Zusammenführung

Im Projektordner:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
npm test
```

Website unter `http://localhost:8000/` öffnen, nicht als `file://`.
Die Tests starten einen eigenen Server und verwenden Chromium und Firefox.
Installation und Inhaltsgenerator sind in [README.md](README.md) beschrieben.
Die Suite prüft Kernfunktionen, Abbruch ohne Datenverlust, Fokus,
Design-/Farbschemawechsel, Knopfkontrast und geometrische Invarianten der
Doku in allen vier Editoransichten bei mehreren Fensterbreiten.

Bei Änderungen Cache-Busting-URLs und den eigenen `turtle-run-v…`-Cache in
[sw.js](turtle/sw.js) konsistent aktualisieren. Vor einer echten
Zusammenführung die Editoranpassungen mit dem aktuellen Original abgleichen,
Kursadressen und Hostingpfade prüfen und eine bewusste Strategie für die
origin-gebundenen Speicherstände festlegen.
Weitere technische Details: [EDITOR-AENDERUNGEN.md](EDITOR-AENDERUNGEN.md).
