---
title: Spirale_6
media_order: spirale_6.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '3'
    tag:
        - Schleifen
        - Befehle
        - Variablen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![spirale_6](spirale_6.png?resize=600,600 "spirale_6")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 

pensize(3)
speed(0)
red = 255

for i in range(60):
  color(red,0,red)
  red = red - 3
  for j in range(4):
    forward(i*2.5) 
    right(90)
  left(10) 
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![spirale_6_e1](spirale_6_e1.png?resize=600,600 "spirale_6_e1")[/center]
Hinweis: `getscreen().tracer(x)` beschleunigt Zeichnung, weil pro update x Striche auf einmal gezeichnet werden 
[/ui-tab]
[/ui-tabs]
