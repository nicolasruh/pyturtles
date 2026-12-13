---
title: Superhelix
media_order: 'superhelix.png,superhelix_e1.png'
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
[center]![superhelix](superhelix.png?resize=600,600 "superhelix")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 
speed(0)
pensize(1)
color('white')
Screen().bgcolor('black')
for i in range(10):
    right(36)
    for j in range(10):
        circle(j*5+50)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![superhelix_e1](superhelix_e1.png?resize=600,600 "superhelix_e1")[/center]
[/ui-tab]
[/ui-tabs]
