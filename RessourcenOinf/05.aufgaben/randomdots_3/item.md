---
title: Randomdots_3
media_order: randomdots_3.png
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
[center]![test](randomdots_3.png?resize=600,600 "randomdots_3")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
from random import *
speed(10)
penup()
getscreen().bgcolor("black")
  
while True:
  r = randint(-200, 200)
  goto(r + randint(-40, 40), r)
  dot(randint(10, 30), (0, randint(100, 255), randint(100, 255)))
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Ändern Sie die Farbgebung der Punkte so, dass nur ein Farbkanal zufällig ist, die anderen beiden aber von der Position (x- bzw. y-Koordinate) abhängen. 
2. Können sie die Grösse der Dots so anpassen, dass der Radius kleiner ist, je weiter ein Punkt von der Diagonalen entfernt ist? 
[/ui-tab]
[/ui-tabs]
