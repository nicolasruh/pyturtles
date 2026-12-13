---
title: Struktogramm_2
media_order: struktogramm_2.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '2'
    tag:
        - Schleifen
        - Variablen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![struktogramm_2](struktogramm_2.png?resize=600,600 "struktogramm_2")[/center]
Lassen Sie den Computer für den Wert n = 7 den im Struktogramm vorgegebenen Algorithmus durchführen.
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
n = 7
summe = 0
zahl = 0
while zahl < n:
  zahl += 1
  summe += zahl
print(summe)

[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Ändern Sie den Code so ab, dass der Algorithmus für alle natürlichen Zahlen n von 10 bis und mit 20 ausgeführt wird.
2. Erstellen Sie eine Methode (Funktion) mit einem passenden Namen, welcher man den Wert für n übergeben kann. Verwenden Sie diese Methode, um die Aufgabe von Erweiterung 1 zu lösen.
3. Passen Sie die Methode so an, dass das Resultat nicht in die Konsole geschrieben wird sondern als Rückgabewert verwendet werden kann. Passen Sie den restlichen Code so an, dass wiederum die Aufgabe von Erweiterung 1 gelöst wird.

[/ui-tab]
[/ui-tabs]