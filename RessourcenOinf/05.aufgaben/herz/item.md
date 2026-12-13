---
title: Herz
media_order: herz.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '1'
    tag:
        - Befehle
        - Farben
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![test](herz.png?resize=600,600 "herz")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 

penup()
fillcolor("red")
begin_fill()
left(45)
forward(67)
circle(30,190)
right(110)
circle(30,190)
end_fill()
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center] ![herz_e1](herz_e1.gif?resize=300,300 "herz_e1")[/center]
Lassen Sie das Herz pulsieren, indem Sie es - mit eine Schleife - immer wieder zeichnen und dabei die Füllfarbe variieren.
[/ui-tab]
[/ui-tabs]

