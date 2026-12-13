---
title: Randomdots_2
media_order: randomdots_2.png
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
        - Zufall
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![test](randomdots_2.png?resize=600,600 "randomdots_2")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
from random import *
speed()
#penup()
  
while True:
  goto(randint(-200, 200), randint(-200, 200))
  dot(randint(0, 200), (randint(0, 255), randint(0, 255), randint(0, 255), 0.5))
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Verändern Sie den Code so, dass die Punkte nur innerhalb eines definierten Kreises gezeichnet werden.
2. Lassen Sie die Punkte langsamer erscheinen, indem Sie eine kurze Pause zwischen den Iterationen einbauen (z.B. mit `time.sleep()`).
3. Wählen Sie eine begrenzte Anzahl an Farben und lassen Sie die Punkte diese Farben abwechselnd verwenden.
[/ui-tab]
[/ui-tabs]
