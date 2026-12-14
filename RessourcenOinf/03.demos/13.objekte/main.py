from turtle import *

tracer(0)

zeichner = Turtle()
zeichner.shape("turtle")
zeichner.color("royalblue")
zeichner.pensize(2)
zeichner.penup()
zeichner.goto(-130, 70)
zeichner.pendown()

spieler = Turtle()
spieler.shape("turtle")
spieler.color("crimson")
spieler.penup()
spieler.goto(80, -100)

folger = Turtle()
folger.shape("turtle")
folger.color("forestgreen")
folger.penup()
folger.goto(100, 100)


def vor():
    spieler.forward(20)


def zurueck():
    spieler.backward(20)


def links():
    spieler.left(30)


def rechts():
    spieler.right(30)


def maus(x, y):
    folger.goto(x, y)


def muster():
    zeichner.forward(120)
    zeichner.right(155)
    update()
    ontimer(muster, 100)


onkey(vor, "Up")
onkey(zurueck, "Down")
onkey(links, "Left")
onkey(rechts, "Right")
# PyTurtles-Erweiterung: Mausbewegungen statt nur Klicks.
onmousemove(maus)
listen()
muster()
