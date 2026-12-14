# Python programmieren lernen mit PyTurtles

**Website:** <https://nicolasruh.github.io/pyturtles/>

**Repository:** <https://github.com/nicolasruh/pyturtles>

Vorschlag für eine gemeinsame Oberfläche mit den Ansichten Demos, Aufgaben und
Kurs sowie einem freien Editor. 11 ursprüngliche Demos und 79 Aufgaben stammen
aus `RessourcenOinf/`; die neue zwölfte Demo «Objekte» ergänzt drei gleichzeitig
aktive Turtles (Muster, Pfeiltasten, Mausfolger). Die Entwurfsdemo entfällt,
«Zahlenraten» steht vor «Farblisten». Der geführte Beispielkurs ist eine lokale Kopie von
`turtle-aufgaben-main/beispiel/kurs.json` in `inhalte/sma/kurs.json`. Der
Editor in `turtle/` ist eine angepasste Kopie; die Originalordner bleiben
unverändert.

Konzept, Entscheidungen und Architektur der Überarbeitung:
[context.md](context.md).

## Lokal starten

Im Ordner `turtle-kurs-RUN`:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Dann <http://localhost:8000/> öffnen. Die Ansichten sind direkt verlinkbar:
`?bereich=demos`, `?bereich=aufgaben`, `?bereich=kurs`. Der freie Editor liegt
unter `turtle/`. Die Dateien nicht direkt als `file://` öffnen: Die Kurswebsite
lädt Daten und den Editor über HTTP.

Der geführte Kurs kann auch direkt über
`turtle/?kurs=turtle-aufgaben/beispiel` und mit `&aufgabe=<id>` geöffnet werden,
ohne die anderen Ansichten. Im Prototyp verweist dieser Kursname auf die lokale
Kopie; `?kurs=inhalte/sma` verwendet denselben Fortschritt. Andere gültige
Kursadressen funktionieren weiterhin. Die Kurskopie wird nicht automatisch
aktualisiert.

Demo- und Aufgabenprogramme werden beim Öffnen als Arbeitsstände automatisch
im Browser gespeichert; Demos heissen beispielsweise «my Stern». «Reset»
setzt nur diesen Arbeitsstand nach Bestätigung zurück. In Aufgaben öffnet
«Neu» ein neues Programm im freien Editor; der Aufgabenstand bleibt erhalten.
Unter «Mehr» verweisen Demos auf ähnliche Aufgaben und passende Kursübungen.
«Meine Programme» steht im Demo-/Aufgabeneditor rechts neben dem Namen.
«Speichern unter …» und ein Klick auf das Namensfeld öffnen denselben Dialog
für eine unabhängige benannte Kopie; Enter im Namensfeld funktioniert ebenfalls.
Die Doku ist rechts über die gesamte Fensterhöhe fixiert. Bei Platzmangel
überdeckt sie Inhalt; das Öffnen verändert in keiner Ansicht
Position oder Grösse des Editors und Turtle-Felds. Dialoge sind im gesamten Fenster
zentriert und schliessen mit ×, Esc oder Klick auf den Hintergrund.
Die Doku bleibt beim Programmieren offen und schliesst nur mit ×, Esc oder ihrem
Knopf. Eingaben und Bestätigungen (auch Kopie, Reset, Löschen und Musterlösung)
verwenden gemeinsame Dialoge; Abbrechen verändert weder Code noch Programme.
Farben und Schrift der eingebetteten Doku folgen dem Editor auch beim Wechsel
des Betriebssystem-Farbschemas. Der Fokus kehrt zum Auslöser zurück.
«Benutzte Konzepte» öffnet die passende Doku; Tags und Sterne öffnen gefilterte
Aufgabenübersichten.
Die Ansichten bilden einen gemeinsamen Umschalter, der Editor ist ein separater
Knopf rechts. «Filter entfernen» setzt die Aufgabenfilter zurück, nicht die
Sortierung. In Aufgaben öffnen Ziel- und Erweiterungsbilder per Klick eine
zentrierte Vergrösserung (×, Esc oder Hintergrundklick zum Schliessen).
Auch im Programm-Vollbild ist «Doku» erreichbar und überlagert rechts das
Turtle-Feld.
Im Kurs führt «Übersicht» zur Kursansicht der Hauptseite; «Konzepte» und
«Befehle» öffnen die Doku. Unter «⋯» liegen «Kursübersicht» (Overlay) und
«Ohne Kurs programmieren». Kurs-, Reihen- und Abschnittstitel sind wie die
Aufgaben anklickbar und öffnen die erste zugehörige Aufgabe.
«Speichern unter …»
legt eine unabhängige Kopie an, ohne den aktuellen Arbeitsstand zu wechseln.
«Meine Programme» zeigt und filtert Arbeitsstände und Kopien nach Herkunft.
Beim Öffnen eines Aufgaben- oder Kursarbeitsstands im freien Editor entsteht eine
unabhängige Kopie. Im geführten Kurs bleiben die Speicher-Controls ausgeblendet;
Aufgabenprogramme und Kursfortschritt werden weiterhin automatisch gespeichert.
Teilen-Links enthalten Programmname und Code und öffnen den freien Editor nach
Bestätigung; ein Download als `.py` enthält den Code. Die JSON-Programmsicherung
enthält Codekopien, aber keinen Aufgaben- oder Kursfortschritt.
Änderungen desselben Programms in mehreren Tabs können einen Speicherkonflikt
auslösen. In diesem Fall den nicht gespeicherten Code als `.py` herunterladen,
bevor der Tab geschlossen wird.

