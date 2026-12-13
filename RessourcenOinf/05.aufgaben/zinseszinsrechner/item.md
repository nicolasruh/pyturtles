---
title: Zinseszinsrechner
media_order: 'zinseszinsrechner.png,zinseszinsrechner_e1.png,zinseszinsrechner_e2.png'
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '2'
    tag:
        - Schleifen
        - Verzweigungen
        - Text
        - Eingaben
published: true
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
Lassen Sie vom Nutzer das Anfangskapital, den Jahreszinssatz und die Laufzeit in Jahren eingeben.   
Geben Sie dann aus, wie sich das Kapital über die Zeit einwickelt.
[center]![zinseszinsrechner](zinseszinsrechner.png?resize=600,600 "zinseszinsrechner")[/center]
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
print("")
k = float(input("Anfangskapital:     "))
p = float(input("Jahreszinssatz:     "))
t = int(input("Laufzeit in Jahren: "))


for i in range(1,t+1):
  k = k*(1+p/100)
  print("Kapital nach "+str(i)+" J.: "+str(round(k,2)))

[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
Lassen Sie zusätzlich eingeben:
1. Die Kontokosten pro Jahr absolut (d.h. in Franken)
2. Die Kontokosten pro Jahr relativ (als Prozentsatz)

Wird beides angegeben, so wird zuerst der Protzentsatz abgezogen und danach noch der Absolutwert.

Stellen Sie die Entwicklung zudem auch grafisch dar.

[center]![zinseszinsrechner_e1](zinseszinsrechner_e1.png?resize=600,600 "zinseszinsrechner_e1")[/center]
[center]![zinseszinsrechner_e2](zinseszinsrechner_e2.png?resize=600,600 "zinseszinsrechner_e2")[/center]
[/ui-tab]
[/ui-tabs]
