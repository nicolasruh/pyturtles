---
title: Brille
media_order: 'brille.png,brille_e1.png'
summary:
    enabled: '1'
    size: 1
taxonomy:
    category:
        - '1'
    tag:
        - Befehle
---

[ui-tabs position="top-left" active="0" theme="lite"]
[ui-tab title="Aufgabe"]
[center]![brille](brille.png?resize=600,600 "brille")[/center]
Hinweis: Benutzen Sie `circle(-30,60)`, um den ersten 60°-Kreisbogen im Uhrzeigersinn zu zeichnen. 
[/ui-tab]

[ui-tab title="Musterlösung"]
[prism classes="language-python line-numbers"]
from turtle import * 
pensize(3)
left(90)
circle(-30,60)
forward(40)
right(120)
circle(30,540)
circle(-10,180)
circle(30,540)
left(120)
forward(40)
circle(30,60)
[/prism]
[/ui-tab]

[ui-tab title="Erweiterungen"]
[center]![brille_e1](brille_e1.png?resize=600,600 "brille_e1")[/center]
<!---
1. Erstellen Sie eine symmetrische Version des Bildes, indem Sie Spiegelungen hinzufügen.
2. Fügen Sie weitere Kreisbögen hinzu, um das Bild komplexer zu gestalten.
3. Experimentieren Sie mit verschiedenen Winkeln und Bogenlängen für die Kreisbögen, um neue Formen zu erzeugen.
-->
[/ui-tab]
[/ui-tabs]
