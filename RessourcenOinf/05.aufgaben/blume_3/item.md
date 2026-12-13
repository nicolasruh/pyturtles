---
title: Blume_3
media_order: blume_3.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '4'
    tag:
        - Schleifen
        - Befehle
        - Farben
        - Verzweigungen
        - Zufall
        - Funktionen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![blume_3](blume_3.png?resize=600,600 "Blume_3")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
from random import *
speed()
pensize(12)
  
def rect(size):
  for count in range(4):
    forward(size)
    right(90)
    if count == 1 and size > 30:
      rect(size/2)
    
for count in range(10):
  color('#%06x' % randint(0, 2**24 - 1))  #muss man nicht im Detail verstehen
  rect(100)
  right(36)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Die Blütenblätter sollen mit Kantenlänge 150 starten. Verstehen Sie, warum jedes Blütenblatt jetzt aus vier Quadraten besteht?  
2. Können Sie den Code so anpassen, dass insgesamt fünf Quadrate pro Blatt gezeichnet werden – ohne die Kantenlänge noch mal zu ändern?  

[/ui-tab]
[/ui-tabs]
