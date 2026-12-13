---
title: 'Sternenhimmel ohne Übergabewerte'
taxonomy:
    category:
        - 'Stufe 2'
    tag:
        - Schleifen
        - Striche
        - Modulo
        - Verzweigungen
published: false
---

! Dieses Demo führt ein in selbst definierte Funktionen.

##Demo: Sternenhimmel

<iframe src="https://trinket.io/embed/python/40075a79cb36" width="100%" height="500" frameborder="0" marginwidth="0" marginheight="0" allowfullscreen></iframe>

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Fragen zum Code"]
1. Was wird hier gezeichnet?
2. Wieso gibt es einen Fehler, wenn der Kommentar vor stern() entfernt wird?
3. War der Block-Kommentar um das "def stern():" notwendig?
4. Könnte die Definition der Funktion stern() auch anderswo stehen? (Also z.B. nach dem Hauptprogramm?)
6. Wie könnte man die drei Zeilen zur zufälligen Bestimmung der Position in eine eigene Funktion auslagern?

[/ui-tab]
[ui-tab title="Erweiterungen"]
1. Lagen Sie auch die Zeile zur zufälligen Bestimmung geeignet aus.
2. Anstatt Sterne sollen Sechsecke gezeichnet werden. Benutzen Sie dafür eine neue Funktionsdefinition, etwa so: def sechseck():
3. Und jetzt Schneeflocken: Definieren Sie eine weitere Funktion namens flocke(), in deren Körper Sie Aufrufe von stern() und sechseck() kombinieren, um eine Art Schneeflocke zu zeichnen.  
Tipp: Damit das Sechseck kleiner wird, können Sie innerhalb von flocke() nach dem Zeichnen des Sterns den Wert der Variablen "size" ändern.

[/ui-tab]
[ui-tab title="mehr ..."]
* Informationen zu [Funktionen](https://oinf.hexcode.ch/konzepte/funktionen)
* Weitere [Aufgaben mit Funktionen](https://oinf.hexcode.ch/aufgaben/tag:Funktionen#body-wrapper) (natürlich kann man auch in alle bisher gezeichneten Figuren zufällige Elemente einbauen)

[/ui-tab]
[/ui-tabs]