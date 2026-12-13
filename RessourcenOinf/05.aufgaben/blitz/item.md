---
title: Blitz
media_order: blitz.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '2'
    tag:
        - Schleifen
        - Befehle
        - Zufall
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![blitz](blitz.png?resize=600,600 "blitz")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
from random import random

pensize(3)
speed()
for i in range(100):
    steps = int(random() * 70)
    angle = int(random() * 360)
    right(angle)
    forward(steps)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
Ändern Sie den Code so, dass es mehr wie ein Blitz aussieht, z.B.:
- Die Drehung nicht komplett zufällig, so dass die generelle Richtung (nach unten?) beibehalten wird
- Nach einer Weile (oder wenn unten angekommen) neuen Blitz starten
- Leuchteffekt durch mehrere sich überlagernde Linien, wobei die breiteren auch transparenter sind

[/ui-tab]
[/ui-tabs]

