---
title: RainbowBenzen
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '3'
    tag:
        - Schleifen
        - Befehle
        - Farben
        - Modulo
        - Listen
media_order: rainbowbenzen.png
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]
![rainbowbenzen](rainbowbenzen.png?resize=600,600 "rainbowbenzen")
[/center]
[/ui-tab]
[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
colors = ['red', 'purple', 'blue', 'green', 'orange', 'yellow'] 
speed()
getscreen().bgcolor('black') 
for x in range(360): 
    color(colors[x%6]) 
    pensize(x//100 + 1) 
    forward(x/2) 
    left(59) 
[/prism]
[/ui-tab]
[ui-tab title="Erweiterungen"]
1. Ändern Sie den Code so ab, dass immer zwischen den zwei Farben rot und violett abgewechselt wird.
2. Jetzt wieder Regenbogenfarben, aber von innen nach aussen
[/ui-tab]
[/ui-tabs]