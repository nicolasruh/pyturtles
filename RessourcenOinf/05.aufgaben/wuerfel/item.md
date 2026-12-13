---
title: Würfel
media_order: 'wuerfel.png,wuerfel_e1.png'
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
[center]![wuerfel](wuerfel.png?resize=600,600 "wuerfel")[/center]
Verwenden Sie `fillcolor("green")` und `begin_fill() ...  end_fill()`, um den dazwischen gezeichneten Inhalt mit der gewählten Füllfarbe (hier grün) zu füllen. 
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

[center]![wuerfel_e1](wuerfel_e1.png?resize=600,600 "wuerfel_e1")[/center]
1. Fügen Sie Punkte auf den Flächen hinzu, um den Würfel wie einen Würfel mit Augen zu gestalten.
2. Verwenden Sie nicht parallele Linien, um einen besseren 3D-Effekt zu erhalten.
[/ui-tab]
[/ui-tabs]
