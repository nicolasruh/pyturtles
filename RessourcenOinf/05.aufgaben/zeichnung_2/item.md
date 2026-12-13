---
title: Zeichnung_2
media_order: zeichnung_2.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '1'
    tag:
        - Befehle
        - Farben
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![test](zeichnung_2.png?resize=600,600 "zeichnung_2")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
 
penup()

fillcolor("red") 
begin_fill()
forward(100)
left(90)
forward(100)
left(90)
forward(100)
left(90)
forward(100)
left(90)
end_fill()
 
fillcolor("white")
goto(10,35)
begin_fill()
forward(25)
right(90)
forward(25)
left(90)
forward(30)
left(90)
forward(25)
right(90)
forward(25)
left(90)
forward(30)
left(90)
forward(25)
right(90)
forward(25)
left(90)
forward(30)
left(90)
end_fill()
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Experimentieren Sie mit verschiedenen Füllfarben, um ein farbenfroheres Bild zu erstellen.
2. Verwenden Sie `begin_fill()` und `end_fill()` für mehrere kleinere Formen, um ein Mosaikmuster zu erzeugen.
3. Erstellen Sie eine Funktion, die ein Quadrat mit zufälliger Füllfarbe zeichnet, und verwenden Sie sie, um ein buntes Gitter zu zeichnen.
[/ui-tab]

[ui-tab title="MuLö"]
[prism classes="language-python line-numbers"]
from turtle import *
 
penup()
 
fillcolor("gold")
begin_fill()
forward(100)
left(90)
forward(20)
left(90)
forward(100)
left(90)
forward(20)
left(90)
end_fill()
 
goto(0,20)
fillcolor("red")
begin_fill()
forward(100)
left(90)
forward(20)
left(90)
forward(100)
left(90)
forward(20)
left(90)
end_fill()

goto(0,40)
fillcolor("black")
begin_fill()
forward(100)
left(90)
forward(20)
left(90)
forward(100)
left(90)
forward(20)
left(90)
end_fill()
[/prism]
[/ui-tab]
[/ui-tabs]
