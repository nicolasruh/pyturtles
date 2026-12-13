---
title: Spirale_1
media_order: 'spirale_1.png,spirale_1_e1.png,spirale_1_e2.png,spirale_1_800x800.png'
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
[center]![test](spirale_1.png?resize=600,600 "spirale_1")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 

pensize(3)
speed(0)
color("blue")
for i in range(17): 
    forward(i*10) 
    left(90) 
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![spirale_1_e2](spirale_1_e2.png?resize=600,600 "spirale_1_e2")[/center]
[/ui-tab]
[/ui-tabs]
