---
title: Stern
media_order: 'stern.png,stern_e1.png,stern_e2.png,stern_e3.png'
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '1'
    tag:
        - Schleifen
        - Befehle
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![stern](stern.png?resize=600,600 "stern")[/center]
Tipp: Lassen Sie zunächst per Schleife die richtige Anzahl Linien zeichnen und drehen Sie die Turtle zwischen jeder Linie um einen zunächst geschätzten Winkel. Ändern Sie den Winkel für die folgenden Versuche, bis Sie eine geschlossene Figur erhalten.  
(Man könnte diesen Winkel auch berechnen...)
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *

speed()
pensize(5)
for count in range(5):
    forward(200)
    right(144)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![stern_e1](stern_e1.png?resize=600,600 "stern_e1")[/center]
[center]![stern_e2](stern_e2.png?resize=600,600 "stern_e2")[/center]
[center]![stern_e3](stern_e3.png?resize=600,600 "stern_e3")[/center]
<!---
1. Zeichnen Sie mehrere Sterne in verschiedenen Größen und Farben übereinander, um ein Muster zu erstellen.
2. Erstellen Sie einen rotierenden Stern, der sich nach jedem Zeichnen leicht dreht.
3. Lassen Sie den Stern „wachsen“, indem Sie die Länge der Seiten in einer Schleife erhöhen.
-->
[/ui-tab]

[/ui-tabs]
