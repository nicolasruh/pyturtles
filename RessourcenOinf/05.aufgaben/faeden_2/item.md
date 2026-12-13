---
title: Fäden_2
media_order: 'faeden_2.png,faeden_2_e1.png'
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '3'
    tag:
        - Schleifen
        - Befehle
        - Farben
        - Variablen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![faeden_2](faeden_2.png?resize=600,600 "faeden_2")[/center]
Hinweis: Die unteren Enden der Fäden befinden sich auf einer Sinuskurve.
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
from math import *
speed()
hideturtle()
x1 = -200
y1 = -200
x2 = 200
y2 = 180

for x in range(81):
    color(x*3, 20, 160)
    y1 = sin(x*0.2)*50 - 100
    penup()
    goto(x1, y1)
    pendown()
    goto(x2, y2)
    x1 = x1 + 5
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![faeden_2_e1](faeden_2_e1.png?resize=600,600 "faeden_2_e1")[/center]
[/ui-tab]
[/ui-tabs]
