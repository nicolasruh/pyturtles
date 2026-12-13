---
title: Zeichnung_9
media_order: zeichnung_9.png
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
[center]![test](zeichnung_9.png?resize=600,600 "zeichnung_9")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 
pensize(1) 
 
fillcolor("red")
begin_fill()
right(90)
forward(100)
right(90)
forward(100)
right(90)
forward(100)
right(90)
forward(100)
end_fill()
 
fillcolor("blue")
begin_fill()
right(90)
forward(100)
left(120)
forward(60)
left(60)
forward(100)
left(120)
forward(60)
end_fill()
 
fillcolor("green")
begin_fill()
right(30)
forward(100)
right(150)
forward(60)
right(30)
forward(100)
right(150)
forward(60)
end_fill()
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Fügen Sie weitere Punkte auf den Flächen hinzu, um den Würfel wie einen Würfel mit Augen zu gestalten.
2. Ändern Sie die Farben der Flächen, um unterschiedliche Farbkombinationen zu testen.
3. Erhöhen Sie die Linienstärke und experimentieren Sie mit unterschiedlichen Stiftgrößen für den Würfel.
[/ui-tab]

[ui-tab title="MuLö Vertiefung"]
[prism classes="language-python line-numbers"]
from turtle import * 
speed()
pensize(1) 
 
fillcolor("red")
begin_fill()
right(90)
forward(100)
right(90)
forward(100)
right(90)
forward(100)
right(90)
forward(100)
end_fill()
 
fillcolor("blue")
begin_fill()
right(90)
forward(100)
left(120)
forward(60)
left(60)
forward(100)
left(120)
forward(60)
end_fill()
 
fillcolor("green")
begin_fill()
right(30)
forward(100)
right(150)
forward(60)
right(30)
forward(100)
right(150)
forward(60)
end_fill()
 
penup()
goto(-25,-25)
dot(20)
goto(-75,-25)
dot(20)
goto(-25,-75)
dot(20)
goto(-75,-75)
dot(20)
 
right(200)
goto(-60,10)
dot(10)
forward(2)
dot(12)
forward(2)
dot(13)
forward(2)
dot(12)
forward(2)
dot(10)
 
goto(5,20)
dot(10)
forward(2)
dot(12)
forward(2)
dot(13)
forward(2)
dot(12)
forward(2)
dot(10)
 
left(60)
goto(25,-40)
dot(10)
forward(2)
dot(12)
forward(2)
dot(13)
forward(2)
dot(12)
forward(2)
dot(10)
 
goto(100,50)
[/prism]
[/ui-tab]
[/ui-tabs]
