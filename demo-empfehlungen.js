(function (global) {
  "use strict";

  var empfehlungen = {
    stern: { aufgaben: ["stern", "quadrat", "dashdot"], kurs: ["stern-acht", "sterne-schleife", "stern-neun"] },
    schneemann: { aufgaben: ["olympische_ringe", "gesicht", "herz"], kurs: ["schneemann", "gesicht", "es-schneit"] },
    schnecke: { aufgaben: ["kreishelix", "spirale_1", "spirale_2"], kurs: ["schnecke", "spirale", "spiralen"] },
    farbquadrat: { aufgaben: ["faeden_2", "rainbowbenzen", "magische_wand"], kurs: ["farbquadrat", "verlauf", "schachbrett"] },
    fadenbild: { aufgaben: ["faeden_1", "faeden_3", "faeden_4"], kurs: ["quadrate-ordnen", "faecher", "spiralen"] },
    treppe: { aufgaben: ["treppe", "treppe_2", "modulospirale"], kurs: ["treppe-lesen", "treppe-farben", "stufen"] },
    drunkenturtle: { aufgaben: ["randomwalk_in-kreis", "randomdots_1", "blitz"], kurs: ["zufallsweg", "zufallsbilder", "es-schneit"] },
    sternenhimmel: { aufgaben: ["blume_2", "gatter", "inputpoly"], kurs: ["sternenhimmel", "vieleck", "garten"] },
    polygone: { aufgaben: ["inputpoly", "gatter", "blume_2"], kurs: ["drei-vielecke", "quadrat-seite", "vieleck"] },
    farblisten: { aufgaben: ["rainbowbenzen", "spiralblume_11", "zufallsreihenfolge"], kurs: ["farbliste", "regenbogen", "groessen"] },
    zahlenraten: { aufgaben: ["additionstrainer", "rechentrainer", "nim-spiel"], kurs: ["tasten", "zeichenmaschine", "snake-steuern"],
      hinweis: "Diese Kursübungen behandeln Tastensteuerung; Texteingaben sind dort kein eigenes Thema." },
    "sternenhimmel-ohne-uebergabewerte": { aufgaben: ["blume_2", "gatter", "inputpoly"], kurs: ["sternenhimmel", "reihenfolge", "garten"] }
  };
  var konzepte = {
    stern: ["befehle", "schleifen", "farben"],
    schneemann: ["befehle", "farben"],
    schnecke: ["variablen", "schleifen", "farben"],
    farbquadrat: ["schleifen", "farben", "modulo"],
    fadenbild: ["schleifen", "variablen"],
    treppe: ["schleifen", "verzweigungen", "modulo"],
    drunkenturtle: ["zufall", "schleifen"],
    sternenhimmel: ["funktionen", "zufall"],
    polygone: ["funktionen", "variablen", "schleifen"],
    farblisten: ["listen", "farben", "schleifen"],
    zahlenraten: ["eingaben", "zufall", "verzweigungen", "schleifen"],
    "sternenhimmel-ohne-uebergabewerte": ["funktionen", "zufall"]
  };
  Object.keys(empfehlungen).forEach(function (id) { empfehlungen[id].konzepte = konzepte[id]; });

  if (typeof window !== "undefined") window.RunDemoEmpfehlungen = empfehlungen;
  if (typeof module !== "undefined" && module.exports) module.exports = empfehlungen;
})();
