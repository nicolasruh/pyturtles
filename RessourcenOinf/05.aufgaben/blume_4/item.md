---
title: Blume_4
media_order: blume_4.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '4'
    tag:
        - Befehle
        - Schleifen
        - Farben
        - Verzweigungen
        - Zufall
        - Funktionen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![blume_4](blume_4.png?resize=600,600 "Blume_4")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
from random import *
speed()
  
def rect(size):
  for count in range(4):
    pensize(size/10)
    forward(size)
    right(90)
    if count == 1 and size > 30:
      right(180)
      rect(size/3*2)
      right(180)
    
for count in range(10):
  color('#%06x' % randint(0, 2**24 - 1))  #muss man nicht im Detail verstehen
  rect(60)
  right(36)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
Im Code sollen alle Befehle so bleiben, aber die Werte geändert werden – so dass sich eine in Ihren Augen ansprechende Variante der Figur ergibt. 

[/ui-tab]
[/ui-tabs]
