---
title: Struktogramm_3
media_order: struktogramm_3.png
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
[center]![struktogramm_3](struktogramm_3.png?resize=600,600 "struktogramm_3")[/center]
Lassen Sie den Computer für den Wert n = 9 den im Struktogramm vorgegebenen Algorithmus durchführen.  
Achtung: Es gibt in Python keine fussgesteuerte While-Schleife, Sie müssen also den Algorithmus etwas anpassen. 
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
n = 9
zahl = 0
quadrat = -1
while quadrat < n:
  zahl += 1
  quadrat = zahl * zahl
print(zahl)

[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Ändern Sie den Code so ab, dass der Algorithmus für alle natürlichen Zahlen n von 10 bis und mit 20 ausgeführt wird.
2. Erstellen Sie eine Methode (Funktion) mit einem passenden Namen, welcher man den Wert für n übergeben kann. Verwenden Sie diese Methode, um die Aufgabe von Erweiterung 1 zu lösen.
3. Passen Sie die Methode so an, dass das Resultat nicht in die Konsole geschrieben wird sondern als Rückgabewert verwendet werden kann. Passen Sie den restlichen Code so an, dass wiederum die Aufgabe von Erweiterung 1 gelöst wird.

[/ui-tab]
[/ui-tabs]