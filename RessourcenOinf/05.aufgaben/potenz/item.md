---
title: Potenz
media_order: 'potenz.png,potenz_e1.png,potenz_e3.png'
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
[center]![potenz](potenz.png?resize=600,600 "potenz")[/center]
Erstellen Sie eine Funktion `potenzNE(basis, exponent)`, welche die gewünschte Potenz mit einer Schleife berechnet und danach zurückgibt.  
Sie dürfen voraussetzen, dass der Exponent eine natürliche Zahl ist.

Der Aufruf  
[prism classes="language-python"]  
p = potenzNE(3,4)
print("3 hoch 4 ist "+str(p)+".")
print("")
p = potenzNE(5,3)
print("5 hoch 3 ist "+str(p)+".")
[/prism]
sollte dann die in der Abbildung oben dargestellte Ausgabe liefern.

[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
def potenzNE(basis, exponent):
  potenz = 1
  for i in range(exponent):
    potenz *= basis
  return potenz
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]

[center]![potenz_e1](potenz_e1.png?resize=600,600 "potenz_e1")[/center]
1. Verwenden Sie die Funktion in einer Schleife, um das Resultat in obiger Abbildung zu erhalten. 
2. Sie wissen: 3<sup>0</sup>= 1 und 3<sup>-5</sup> = 1/3<sup>5</sup>.  
Verwenden Sie dieses Wissen, um eine allgemeinere Funktion `potenz()` zu erstellen, welche die Funktion `potenzNE()` nutzt, der man aber auch negative ganzzahlige Exponenten übergeben kann.  
Der Aufruf `print(potenz(2,-3))` sollte den Wert 0.125 in die Konsole schreiben.  
Der Aufruf `print(potenz(2,0))` sollte den Wert 1 in die Konsole schreiben.    
Der Aufruf `print(potenz(2,3))` sollte den Wert 8 in die Konsole schreiben.  
3. Verwenden Sie die eben erstellte Funktion in einer Schleife, um das Resultat in untenstehender Abbildung zu erhalten. 
4. Erstellen Sie eine neue Funktion `exponent(basis, zahl)`, welche den grössten Exponenten zurückgibt, so dass die entsprechende Potenz der angegebenen Basis die übergebene Zahl nicht überschreitet.  
Der Aufruf `print(exponent(2,7))` sollte den Wert 2 in die Konsole schreiben.  
Der Aufruf `print(exponent(3,81))` sollte den Wert 4 in die Konsole schreiben.  
Der Aufruf `print(exponent(5,3))` sollte den Wert 0 in die Konsole schreiben.  
[center]![potenz_e3](potenz_e3.png?resize=600,600 "potenz_e3")[/center]

[/ui-tab]
[/ui-tabs]
