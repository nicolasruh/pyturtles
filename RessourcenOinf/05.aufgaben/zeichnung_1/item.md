---
title: Zeichnung_1
media_order: zeichnung_1.png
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
[center]![test](zeichnung_1.png?resize=600,600 "zeichnung_1")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 
pensize(5)
color("black") 
forward(100)
right(90)
color("red")
forward(100)
color("green")
right(90)
forward(100)
color("blue")
right(90)
forward(100)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Ändern Sie die Stiftfarbe zufällig bei jedem Richtungswechsel.
2. Zeichnen Sie das Quadrat, indem Sie die Farbe nach jeder Seite ändern und die Seitenlänge zufällig anpassen.
3. Fügen Sie eine Schleife hinzu, die das Muster mehrfach wiederholt und eine spiralförmige Wirkung erzeugt.
[/ui-tab]

[ui-tab title="MuLö"]
[prism classes="language-python line-numbers"]
from turtle import * 
pensize(5)
color("black")
right(45)
forward(50)
right(45) 
forward(50)
color("red")
right(45)
forward(50)
right(45) 
forward(50)
color("green")
right(45)
forward(50)
right(45) 
forward(50)
color("blue")
right(45)
forward(50)
right(45) 
forward(50)
[/prism]
[/ui-tab]
[/ui-tabs]
