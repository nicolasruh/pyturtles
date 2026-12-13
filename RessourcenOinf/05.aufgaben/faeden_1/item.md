---
title: Fäden_1
media_order: 'faeden_1.png,faeden_1_e1.png'
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '2'
    tag:
        - Schleifen
        - Befehle
        - Variablen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![faeden](faeden_1.png?resize=600,600 "faeden_1")[/center]

Vorgehen: 
* Zeichnen Sie als erste Linie die Senkrechte ganz links. Bewegen Sie die Turtle mit `goto( , )` zur Startposition und danach auf gleiche Art (mit abgesenktem Stift) zur Zielposition.
* Zeichnen Sie anschliessend in dieser Weise die zweite, leicht dazu geneigte Linie. Wie muss man Start- und Zielposition anpassen?
* Packen Sie das Zeichnen und die Veränderungen an den Koordinaten in eine Schleife.

[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
speed()
x1 = -100
y1 = -100
x2 = -100
y2 = 100

for x in range(21):
    penup()
    goto(x1, y1)
    pendown()
    goto(x2, y2)
    x1 = x1 + 10
    y2 = y2 - 10
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![faeden](faeden_1_e1.png?resize=600,600 "faeden_1_e1")[/center][/ui-tab]
[/ui-tabs]
