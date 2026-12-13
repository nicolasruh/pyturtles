(function () {
  "use strict";

  function element(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function anzeigen(box, kurs, optionen) {
    box.textContent = "";
    function verweis(aufgabe, reihe, text, klasse) {
      var link = element(optionen.href ? "a" : "button", klasse, text);
      if (optionen.href) link.href = optionen.href(aufgabe, reihe);
      else {
        link.type = "button";
        link.addEventListener("click", function () { optionen.waehlen(aufgabe); });
      }
      return link;
    }
    kurs.reihen.forEach(function (reihe) {
      var pflicht = reihe.aufgaben.filter(function (a) { return !a.zusatz; });
      var fertig = pflicht.filter(function (a) {
        var e = optionen.erledigt(a);
        return e.g || e.s;
      }).length;
      var sektion = element("section", "tu-ue-einheit" +
        (optionen.aktuell && optionen.aktuell.reiheObj === reihe ? " aktuell" : "") +
        (reihe.weiterfuehrend ? " weiter" : ""));
      var titel = element("h3");
      titel.append(verweis(reihe.aufgaben[0], reihe, reihe.titel, "tu-ue-titel"),
        element("span", "tu-ue-stand", fertig + "/" + pflicht.length));
      sektion.append(titel);
      if (reihe.untertitel) sektion.append(element("p", "tu-ue-unter", reihe.untertitel));
      var balken = element("div", "tu-balken"), fuellung = element("i");
      fuellung.style.width = (pflicht.length ? 100 * fertig / pflicht.length : 0) + "%";
      balken.append(fuellung);
      sektion.append(balken);
      var abschnitt = null, liste = null;
      reihe.aufgaben.forEach(function (aufgabe) {
        if (!liste || (aufgabe.abschnitt && aufgabe.abschnitt !== abschnitt)) {
          abschnitt = aufgabe.abschnitt || abschnitt;
          if (abschnitt) {
            var kopf = element("div", "tu-ue-abschnitt");
            kopf.append(verweis(aufgabe, reihe, abschnitt, "tu-ue-titel"));
            sektion.append(kopf);
          }
          liste = element("ul", "tu-ue-liste");
          sektion.append(liste);
        }
        var e = optionen.erledigt(aufgabe), li = element("li");
        var link = verweis(aufgabe, reihe, undefined, "tu-ue-aufgabe");
        link.append(element("i", (aufgabe.kontrolle ? "k " : "") + (e.g ? "g" : e.s ? "s" : "")),
          (aufgabe.zusatz ? "★ " : "") + aufgabe.titel);
        var art = aufgabe.kontrolle ? "Selbstkontrolle" : window.TurtleKurs.ARTEN[aufgabe.art];
        if (art) link.append(element("em", null, art));
        if (aufgabe === optionen.aktuell) link.setAttribute("aria-current", "true");
        link.setAttribute("aria-label", aufgabe.titel + (e.g ? ", automatisch geprüft" : e.s ? ", selbst abgehakt" : ", offen"));
        li.append(link);
        liste.append(li);
      });
      box.append(sektion);
    });
  }
  window.TurtleKursUebersicht = { anzeigen: anzeigen };
})();
