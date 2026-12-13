---
title: Viertelkreise_2
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '1'
    tag:
        - Befehle
        - Schleifen
media_order: 'viertelkreise_2.png,viertelkreise_2_e1.png'
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![viertelkreise_2](viertelkreise_2.png?resize=600,600 "viertelkreise_2")[/center]
Hilfreicher Befehl: `circle(10,180)` lässt die Turtle einen Halbkreis mit Radius 60 zeichnen; `circle(-10,180)` ebenfalls, aber mit anderer Drehung. 
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 

pensize(1) 

radius=20 

for i in range(8): 
  circle(radius,90) 
  radius = -radius 
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![viertelkreise_2_e1](viertelkreise_2_e1.png?resize=600,600 "viertelkreise_2_e1")[/center]
[/ui-tab]
[/ui-tabs]
