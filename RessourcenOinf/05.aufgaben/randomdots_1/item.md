---
title: Randomdots_1
media_order: randomdots_1.png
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
        - Zufall
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![test](randomdots_1.png?resize=600,600 "randomdots_1")[/center]
_Hinweis: Farben und Radien der Punkte sollen zufällig gewählt sein_
[/ui-tab]
[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
from random import *
speed(3)
  
while True:
  dot(randint(0, 500), '#%06x' % randint(0, 2**24 - 1))
[/prism]
[/ui-tab]
[ui-tab title="Erweiterungen"]
1. Nur der Rot-Kanal soll einen zufälligen Wert (zwischen 0 und 255) zugewiesen bekommen, Grün und Blau bleiben fix (Wert selbst wählen)
2. Der Radius soll nicht mehr zufällig gewählt werden, sondern bei 500 beginnen und dann immer um 2 Pixel kleiner werden.
[/ui-tab]
[/ui-tabs]
