---
title: Gesicht
media_order: gesicht.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '1'
    tag:
        - Befehle
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![Aufgabe](gesicht.png?resize=600,600 "Aufgabe")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *

pensize(2)
speed(0)
dot(20)  # Nase, markiert auch die Position 0 | 0 (=home)
penup()

# linkes Auge
goto(-70, 30)
pendown()
circle(50)
penup()
left(80)
forward(30)
dot(60)

# rechtes Auge
home()
goto(70, 30)
pendown()
circle(50)
penup()
left(105)
forward(30)
dot(60)

# Oberlippe
home()
goto(-100, -40)
right(45)
pendown()
circle(140, 90)
penup()

# Unterlippe
home()
goto(-100, -40)
right(55)
pendown()
circle(120, 110)
penup()

# Augenbrauen
pensize(4)
home()
goto(20, 130)
left(25)
pendown()
forward(100)
penup()

home()
goto(-20, 130)
left(155)
pendown()
forward(100)
penup()

home()
[/prism]
[/ui-tab]

[ui-tab title="Vertiefung"]
1. Wie wäre es mit farbigen Pupillen?
2. Können Sie ein grumpy face daraus machen?
[/ui-tab]
[/ui-tabs]
