---
title: 'Test (Copy)'
media_order: test.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '1'
    tag:
        - Schleifen
        - Befehle
        - Farben
published: false
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![test](test.png "test")[/center]
[/ui-tab]
[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
from random import *
pensize(4)
for count in range(8):
  color('#%06x' % randint(0, 2\*\*24 - 1))  #muss man nicht im Detail verstehen
  forward(100)
  right(45)
[/prism]
[/ui-tab]
[ui-tab title="Erweiterungen"]
1. Ändern Sie den Code so ab, dass ein schwarzes Siebeneck gezeichnet wird. (Wie lautet die einfache Rechnung für die Drehung?)
2. Können Sie auch ein Sechseck daraus machen?
3. Sorgen Sie dafür, dass alle Linien 5 Pixel breit sind und blau
[/ui-tab]
[/ui-tabs]