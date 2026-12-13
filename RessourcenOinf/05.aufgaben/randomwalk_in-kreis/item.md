---
title: 'Randomwalk in Kreis'
media_order: 'randomwalk_in_kreis.png,randomwalk_in_kreis_e1.png'
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '2'
    tag:
        - Schleifen
        - Befehle
        - Farben
        - Variablen
        - Zufall
published: true
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![randomwalk_in_kreis](randomwalk_in_kreis.png?resize=600,600 "randomwalk_in_kreis")[/center]  
Lassen Sie die Turtle bei jedem Schritt um 5 Pixel in eine beliebige Richtung gehen. Dies aber nur solange die Turtle sich nicht weiter als 100 Pixel vom Startpunkt befindet.  
Am Schluss soll die Anzahl Schritte ausgegeben werden.  
Zur Verdeutlichung der Grenze können Sie diese zu Beginn in einem hellen Grau zeichnen lassen.  
Hinweis: Nutzen Sie für den Abstand vom Startpunkt (0|0) den Satz von Pythagoras. 

[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
from random import randint

hideturtle()
speed(0)
penup()
goto(0,-100)
pendown()
color("#eeeeee")
circle(100)

penup()
goto(0,0)
pendown()

color('#%06x' % randint(0, 2**24 - 1))  # zufällige Farbe
anzahlSchritte = 0
while xcor()**2+ycor()**2<100**2:
  right(randint(0,365))
  forward(5)
  anzahlSchritte += 1
print(anzahlSchritte)

[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![randomwalk_in_kreis_e1](randomwalk_in_kreis_e1.png?resize=600,600 "randomwalk_in_kreis_e1")[/center]  
Lassen Sie den Versuch 10 Mal durchführen.  
Verwenden Sie für jede Durchführung eine andere, zufällig gewählte Farbe.  
Am Schluss geben Sie an, wie viele Schritte im Durchschnitt pro Versuch benötigt wurden.  

[/ui-tab]
[/ui-tabs]
