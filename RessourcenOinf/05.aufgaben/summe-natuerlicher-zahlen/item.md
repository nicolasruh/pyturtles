---
title: 'Summe natürlicher Zahlen'
media_order: 'summe_natuerlicher_zahlen.png,summe_natuerlicher_zahlen_e1.png'
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '2'
    tag:
        - Schleifen
        - Funktionen
        - Rückgabewerte
published: true
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![summe_natuerlicher_zahlen](summe_natuerlicher_zahlen.png?resize=600,600 "summe_natuerlicher_zahlen")[/center]
Erstellen Sie eine Funktion `summe1BisN(n)`, welche die Summe der Zahlen 1, 2, 3, ..., n berechnet und zurückgibt. 

Der Aufruf  
[prism classes="language-python"]  
s = summe1BisN(10)
print("Die Summe der natürlichen Zahlen bis 10 beträgt "+str(s)+".")
print("")
s = summe1BisN(1000)
print("Die Summe der natürlichen Zahlen bis 1000 beträgt "+str(s)+".")
[/prism]
sollte dann die abgebildete Ausgabe liefern.

[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
def summe1BisN(n):
  summe = 0
  for i in range(1,n+1):
    summe += i
  return summe

print(summe1BisN(10))
[/prism]

Hinweis: Setzt man in Zeile 2 `summe = n`, so kann man in der Schleife als Obergrenze direkt n nehmen.
[/ui-tab]

[ui-tab title="Erweiterungen"]

[center]![summe_natuerlicher_zahlen_e1](summe_natuerlicher_zahlen_e1.png?resize=600,600 "summe_natuerlicher_zahlen_e1")[/center]
1. Verwenden Sie die Funktion in einer Schleife, um das Resultat in obiger Abbildung zu erhalten. 
2. Sie wissen: Die Summe aller natürlichen Zahlen von 34 bis und mit 53 ist die Summe aller natürlichen Zahlen bis und mit 53 abzüglich der Summe der natürlichen Zahlen bis und mit 33.  
Verwenden Sie dieses Wissen, um eine (etwas umständliche) Funktion `summeMBisN()` zu erstellen, welche die Funktion `summe1BisN()` nutzt.  
Der Aufruf `print(summeMBisN(12,14))` sollte den Wert 39 in die Konsole schreiben.  
3. Erstellen Sie eine Funktion `summeUngeraderZahlenbisN()` mit passender Ausgabe.  
Nutzen Sie diese wie in Erweiterung 1 in einer Schleife, um diese Summe für die Grenzen 1, 3, 5, ... 9 auszugeben. Was fällt auf?
[/ui-tab]
[/ui-tabs]
