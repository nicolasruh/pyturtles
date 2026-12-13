---
title: Randomdots_5
media_order: randomdots_5.png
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
[center]![test](randomdots_5.png?resize=600,600 "randomdots_5")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
from random import *
speed()
penup()
getscreen().bgcolor("white")

while True:
  dev = randint(-100, 100)
  rad = 200 / (abs(dev) + 1) + 1
  goto(randint(-20, 20) + randint(-100, 100), randint(-20, 20) - randint(-100, 100))
  dot(rad, (randint(100, 160), 0, randint(150, 255), (abs(dev) / 100) + 0.1))
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Ändern Sie den Bereich, aus dem die Farben für die Punkte zufällig ausgewählt werden, um einen wärmeren oder kühleren Farbton zu erzeugen.
2. Lassen Sie die Punkte mit einer allmählichen Farbveränderung erscheinen: die Farbe soll heller oder transparenter sein, je näher sich ein Punkt am Ursprung befindet.
[/ui-tab]
[/ui-tabs]
