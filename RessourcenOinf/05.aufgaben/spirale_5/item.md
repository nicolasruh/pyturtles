---
title: Spirale_5
media_order: spirale_5.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '2'
    tag:
        - Schleifen
        - Befehle
        - Variablen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![spirale_5](spirale_5.png?resize=600,600 "spirale_5")[/center]
Vorgehen:
1. Überlegen Sie sich, wie drei letzten, dicken dunkelgrünen Linien (links unten im Bild) gezeichnet werden: Starten Sie in der Mitte, zeichnen Sie die erste dieser Linien, gehen Sie dann zurück zur Mitte, ...
2. Erstellen Sie (noch ohne Schleife) einen Code, der diese drei Linien zeichnet.
3. Wie ändern sich die Parameter der Befehle (wenn überhaupt)?
4. Packen Sie alles in eine Schleife.
5. Wählen Sie die Startwerte und Anzahl Iterationen geeignet. 
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 

pensize(5)
speed(0)
g = 255

for i in range(60):
  color((0,g,0))
  g = g - 3
  pensize(10)
  left(10*i) 
  penup()
  forward(i*2)
  right(65)
  pendown()
  forward(100)
  pensize(2)
  home()
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![spirale_5_e1](spirale_5_e1.png?resize=600,600 "spirale_5_e1")[/center]
[/ui-tab]
[/ui-tabs]
