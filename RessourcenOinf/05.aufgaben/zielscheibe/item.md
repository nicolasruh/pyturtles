---
title: Zielscheibe
media_order: 'zielscheibe.png,zielscheibe_e1.png'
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
[center]![zielscheibe](zielscheibe.png?resize=600,600 "zielscheibe")[/center]
Hinweis: Beginnen Sie mit einem grossen roten Punkt und lassen Sie anschliessend an gleicher Stelle einen kleineren weissen Punkt zeichnen...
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

[center]![zielscheibe_e1](zielscheibe_e1.png?resize=600,600 "zielscheibe_e1")[/center]
1. Verwenden Sie eine Schleife, um die Punkte zu zeichnen und dabei den Radius zu variieren.
2. Lassen Sie die Farbe der Punkte zufällig wählen.
[/ui-tab]
[/ui-tabs]
