---
title: Halbkreise_2
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '2'
    tag:
        - Schleifen
        - Befehle
media_order: 'halbkreise_2.png,halbkreise_2_e2.png,halbkreise_2_e1.png'
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![halbkreise_2](halbkreise_2.png?resize=600,600 "halbkreise_2")[/center]
Hilfreicher Befehl: `circle(20,180)` lässt die Turtle einen Halbkreis mit Radius 20 im Gegenuhrzeigersinn in "Vorwärtsrichtung" der Turtle zeichnen. `circle(20,-180)` zeichnet den Halbkreis im Uhrzeigersinn in "Rückwärtsrichtung" der Turtle.
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *   

pensize(1)   

for i in range(7): 
  circle(40,180) 
  circle(40,-180) 
  right(30) 
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![halbkreise_2_e1](halbkreise_2_e1.png?resize=600,600 "halbkreise_2_e1")[/center]

[center]![halbkreise_2_e2](halbkreise_2_e2.png?resize=600,600 "halbkreise_2_e2")[/center]
[/ui-tab]
[/ui-tabs]
