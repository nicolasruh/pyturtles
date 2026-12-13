---
title: Blume_1
media_order: blume_1.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '2'
    tag:
        - Schleifen
        - Befehle
        - Farben
        - Zufall
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![blume_1](blume_1.png?resize=600,600 "blume_1")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
from random import *
speed()
pensize(12)
  
for count in range(10):
  color('#%06x' % randint(0, 2**24 - 1)) 
  for count in range(4):
    forward(100)
    right(90)
  right(36)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Ändern Sie den Code so ab, dass die Blume aus zwölf quadratischen Blättern besteht
2. ... oder aus 17 Dreiecken

[/ui-tab]
[/ui-tabs]