---
title: Flügelrad
media_order: 'fluegelrad.png,fluegelrad_e1.png'
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '1'
    tag:
        - Befehle
        - Schleifen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![fluegelrad](fluegelrad.png?resize=600,600 "fluegelrad")[/center]
Hinweis: Nutzen Sie `circle(80,60)`, um einen 60°-Kreisbogen mit Radius 80 zu zeichnen. 
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
 
forward(80)
left(90)
circle(80,60)
right(90)
backward(80)
left(60)
 
forward(80)
left(90)
circle(80,60)
right(90)
backward(80)
left(60)
 
forward(80)
left(90)
circle(80,60)
right(90)
backward(80)
left(60)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![fluegelrad_e1](fluegelrad_e1.png?resize=600,600 "fluegelrad_e1")[/center]
Hinweis: Verwenden Sie `begin_fill()` und `end_fill()`, um die dazwischen gezeichnete Figur auszufüllen. 
[/ui-tab]
[/ui-tabs]
