---
title: Gedächtnistrainer
media_order: 'gedaechtnistrainer.png,gedaechtnistrainer_e1.png,gedaechtnistrainer_e2.png'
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
Schreiben Sie ein Programm, das zunächst 10 Zufallszahlen zwischen 1 und 100 ausgibt (und abspeichert).
Der Benutzer soll diese Zahlen auswendig lernen. Danach kann er sich testen, indem er jede Zahl (in der richtigen Reihenfolge) eingibt.
Das Programm merkt sich diese eingegebenen Zahlen, zählt dabei die richtigen Antworten und gibt eine detaillierte Auskunft darüber, welche Zahlen korrekt wiedergegeben wurden und welche nicht.  

Erster Teil:
* Lassen Sie zehn Zahlen ausgeben und sich merken. 
* Sobald der Benutzer bereit ist, drückt er Enter.  
Daraufhin gibt der Computer 100 leere Zeilen aus, so dass die Zahlen nicht mehr sichtbar sind.

[center]![gedaechtnistrainer](gedaechtnistrainer.png?resize=600,600 "gedaechtnistrainer")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from random import randint

print("Merke Dir folgende Zahlen:")
print("(Beachte auch die Reihenfolge)")
print("")

zahlenfolge = []
for i in range(10):
  zahl = randint(1, 100)
  print(zahl)
  zahlenfolge.append(zahl)

print("")
a = input("Gelernt? Drücke Enter.")

for i in range(100):
  print("")
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
Zweiter Teil:
* Fragen Sie zehnmal ab und merken Sie sich die Antworten 

[center]![gedaechtnistrainer_e1](gedaechtnistrainer_e1.png?resize=600,600 "gedaechtnistrainer_e1")[/center]  

Dritter Teil:
* Vergleichen Sie die Antworten mit den eingangs ausgegebenen Zahlen.  
Geben Sie zu jeder Zahl (und Antwort) eine Rückmeldung. 
* Zählen Sie auch die Anzahl richtiger Antworten und geben Sie diese am Schluss aus. 

[center]![gedaechtnistrainer_e2](gedaechtnistrainer_e2.png?resize=600,600 "gedaechtnistrainer_e2")[/center]
[/ui-tab]
[/ui-tabs]