Alle Daten liegen in `localStorage` dieses Browsers und dieser Website. Beim
Wechsel der Domain oder des Browsers sind sie nicht automatisch verfügbar;
wichtige Programme zusätzlich als `.py` oder JSON herunterladen. Bisherige
RUN-Programmlisten werden in die gemeinsame Liste übernommen, ohne das Original
zu löschen. Umsetzungsmarkierungen und die Designwahl bleiben lokal gespeichert.
Aufgaben können selbst als umgesetzt markiert werden; ihre Erweiterungen sind
nur Anregungen. Für Quadrat, Stern, Treppe, DashDot und Olympische Ringe sind
Zielbild-Vorlage und automatische Prüfung aktiviert. Die Prüfung erwartet
ungefähr die Grösse und Position der Vorlage; auch andere Lösungen können
manuell als umgesetzt markiert werden. Musterlösungen sind nach einer
Bestätigung sichtbar und öffentlich einsehbar.

Nach Änderungen an den Quellen kann die Kursdaten-Datei mit
`python3 werkzeuge/erzeuge_kurs.py` neu erzeugt werden. Der Generator benötigt
die Pakete aus `werkzeuge/requirements.txt`; Trinket-Programme werden nur mit
`--aktualisiere-demos` erneut aus dem Netz geladen.
Unveröffentlichte Demos werden ausgelassen. Lokaler Demo-Code in `main.py`
neben der Markdown-Quelle hat Vorrang vor den heruntergeladenen Programmen.
Die Demo «Objekte» nutzt `onmousemove(fun)`: eine in der Doku gekennzeichnete
PyTurtles-Erweiterung für Mausbewegungen ohne Klick, nicht Standard-Python.
Die Fortschrittsspeicherung lässt sich mit `node --test werkzeuge/test_run.js`
prüfen.

## Tests

```sh
npm install
npx playwright install chromium firefox
npm test
```

Die Suite startet ihren eigenen lokalen Server und prüft in Chromium und
Firefox alle Demos, Python-Ausführung, Autosave, Reset, benannte Kopien,
Teilen, Aufgabenwechsel, automatische Prüfung, Filter und Fenster-Overlays.
Die Doku-Prüfung vergleicht Positionen und Grössen vor, während und nach dem
Öffnen in allen vier Editoransichten bei 375, 768 und 1280 Pixeln Fensterbreite
und prüft, dass der Designknopf erreichbar bleibt.
Weitere Regressionen prüfen Dialogabbruch, Namensvalidierung, Fokus, offene
Doku beim Weiterarbeiten, Design-/Farbschemawechsel und lesbare aktive Knöpfe.
Nur Browsertests: `npm run test:browser`.

Die Editoranpassungen und Hinweise für eine spätere Zusammenführung stehen in
[EDITOR-AENDERUNGEN.md](EDITOR-AENDERUNGEN.md).

## Veröffentlichung

GitHub Pages veröffentlicht den Branch `main` aus dem Repository-Stamm unter
`/pyturtles/`. `.nojekyll` sorgt für die unveränderte Auslieferung der statischen
Dateien. Ein Push nach `main` aktualisiert die Website; ein Build ist nicht nötig.
Lokale Abhängigkeiten, Testergebnisse und Betriebssystemdateien bleiben ausgeschlossen.

Die ursprünglichen Inhalte und Bibliotheken behalten ihre bestehenden
Quellenangaben und Lizenzen; die Bibliothekslizenzen liegen in `turtle/vendor/`.
