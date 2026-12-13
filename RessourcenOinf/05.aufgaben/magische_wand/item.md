---
title: 'Magische Wand'
media_order: 'magische_wand.png,magische_wand_e2_v4.png,magische_wand_e2_v3.png,magische_wand_e2_v2.png,magische_wand_e1.png,magische_wand_e2.png,magische_wand_e3.png,magische_wand_e3_v2.png,magische_wand_e4.png'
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
        - Verzweigungen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![magische_wand](magische_wand.png?resize=600,600 "magische_wand")[/center]  
Die Turtle soll links unten starten, sich etwas drehen und danach in 1er-Schritten fortbewegen (insgesamt 1000 Schritte). Immer wenn ihre x-Koordinate grösser 100 ist, wird sie (mit hellgrauer Stiftfarbe) nach ganz links bewegt.  

Hinweis: Die aktuelle x-Koordinate der Turtle erhält man mit `xcor()`.

[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 

pensize(2) 
left(15) 

color("blue") 

for i in range(1000): 
  forward(1) 
  if xcor()>100: 
    color("lightgray") 
    setx(0) # Alternativen: goto(0,ycor()) oder Rechtsdrehung, rueckwaerts (100 Einheiten), Linksdrehung
    color("blue")

[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![magische_wand_e1](magische_wand_e1.png?resize=600,600 "magische_wand_e1")[/center]  

1. Zusätzlich soll die Turtle nach unten gesetzt werden (wiederum mit hellgrauer Stiftfarbe), sobald die y-Koordinate grösser als 100 ist. 
2. Lassen Sie zu Beginn mit roter Farbe ein passendes Quadrat zeichnen, dessen Seiten die Grenzen repräsentieren. 
3. Verwenden Sie einen zufälligen Startwinkel. 

[center]![magische_wand_e2](magische_wand_e2_v4.png?resize=600,600 "magische_wand_e2")[/center]

4. Drehen Sie die Turtle nach jedem Schritt um einen zufälligen kleinen Winkel.
5. Es kann jetzt passieren, dass die Turtle auch links oder unten im Quadrat "anschlägt"; sie soll auch dann (wiederum mit hellgrauer Stiftfarbe) auf die andere Seite gesetzt werden.   

[center]![magische_wand_e3](magische_wand_e3_v2.png?resize=600,600 "magische_wand_e3")[/center]

6. Lassen Sie zu Beginn die Turtle irgendwo in der unteren Hälfte des Quadrates einen Kreis zeichnen.
7. Sobald die Turtle in den Kreis eindringt (d.h. ihr Abstand zum Zentrum des Kreises kleiner als der Radius ist), soll sie an einen beliebigen Punkt in der oberen Hälfte des Quadrates versetzt werden.
8. Variante: Der Kreis soll auf der genau gegenüberliegenden Seite verlassen werden.


[center]![magische_wand_e4](magische_wand_e4.png?resize=600,600 "magische_wand_e4")[/center]

9. Erstellen Sie einen zweiten, gleich grossen Kreis. Lassen Sie die Turtle nach dem Eindringen in den einen Kreis den anderen Kreis an exakt gleicher Stelle wieder verlassen.
[/ui-tab]
[/ui-tabs]
