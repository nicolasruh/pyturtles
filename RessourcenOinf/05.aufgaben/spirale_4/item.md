---
title: Spirale_4
media_order: spirale_4.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '2'
    tag:
        - Schleifen
        - Befehle
        - Variablen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![spirale_4](spirale_4.png?resize=600,600 "spirale_4")[/center]
Hinweis: Zeichnen Sie die Punkte von innen nach aussen, nicht pro "Spiralarm".
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 

pensize(3)
speed(0)
red = 255

for i in range(60):
  color((red,0,0))
  red = red - 3
  penup()
  forward(i*3.5) 
  pendown()
  circle(i)
  left(70) 
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![spirale_4_e1](spirale_4_e1.png?resize=600,600 "spirale_4_e1")[/center]
[/ui-tab]
[/ui-tabs]
