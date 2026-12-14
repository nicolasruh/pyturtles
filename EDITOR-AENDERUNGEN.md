# Editoranpassungen für die Zusammenführung

Der Editor in `turtle/` ist eine Kopie von `turtle-main`. Die Originalordner
`turtle-main` und `turtle-aufgaben-main` wurden nicht geändert. Für eine spätere
Zusammenführung müssen die Anpassungen mit der dann aktuellen Editorversion
abgeglichen werden; die Kopie erhält Änderungen nicht automatisch.

## Oberfläche und Kursdaten

- Die Startseite bietet `?bereich=demos`, `?bereich=aufgaben` und
  `?bereich=kurs` sowie einen Link zum freien Editor. Die bisherigen
  RUN-Detailadressen und die Anker `#demos` und `#aufgaben` bleiben verwendbar.
- Der geführte Kurs liegt als Momentaufnahme aus
  `turtle-aufgaben-main/beispiel/kurs.json` in `inhalte/sma/kurs.json`.
  `?kurs=inhalte/sma` und der bisherige Name `?kurs=turtle-aufgaben/beispiel`
  laden im Prototyp diese Kopie und teilen die bisherige Kurskennung
  `turtle-aufgaben/beispiel`. Andere Kursadressen bleiben unverändert.
- `assets/kursuebersicht.js` erzeugt sowohl die Kursansicht der Startseite als
  auch den bisherigen Übersichtsdialog des Editors.
  Reihen-/Abschnittstitel verwenden dieselbe Aufgabenadressierung bzw.
  Auswahlfunktion wie Aufgaben und öffnen den Anfang ihres Bereichs.
  Die Kursnavigation trennt den Link zur Hauptübersicht, Doku-Bereiche
  und den unter «⋯» angebotenen Kursübersichtsdialog.
- `assets/run.css` blendet bei `?ansicht=run` den Kurskopf, Lernpfad und die
  Aufgabenkarte aus, zeigt aber die Programmspeicher-Controls. Das bestehende
  Kursmodell bleibt für Startcode, Zielbild und Prüfung verantwortlich.
- `assets/run-einbettung.js` meldet die benötigte iframe-Höhe. Nach erfolgreicher
  Prüfung meldet `assets/kursmodus.js` die Aufgaben-ID an die RUN-Seite; diese
  prüft Ursprung, Sender, Nachrichtenart und Aufgaben-ID.
- `assets/overlays.js` übernimmt Doku und Dialoge im eingebetteten Editor in
  ein Shadow DOM der umgebenden Seite. Dadurch beziehen sich Position und
  Höhe auf das ganze Fenster, ohne Editorstile auf die Kursseite anzuwenden.
  Farbvariablen und Schrift werden vom Editor übernommen; Attribut- und
  Betriebssystem-Farbschemawechsel aktualisieren die Übernahme. Beim Entladen
  des iframe werden Host und Listener entfernt.
  Bei nativem iframe-Vollbild wird der Shadow-Host ins Editor-Dokument
  übernommen und beim Verlassen zurückverschoben. Der Doku-Knopf bleibt im
  Programmkopf sichtbar, auch wenn schmale Vollbildansichten die Speicherleiste
  ausblenden.
- Derselbe Overlayhelper bietet asynchrone Eingabe-, Bestätigungs- und
  Hinweisdialoge. Aufrufstellen müssen die Bestätigung abwarten; bei Abbruch
  darf keine Änderung stattfinden. Fokus und ARIA-Verweise berücksichtigen
  die Dokumentgrenzen. In der Einbettung beschreibt ein lokaler Hinweis den
  Doku-Bezug, statt auf eine unerreichbare ID zu verweisen.
- `demo-empfehlungen.js` ordnet jeder Demo ähnliche freie Aufgaben und
  Kursübungen zu. Die Kursübungstitel werden aus der lokalen Kurskopie geladen.
- `laufzeit/skulpt.html` ergänzt `onmousemove(fun)` auch an `Screen()`:
  Mausbewegung ohne Klick mit dem bestehenden Eventmanager, Zoomkoordinaten,
  Pause und Fehlerbehandlung. Dies ist eine dokumentierte PyTurtles-Erweiterung;
  Drag-Handler einzelner Turtles bleiben unverändert.

## Programme und Fortschritt

- `assets/app.js` verwendet in allen Ansichten `turtle.programme.v1` für eigene
  Programme und benannte Kopien. Vorhandene `turtle.run.programme.v1`-Einträge
  werden einmalig übernommen, ohne den alten Schlüssel zu löschen. Beispiele
  und Kopien erhalten Herkunftsangaben.
- «Meine Programme» liest zusätzlich die vorhandenen RUN- und Kursarbeitsstände
  und filtert nach Herkunft. Das Öffnen eines Arbeitsstands im freien Editor
  erstellt eine unabhängige Kopie. Die JSON-Sicherung enthält Programme als
  Kopien, nicht die Fortschrittsdaten.
- RUN-Arbeitsstände bleiben in `turtle.run.kurs.inhalte/prototyp.v1`, geführte
  Kursstände in `turtle.kurs.<Kurskennung>.v1`. Demo-Arbeitsstände erhalten den
  Namen «my …»; «Reset» ersetzt nur den Arbeitsstand nach Bestätigung.
  «Speichern unter …» legt eine weitere Kopie an und bleibt im aktuellen
  Arbeitskontext. Die Speicher-Controls sind im geführten Kurs ausgeblendet.
  In Demos und Aufgaben steht «Meine Programme» rechts neben dem Namen.
  Namensklick und Enter verwenden denselben Speicherhandler wie der
  «Speichern unter …»-Knopf, ohne den Arbeitsstand umzubenennen.
- In RUN-Aufgaben öffnet «Neu» nach dem Speichern des Arbeitsstands den freien
  Editor mit einem neuen Programm. Die Doku ist rechts über die gesamte
  Fensterhöhe als Overlay fixiert, ohne das Editorlayout zu verändern.
  Beim Weiterarbeiten bleibt sie offen; Dialoge haben beim Schliessen mit Esc
  Vorrang. Nur beim Schliessen aus der Doku wird der Fokus zurückgegeben,
  nicht wenn Esc im Codeeditor gedrückt wird.
- `assets/kursspeicher.js` führt Änderungen verschiedener Aufgaben aus mehreren
  Tabs zusammen und meldet gleichzeitige Änderungen derselben Aufgabe, statt
  sie zu überschreiben. Beschädigte Speicherstände werden nicht überschrieben.
- Demo-Erweiterungen und Aufgaben-Selbstdeklarationen bleiben in getrennten
  RUN-Schlüsseln gespeichert. Zielbildprüfungen gibt es für Quadrat, Stern,
  Treppe, DashDot und Olympische Ringe.
- Code-Teilen und `.py`-Download verwenden den aktuellen gespeicherten Code;
  Teilen-Links öffnen die freie Editoransicht ohne Kurskontext. Bei Speicherfehler
  kann der aktuelle Code nach ausdrücklicher Bestätigung dennoch heruntergeladen
  werden.

## Design und Cache

Die drei Übersichten und alle Editoransichten in der Kopie verwenden
`turtle.run.design.v1`, mit der bisherigen Editorwahl als Rückfall. Der
Service Worker verwendet einen eigenen `turtle-run-v…`-Cache und enthält die
zusätzlichen Editor-Skripte. Adressierung, Speicher und Cache müssen beim
späteren Wechsel der Domain geprüft werden: `localStorage` ist an den Ursprung
gebunden und wird nicht automatisch zwischen Domains übertragen.
