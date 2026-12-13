---
title: Randomdots_6
media_order: randomdots_6.png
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
[center]![test](randomdots_6.png?resize=600,600 "randomdots_6")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
from random import *
speed()
penup()
getscreen().bgcolor("white")

while True:
  home()
  right(randint(0, 360))
  forward(150)  # + randint(-30, 30)
  dot(randint(10, 25), (randint(10, 60), 0, randint(150, 255), random() + 0.1))
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Andern sie den Code so, dass die zufälligen Punkte auf einer Spirale zu liegen kommen anstatt auf einem Kreis.
[/ui-tab]
[/ui-tabs]
