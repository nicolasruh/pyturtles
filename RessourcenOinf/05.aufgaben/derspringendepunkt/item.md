---
title: DerSpringendePunkt
media_order: 'Bildschirmfoto 2025-01-15 um 16.27.22.png'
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
        - Verzweigungen
        - Funktionen
        - Text
        - Eingaben
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
Ein kleines Spiel:
[center]
<iframe src="https://trinket.io/embed/python/ff86a91c3669?outputOnly=true&start=result" width="500" height="600" frameborder="0" marginwidth="0" marginheight="0" allowfullscreen></iframe>
[/center]
*Hinweis:* Beginnen Sie mit einer Basisversion, also einer Turtle mit shape("circle"), die sich irgendwie bewegt und einem Screen().onclick()-Ereignis, dessen Callback-Funktion ausrechnet, wie weit der Klick vom Zentrum der Turtle entfernt ist. Fügen Sie dann weitere Details hinzu, bspw. wie die Rückmeldung (getroffen oder nicht) per Hintergrundfarbe oder einen Score, der sich entsprechend anpasst – und ggf. die Schwierigkeit des Spiels schrittweise erhöht.
[/ui-tab]

[ui-tab title="Musterlösung"]
*Hinweis:* Die Musterlösung zeigt die Umsetzung einer erweiterten Basisversion des Spiels, in die man weitere Features einbauen könnte (s. Kommentare)
[prism classes="language-python line-numbers"]
from turtle import *
from random import *

def clickHandler(x,y):
  #print(distance(x,y))
  if distance(x,y) > 10:
    Screen().bgcolor("red")
  else:
    Screen().bgcolor("green")
    global score
    score += 1
    nextLevel()
  print("Score: " + str(score))
  
def nextLevel():
  print("next level")
  #schreiben Sie hier Code, mit dem die Schwierigkeit des Spiels graduell gesteigert wird
  #z.B. indem der Punkt sich schneller, weiter oder weniger vorhersagbar bewegt
  #auch eine Grössenänderung des Punkts wäre geeignet, aber das ist in einem Trinket sehr schwer umzusetzen

def isoutside():
  #schreiben Sie hier Code, der True nur dann zurückgibt, wenn der Punkt ausserhalb der Zeichnungsfläche ist (andernfalls soll False zurückgegeben werden)
  return False

shape("circle")
penup()
gamespeed = 2
step = 2
angle = 20
score = 0 
speed(gamespeed)
Screen().onclick(clickHandler)
print("Click on the dot")
print("Game starts after the first click")

while True:
  Screen().bgcolor("white")
  left(randint(-angle,angle))
  forward(step)
  if isoutside():
    goto(randint(-worldsize,worldsize),randint(-worldsize,worldsize))

[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Verwenden Sie eine andere Bewegungsart für den Punkt – bspw. könnte er sich aktiv vom Mauscursor wegbewegen (Tipp: Befehl towards() nutzen).
2. Sorgen Sie dafür, dass alle relevanten Informationen auf das Spielfeld geschrieben werden (mit write()) anstatt in die Konsole (mit print())
3. Denken Sie sich weitere Änderungen aus ...

[/ui-tab]
[/ui-tabs]
