---
title: 'Olympische Ringe'
media_order: 'olympische_ringe.png,olympische_ringe_e1.png'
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
[center]![olympische_ringe](olympische_ringe.png?resize=600,600 "olympische_ringe")[/center]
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
[center]![olympische_ringe_e1](olympische_ringe_e1.png?resize=600,600 "olympische_ringe_e1")[/center]
Hinweis: Nutzen Sie `circle(40,60)` um von einem Kreis mit Radius 40 nur einen 60°-Kreisbogen zu zeichnen. 
[/ui-tab]
[/ui-tabs]
