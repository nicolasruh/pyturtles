---
title: Kreishelix
media_order: 'kreishelix.png,kreishelix_e1.png'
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
[center]![kreishelix](kreishelix.png?resize=600,600 "kreishelix")[/center]
Hinweise: 
* Einen Kreis mit Radius 30 zeichnen Sie mit `circle(30)` im Gegenuhrzeigersinn und mit `circle(-30)` im Uhrzeigersinn.  
* Lassen Sie pro Schleifendurchgang immer 2 Kreise zeichnen.  
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 
speed(2) 
  
for i in range(15): 
    circle(5*i) 
    circle(-5*i) 
    left(i) 
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![kreishelix_e1](kreishelix_e1.png?resize=600,600 "kreishelix_e1")[/center]
[/ui-tab]
[/ui-tabs]
