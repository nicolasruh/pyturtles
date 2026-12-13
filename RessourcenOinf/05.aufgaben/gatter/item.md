---
title: Gatter
media_order: gatter.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '3'
    tag:
        - Schleifen
        - Befehle
        - Funktionen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![gatter](gatter.png?resize=600,600 "gatter")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *

def square(size):
  for i in range(4):
    right(90)
    forward(size)
    
def hiddenfd(dist):
  penup()
  forward(dist)
  pendown()

pensize(5)
hiddenfd(-100)
speed(0)
for i in range(5):
  left(45)
  square(100)
  right(45)
  hiddenfd(50)
[/prism]
[/ui-tab]

[ui-tab title="Vertiefung"]
1. Lagern Sie auch die Schleife in eine eigene Funktion aus, der man die Anzahl Quadrate, die Quadratgrösse und den Abstand zwischen zwei Quadraten als Parameter übergeben kann
2. Machen Sie auch aus dem Neigungswinkel der Quadrate einen Übergabewert 
[/ui-tab]
[/ui-tabs]
