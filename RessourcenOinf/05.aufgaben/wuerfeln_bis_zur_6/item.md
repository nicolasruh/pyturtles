---
title: 'Würfeln bis zur 6'
media_order: 'wuerfeln_bis_zur_6.png,wuerfeln_bis_zur_6_e1.png'
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '1'
    tag:
        - Schleifen
        - Befehle
        - Variablen
        - Zufall
published: true
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![wuerfeln_bis_zur_6](wuerfeln_bis_zur_6.png?resize=600,600 "wuerfeln_bis_zur_6")[/center]
Erstellen Sie ein Programm, das solange eine ganze Zufallszahl aus {1, 2, 3, 4, 5, 6} bestimmt ("würfelt"), bis das erste Mal eine 6 kommt.  
Lassen Sie die Turtle während des Würfelns einen Punkt für jeden Wurf zeichnen.  
Am Schluss soll die Anzahl Würfe ausgegeben werden.   

[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 
from random import randint 

speed(0) 
penup() 

anzahlWuerfe = 0 

while(randint(1,6)!=6): 
  dot(5) 
  anzahlWuerfe += 1 
  forward(10) 

dot(5) 
anzahlWuerfe += 1 

print(anzahlWuerfe) 
hideturtle() 
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![wuerfeln_bis_zur_6](wuerfeln_bis_zur_6_e1.png?resize=600,600 "wuerfeln_bis_zur_6_e1")[/center]
Lassen Sie den Versuch 20 Mal durchführen.  
Beginnen Sie dabei für jede Durchführung eine neue Zeile.  
Am Schluss geben Sie an, wie viele Würfe im Durchschnitt pro Versuch benötigt wurden. 

[/ui-tab]
[/ui-tabs]
