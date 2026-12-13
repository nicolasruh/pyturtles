---
title: Treppe
media_order: 'treppe.png,treppe_e1.png,treppe_e2.png'
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '1'
    tag:
        - Befehle
        - Schleifen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![treppe](treppe.png?resize=600,600 "treppe")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
 
pensize(3) 
 
for i in range(8): 
  forward(20) 
  left(90) 
  forward(10) 
  right(90) 
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![treppe_e1](treppe_e1.png?resize=600,600 "treppe_e1")[/center]
[center]![treppe_e2](treppe_e2.png?resize=600,600 "treppe_e2")[/center]
<!---
1. Zeichnen Sie eine geschlossene Form, indem Sie den Winkel zwischen den Stufen ändern, um eine symmetrische Figur zu erzeugen.
2. Ändern Sie die Höhe der Stufen, sodass sie in einem gleichmäßigen Rhythmus steigen und fallen.
3. Passen Sie den Code so an, dass er eine spiralförmige Treppe erzeugt, die sich in die Mitte des Bildschirms bewegt.
-->
[/ui-tab]
[/ui-tabs]
