---
title: Spirale_2
media_order: spirale_2.png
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
[center]![spirale_2](spirale_2.png?resize=600,600 "spirale_2")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 

pensize(3)
speed(0)
blue = 255

for i in range(60): 
  color((0,0,blue))
  blue = blue - 3
  forward(i*5) 
  left(120) 
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![spirale_2_e1](spirale_2_e1.png?resize=600,600 "spirale_2_e1")[/center]
1. Ändern Sie den Code, damit er obiges Bild liefert.  
2. Was liefert wohl nachstehender Code? Zuerst überlegen, dann ausprobieren.

[prism classes="language-python line-numbers"]
from turtle import * 

pensize(3)
speed(0)
blue = 255

for i in range(126): 
  color((0,0,blue))
  blue = blue - 3
  forward(i*5 % 35) # % ist der Modulo-Operator
  left(100) 
[/prism]
[/ui-tab]
[/ui-tabs]
