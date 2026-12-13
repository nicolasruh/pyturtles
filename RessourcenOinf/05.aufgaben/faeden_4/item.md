---
title: Fäden_4
media_order: 'faeden_4.png,faeden_4_e1.png'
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
[center]![faeden_4](faeden_4.png?resize=600,600 "faeden_4")[/center]

[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 
pensize(1) 
color("indigo") 

for a in range(10): 
  for b in range(10): 
    penup() 
    goto(-50,150-15*a) 
    pendown() 
    goto(50,150-15*b) 
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![faeden_4_e1](faeden_4_e1.png?resize=600,600 "faeden_4_e1")[/center][/ui-tab]
[/ui-tabs]
