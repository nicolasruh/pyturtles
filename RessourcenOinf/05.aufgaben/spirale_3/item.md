---
title: Spirale_3
media_order: spirale_3.png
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
[center]![spirale_3](spirale_3.png?resize=600,600 "spirale_3")[/center]
Hinweis: Zeichnen Sie die Punkte von innen nach aussen, nicht pro "Spiralarm".
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 

pensize(3)
speed(0)
blue = 255
penup()

for i in range(60): 
  blue = blue - 3
  forward(i*3.5) 
  dot(i,(0,0,blue))
  left(70) 
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![spirale_3_e1](spirale_3_e1.png?resize=600,600 "spirale_3_e1")[/center]
[/ui-tab]
[/ui-tabs]
