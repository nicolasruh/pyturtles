---
title: Zeichnung_3
media_order: zeichnung_3.png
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
[center]![test](zeichnung_3.png?resize=600,600 "zeichnung_3")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 
Screen().bgcolor("#EEE")
pensize(5)
penup()
goto(-80,0)
pendown()
color("blue")
circle(35)
penup()
goto(-40,-40)
pendown()
color("yellow")
circle(35)
penup()
goto(0,0)
pendown()
color("black")
circle(35)
penup()
goto(40,-40)
pendown()
color("green")
circle(35)
penup()
goto(80,0)
pendown()
color("red")
circle(35)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Verwenden Sie unterschiedliche Stiftdicken für jeden Kreis, um das Bild interessanter zu gestalten.
2. Ändern Sie die Position der Kreise so, dass sie sich leicht überlappen und ein neues Muster erzeugen.
3. Experimentieren Sie mit verschiedenen Kreisgrößen und Farben, um eine einzigartige Variante des Bildes zu erstellen.
[/ui-tab]

[ui-tab title="MuLö Vertiefung"]
[prism classes="language-python line-numbers"]
from turtle import *
Screen().bgcolor("#EEE")
pensize(5)
penup()
goto(-80,0)
pendown()
color("blue")
circle(35)
penup()
goto(-40,-40)
pendown()
color("yellow")
circle(35,180)
penup()
circle(35,20)
pendown()
circle(35,160)
penup()
goto(0,0)
pendown()
color("black")
circle(35,270)
penup()
circle(35,20)
pendown()
circle(35,70)
penup()
goto(40,-40)
pendown()
color("green")
circle(35,180)
penup()
circle(35,20)
pendown()
circle(35,160)
penup()
goto(80,0)
pendown()
color("red")
circle(35,270)
penup()
circle(35,20)
pendown()
circle(35,70)
[/prism]
[/ui-tab]
[/ui-tabs]
