---
title: Zufallsreihenfolge
media_order: 'zufallsreihenfolge.png,zufallsreihenfolge_e2.png,zufallsreihenfolge_e3.png'
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '2'
    tag:
        - Schleifen
        - Listen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
Lassen Sie in zufälliger Reihenfolge an den Orten (0,0), (10,0), (20,0), ..., (100,0) jeweils einen Punkt zeichnen.  
Vorgehen
1. Füllen Sie eine Liste mit den x-Koordinaten dieser Punkte (aufsteigend).
2. Lassen Sie diese Liste in zufällige Reihenfolge setzen (verwenden Sie `shuffle(liste)` aus dem random-Modul).
3. Zeichen Sie die Punkte in der neuen Reihenfolge (gehen Sie dazu die durchmischte Liste durch).
[center]![zufallsreihenfolge](zufallsreihenfolge.png?resize=600,600 "zufallsreihenfolge")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import *
from random import shuffle

listeUnten = []
for i in range(11):
  listeUnten.append(i*10)
  
shuffle(listeUnten)

penup()
hideturtle()
for i in range(11):
  goto(listeUnten[i],0)
  dot(10)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Lassen Sie ebenfalls in zufälliger Reihenfolge auch an den Orten (0,100), (10,100), (20,100), ..., (100,100) jeweils einen Punkt zeichnen. 
2. Verbinden Sie die Punkte in dieser Reihenfolge (erster Punkt unten mit erstem Punkt oben, zweiter Punkt unten mit zweitem Punkt oben, ...) 
3. Falls es zueinander parallele Linien gibt, so lassen Sie diese rot zeichnen.

[center]![zufallsreihenfolge_e2](zufallsreihenfolge_e2.png?resize=600,600 "zufallsreihenfolge_e2")[/center]  

[center]![zufallsreihenfolge_e3](zufallsreihenfolge_e3.png?resize=600,600 "zufallsreihenfolge_e3")[/center]
[/ui-tab]
[/ui-tabs]
