---
title: Additionstrainer
media_order: additionstrainer.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '3'
    tag:
        - Schleifen
        - Verzweigungen
        - Text
        - Eingaben
        - Zufall
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
Lassen Sie 5 zufällige Zahlen ausgeben und verlangen Sie vom Nutzer die Eingabe der Summe dieser Zahlen.  
Prüfen Sie anschliessend die Nutzereingabe und geben Sie eine passende Rückmeldung. 
[center]![additionstrainer](additionstrainer.png?resize=600,600 "additionstrainer")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from random import randint
 
summe = 0
for i in range(5): 
  zahl = randint(1, 10) 
  summe = summe + zahl
  print(zahl)
    
antwort = input("Summiere obige Zahlen:")
if(int(antwort) == summe):
  print "richtig"
else:
  print "falsch:", str(summe)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Die Anzahl der ausgegebenen Zahlen soll ebenfalls zufällig gewählt werden (z.B. 3 bis max. 8 Zahlen).
2. Lassen Sie anstelle der Summe das Produkt / den größten Wert / den Mittelwert berechnen.
3. Lassen Sie auch die Aufgabenstellung (Summe/Produkt/Maximum/Mittelwert) zufällig sein.

[/ui-tab]
[/ui-tabs]
