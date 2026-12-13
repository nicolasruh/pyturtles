---
title: Sternenhimmel
taxonomy:
    category:
        - 'Stufe 2'
    tag:
        - Schleifen
        - Striche
        - Modulo
        - Verzweigungen
---

! Dieses Demo führt ein in selbst definierte Funktionen.

##Demo: Sternenhimmel

<iframe src="https://trinket.io/embed/python/40075a79cb36" width="100%" height="500" frameborder="0" marginwidth="0" marginheight="0" allowfullscreen></iframe>

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Fragen zum Code"]
1. Was wird hier gezeichnet?
2. Wieso gibt es einen Fehler, wenn der Kommentar vor stern() entfernt wird?
3. War der Block-Kommentar um das "def stern():" notwendig?
4. Könnte die Definition der Funktion stern() auch anderswo stehen?
5. *Wie kann man die Grösse des Sterns beim Aufruf einstellbar machen? 
6. Wie könnte man die drei Zeilen zur zufälligen Bestimmung der Position in eine eigene Funktion auslagern?

[/ui-tab]
[ui-tab title="Erweiterungen"]
1. Anstatt Sterne sollen Sechsecke gezeichnet werden. Benutzen Sie dafür eine neue Funktionsdefinition, etwa so: def sechseck():
2. Erweitern Sie die eben erstellte Funktion um Übergabewerte für Grösse und Strichdicke, also: def sechseck(kantenLaenge, strichDicke): Die beiden Übergabewerte sollen beim Aufruf der Funktion zufällig gewählt werden.
3. Und jetzt Schneeflocken: Definieren Sie eine weitere Funktion namens flocke(), in deren Körper Sie Aufrufe von stern() und sechseck() kombinieren, um eine Art Schneeflocke zu zeichnen. Bauen Sie ggf. passende Übergabewerte ein. 
4. Und/oder passen Sie die ein oder andere Funktion so an, dass die Funktion flocke() noch echter aussehende Schneeflocken (mit geeigneten Zufallsvariationen?) produziert.
[/ui-tab]
[ui-tab title="mehr ..."]
* Informationen zu [Funktionen](https://oinf.hexcode.ch/konzepte/funktionen)
* Weitere [Aufgaben mit Funktionen](https://oinf.hexcode.ch/aufgaben/tag:Funktionen#body-wrapper) (natürlich kann man auch in alle bisher gezeichneten Figuren zufällige Elemente einbauen)

[/ui-tab]
[/ui-tabs]