---
title: DashDot
media_order: 'dashdot.png,dashdot_e1.png'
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
[center]![dashdot](dashdot.png?resize=600,600 "dashdot")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
 
pensize(3)
penup()
backward(40)
pendown()
 
for i in range(8):
  forward(10)
  penup()
  forward(10)
  dot(3)
  forward(10)
  pendown()
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![dashdot_e1](dashdot_e1.png?resize=600,600 "dashdot_e1")[/center]
1. Erweitern Sie den Code, um nach jedem Punkt die Richtung um einen bestimmten Winkel zu ändern und ein polygonales Muster zu erzeugen (vgl. Abbildung).
2. Ändern Sie die Größe der Punkte und Striche zufällig, um ein abwechslungsreicheres Muster zu erhalten.
3. Lassen Sie die Abstände zwischen den Strichen und Punkten variieren, um eine zufälligere Darstellung zu erzielen.
[/ui-tab]
[/ui-tabs]
