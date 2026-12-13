---
title: Halbkreise_1
media_order: 'halbkreise_1.png,halbkreise_1_e1.png'
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '1'
    tag:
        - Befehle
        - Schleifen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![halbkreise_1](halbkreise_1.png?resize=600,600 "halbkreise_1")[/center]
Hilfreicher Befehl: `circle(10,180)` lässt die Turtle einen Halbkreis mit Radius 10 zeichnen.  
  
Zum Vorgehen:
1. Notieren Sie den Code für die ersten vier Halbkreise.
2. Falls Sie für den eben erstellten Code noch keine Schleife benutzt haben: Überlegen Sie, wie Sie als Abkürzung eine Schleife nutzen können.
3. Ändern Sie die Schleife so ab, dass das gewünschte Bild gezeichnet wird.
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *   

pensize(1)   

right(90) 

for i in range(9):  
  circle(10,180)  
  right(180)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![halbkreise_1_e1](halbkreise_1_e1.png?resize=600,600 "halbkreise_1_e1")[/center]
[/ui-tab]
[/ui-tabs]
