---
title: Treppe_2
media_order: 'treppe_2.png,treppe_2_e1.png'
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '2'
    tag:
        - Schleifen
        - Befehle
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![treppe_2](treppe_2.png?resize=600,600 "treppe_2")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
 
pensize(3) 
 
for i in range(5): 
  forward(10 * i + 10) 
  left(90) 
  forward(10 * i + 10) 
  right(90)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![treppe_2_e1](treppe_2_e1.png?resize=600,600 "treppe_2_e1")[/center]
<!---
1. Erweitern Sie den Code, sodass die Treppe immer größer wird und eine spiralförmige Struktur entsteht.
2. Lassen Sie die Treppe in einem Zickzack-Muster verlaufen, indem Sie die Richtungen abwechselnd anpassen.
3. Passen Sie die Treppenhöhe an, sodass sie zufällig variiert und ein unregelmäßiges Muster entsteht.
-->
[/ui-tab]
[/ui-tabs]
