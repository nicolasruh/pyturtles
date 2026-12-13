---
title: Fäden_3
media_order: 'faeden_3.png,faeden_3_e1.png'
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
[center]![faeden_3](faeden_3.png?resize=600,600 "faeden_3")[/center]

[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 
pensize(1) 

for x1 in range(5): 
  for y2 in range(5): 
    penup() 
    goto(30*x1,0) 
    pendown() 
    color("orange") 
    goto(150,30*y2+30) 
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![faeden_3_e1](faeden_3_e1.png?resize=600,600 "faeden_3_e1")[/center][/ui-tab]
[/ui-tabs]
