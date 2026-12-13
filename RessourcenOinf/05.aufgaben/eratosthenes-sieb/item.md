---
title: 'Eratosthenes Sieb'
media_order: eratosthenes-sieb_e1.png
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
Bestimmen Sie alle Primzahlen unter 100 mit Hilfe von Eratosthenes Methode.  

Vorgehen:
* Füllen Sie eine Liste mit allen ganzen Zahlen von 0 bis und mit 99 (in dieser Reihenfolge).
* Ersetzen Sie in der Liste ab der 4 jede zweite Zahl durch einen leeren Text.
* Ersetzen Sie in der Liste ab der 6 jede dritte Zahl durch einen leeren Text.  
...
* Ersetzen Sie in der Liste ab der 18 jede neunte Zahl durch einen leeren Text.
* Löschen Sie in der Liste alle leeren Texte.
* Geben Sie die Liste aus (sie enthält neben der 0 und der 1 genau die Primzahlen unter 100).
[center]![eratosthenes-sieb_e1](eratosthenes-sieb_e1.png?resize=600,600 "eratosthenes-sieb_e1")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
liste = []
for i in range(100):
  liste.append(i)
  


for faktor in range(2,10):
  for i in range(2*faktor,100,faktor):
    liste[i] = ""

for item in liste:
  if item == "":
    liste.remove(item)

print(liste)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
Stellen Sie den Prozess auch graphisch dar:
* Schreiben Sie zunächst die ganze Zahlenliste geeignet hin.
* Wird eine Zahl "gelöscht", so überschreiben Sie diese Zahl mit grau.
[/ui-tab]
[/ui-tabs]
