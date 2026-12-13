---
title: Modulospirale
media_order: modulospirale.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '2'
    tag:
        - Schleifen
        - Befehle
        - Modulo
        - Verzweigungen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![test](modulospirale.png?resize=600,600 "ModuloSpirale")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *

speed(0)
for steps in range(400):
  if (steps%3 == 0):
    color('blue')
  elif (steps%3 == 1):
    color('red')
  else:
    color('green')
  forward(steps/5)
  right(30)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![modulospirale_e1](modulospirale_e1.png?resize=600,600 "modulospirale_e1")[/center]
Hinweis: Die Form erfordert nur minimale Änderungen (hauptsächlich der Winkel) - die Farben ungefähr so hinzubekommen ist hier der Knackpunkt.
[/ui-tab]
[/ui-tabs]
