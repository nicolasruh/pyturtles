---
title: Halbkreise_3
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '2'
    tag:
        - Schleifen
        - Befehle
media_order: 'halbkreise_3.png,halbkreise_3_e1.png'
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![halbkreise_3](halbkreise_3.png?resize=600,600 "halbkreise_3")[/center]
Hilfreicher Befehl: `circle(20,180)` lässt die Turtle einen Halbkreis mit Radius 20 im Gegenuhrzeigersinn in "Vorwärtsrichtung" der Turtle zeichnen.
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *  

pensize(1)  

radius=10  

for i in range(16): 
  circle(radius,180) 
  radius = radius+10 
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![halbkreise_3_e1](halbkreise_3_e1.png?resize=600,600 "halbkreise_3_e1")[/center]

[/ui-tab]
[/ui-tabs]
