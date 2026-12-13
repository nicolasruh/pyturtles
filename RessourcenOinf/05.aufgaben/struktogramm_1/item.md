---
title: Struktogramm_1
media_order: struktogramm_1.png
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
[center]![struktogramm_1](struktogramm_1.png?resize=600,600 "struktogramm_1")[/center]
Lassen Sie den Computer für die Startwerte a = 14 und b = 4 den im Struktogramm vorgegebenen Algorithmus durchführen.
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
a = 14
b = 4
c = 0
while a >= b:
  a -= b
  c += 1
print(c)
print(a)

[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
1. Ändern Sie den Code so ab, dass der Algorithmus für alle natürlichen Zahlen a von 1 bis und mit 20 jedesmal mit b = 4 ausgeführt wird.
2. Erstellen Sie eine Methode (Funktion) mit einem passenden Namen, welcher man die Werte für a und b übergeben kann. Verwenden Sie diese Methode, um die Aufgabe von Erweiterung 1 zu lösen.

[/ui-tab]
[/ui-tabs]