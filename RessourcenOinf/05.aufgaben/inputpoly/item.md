---
title: InputPoly
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '4'
    tag:
        - Schleifen
        - Befehle
        - Variablen
        - Funktionen
        - Eingaben
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
Der Benutzer bestimmt die Anzahl Ecken:
[center]
<iframe src="https://trinket.io/embed/python/3dcacf5834df?outputOnly=true&start=result" width="100%" height="600" frameborder="0" marginwidth="0" marginheight="0" allowfullscreen></iframe>
[/center]
*Hinweis:* Die Grundversion können Sie sich am [Demo Polygon](https://oinf.hexcode.ch/demos/polygone) abschauen (am besten mit einer Funktion umsetzen!). Dann noch die Benutzerabfrage einbauen ist simpel.
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
  
def polygon(edges):
  for i in range(edges):
    forward(100)
    right(360/edges)
    
def teleport(x,y):
  penup()
  goto(x,y)
  pendown()

pensize(3) 
speed(5)
teleport(-100,150)
while True:
  e = int(input("wie viele Ecken?"))
  polygon(e)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Der Code soll jetzt eine Blume aus Polygonen zeichnen – dafür soll zusätzlich auch die Anzahl Blätter vom Benutzer erfragt werden.
2. Die Position (=Mittelpunkt) jeder neuen Blume soll zufällig gewählt werden.
3. Machen Sie auch die Farbgebung der Blume von Benutzereingaben und/oder Zufall abhängig.
[/ui-tab]
[/ui-tabs]
