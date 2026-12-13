---
title: Struktogramm_4
media_order: struktogramm_4.png
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '2'
    tag:
        - Schleifen
        - Verzweigungen
        - Variablen
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![struktogramm_4](struktogramm_4.png?resize=600,600 "struktogramm_4")[/center]
Lassen Sie den Computer für die Startwerte a = 18 und b = 30 den im Struktogramm vorgegebenen Algorithmus durchführen.
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
a = 18
b = 30
while a > 0 and b > 0:
  if a > b:
    a = a-b
  else:
    b = b-a
if b == 0:
  print(a)
else:
  print(b)

[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Ändern Sie den Code so ab, dass der Algorithmus für alle natürlichen Zahlen a von 10 bis und mit 20 jedesmal mit b = 6 ausgeführt wird.
2. Erstellen Sie eine Methode (Funktion) mit einem passenden Namen, welcher man die Werte für a und b übergeben kann. Verwenden Sie diese Methode, um die Aufgabe von Erweiterung 1 zu lösen.
3. Passen Sie die Methode so an, dass das Resultat nicht in die Konsole geschrieben wird sondern als Rückgabewert verwendet werden kann. Passen Sie den restlichen Code so an, dass wiederum die Aufgabe von Erweiterung 1 gelöst wird.

[/ui-tab]
[/ui-tabs]