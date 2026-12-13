---
title: Viertelkreise_1
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '1'
    tag:
        - Befehle
        - Schleifen
        - Farben
media_order: 'viertelkreise_1.png,viertelkreise_1_e1.png,viertelkreise_1_e2.png'
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![viertelkreise_1](viertelkreise_1.png?resize=600,600 "viertelkreise_1")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 

pensize(1) 

radius=20 

for i in range(12): 
  circle(radius,90) 
  radius = radius+10  
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![viertelkreise_1_e1](viertelkreise_1_e1.png?resize=600,600 "viertelkreise_1_e1")[/center]

[center]![viertelkreise_1_e2](viertelkreise_1_e2.png?resize=600,600 "viertelkreise_1_e2")[/center]
[/ui-tab]
[/ui-tabs]
