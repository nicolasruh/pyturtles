---
title: Zeichnung_7
media_order: zeichnung_7.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '1'
    tag:
        - Befehle
        - Farben
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![test](zeichnung_7.png?resize=600,600 "zeichnung_7")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
 
color("red")
dot(120)
 
color("white")
dot(100)
 
color("red")
dot(80)
 
color("white")
dot(60)
 
color("red")
dot(40)
 
color("white")
dot(20)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Erhöhen Sie den Abstand zwischen den Kreisen, um ein breiteres Zielscheibenmuster zu erstellen.
2. Experimentieren Sie mit verschiedenen Farben für die Ringe und erstellen Sie ein mehrfarbiges Zielscheibenmuster.
3. Ändern Sie die Größe des kleinsten Kreises und arbeiten Sie sich nach außen, um eine umgekehrte Zielscheibe zu erstellen.
[/ui-tab]

[ui-tab title="MuLö Vertiefung"]
[prism classes="language-python line-numbers"]
from turtle import *
 
radius = 240
while radius > 0:
  color("red")
  dot(radius)
  radius = radius - 10
  color("white")
  dot(radius)
  radius = radius - 10
[/prism]
[/ui-tab]
[/ui-tabs]
