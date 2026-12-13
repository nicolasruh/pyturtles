---
title: Spiralblume_11
media_order: Spiralblume_11.png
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
        - Zufall
        - Listen
        - Funktionen
        - Instanzen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![test](Spiralblume_11.png?resize=600,600 "spiralblume")[/center]
[/ui-tab]
[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
import turtle
import random

def main():
    tList = []
    head = 0
    numTurtles = 10
    for i in range(numTurtles):
        nt = turtle.Turtle()   # Make a new turtle, initialize values
        nt.setheading(head)
        nt.pensize(2)
        nt.color(random.randrange(256),random.randrange(256),random.randrange(256))
        nt.speed(10)
        nt.tracer(30,0)
        tList.append(nt)       # Add the new turtle to the list
        head = head + 360/numTurtles

    for i in range(100):
        moveTurtles(tList,14,i)

def moveTurtles(turtleList,dist,angle):
    for turtle in turtleList:   # Make every turtle on the list do the same actions.
        turtle.forward(dist)
        turtle.right(angle)

main()

[/prism]
[/ui-tab]
[ui-tab title="Erweiterungen"]

[/ui-tab]
[/ui-tabs]