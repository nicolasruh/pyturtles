---
title: Blume_2
media_order: blume_2.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '3'
    tag:
        - Befehle
        - Schleifen
        - Farben
        - Zufall
        - Funktionen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![blume_2](blume_2.png?resize=600,600 "Blume_2")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
from random import *

def tri(size):
  for count in range(3):
    forward(size)
    right(120)
    
pensize(12)
speed(0)
for count in range(10):
  color('#%06x' % randint(0, 2**24 - 1))  #muss man nicht im Detail verstehen
  tri(150)
  right(36)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Schreiben Sie eine Funktion namens `hex(size)`, die Sechsecke zeichnet, und benutzen Sie diese anstatt `tri()`, um die Blütenblätter sechseckig zu machen.  
2. Schreiben Sie noch eine weitere Funktion namens `poly(size, edges)`, bei der man die Anzahl der Ecken per Übergabewert einstellen kann. Zeichnen Sie dann drei Blumen, je eine mit drei-, vier- und fünfeckigen Blättern.

[/ui-tab]
[/ui-tabs]
