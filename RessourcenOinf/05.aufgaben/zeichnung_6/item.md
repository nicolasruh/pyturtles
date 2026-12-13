---
title: Zeichnung_6
media_order: zeichnung_6.png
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
[center]![test](zeichnung_6.png?resize=600,600 "zeichnung_6")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
 
forward(80)
left(90)
circle(80,60)
right(90)
backward(80)
left(60)
 
forward(80)
left(90)
circle(80,60)
right(90)
backward(80)
left(60)
 
forward(80)
left(90)
circle(80,60)
right(90)
backward(80)
left(60)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Verwenden Sie `begin_fill()` und `end_fill()`, um die gezeichnete Figur vollständig zu füllen.
2. Erhöhen Sie den Radius des Kreises und beobachten Sie, wie sich die Form verändert.
3. Experimentieren Sie mit verschiedenen Winkeln und Radiusgrößen für die Kreisbögen, um eine neue Form zu erzeugen.
[/ui-tab]

[ui-tab title="MuLö Vertiefung"]
[prism classes="language-python line-numbers"]
from turtle import *
 
begin_fill()
for i in range(10):
  forward(80)
  left(90)
  circle(80,18)
  right(90)
  backward(80)
  left(18)
end_fill()
[/prism]
[/ui-tab]
[/ui-tabs]
