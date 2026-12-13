---
title: Blume_5
media_order: blume_5.png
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
[center]![blume_5](blume_5.png?resize=600,600 "Blume_5")[/center]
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
    right(360/4)
  if size > 30:    
      rect(size/3*2)
    
for count in range(10):
  color('#%06x' % randint(0, 2**24 - 1))  #muss man nicht im Detail verstehen
  rect(120)
  right(360/10)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Bauen Sie vor dem Selbstaufruf der Funktion `rect()` noch eine Drehung ein.  
2. Können Sie dafür sorgen, dass alle Blütenblätter dieselbe Farbgebung haben (Farbe selbst wählen), die Quadrate aber mit zunehmender Größe immer heller werden? 

[/ui-tab]
[/ui-tabs]
