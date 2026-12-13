---
title: Randomdots_4
media_order: randomdots_4.png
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
[center]![test](randomdots_4.png?resize=600,600 "randomdots_4")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
from random import *
speed()
penup()
getscreen().bgcolor("white")

while True:
  pos = randint(-200, 200)
  dev = randint(-100, 100)
  rad = 200 / (abs(dev) + 1) + 1
  goto(pos + dev, -pos - dev)
  dot(rad, (0, randint(100, 255), randint(100, 255), (abs(dev) / 100) + 0.1))
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Passen Sie die Transparenz der Punkte an, sodass sie sich je nach Entfernung vom Ursprung ändern.
2. Die Punkte sollen nicht auf der Diagonalen platziert werden, sondern auf eine Wellenform. Nutzen sie dafür eine Sinus- oder Cosinusrechnung.
[/ui-tab]
[/ui-tabs]
