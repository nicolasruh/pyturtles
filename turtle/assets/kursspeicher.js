(function (global) {
  "use strict";
  var felder = ["programme", "programmInfo", "erledigt", "vorhersagen", "teile"];

  function kopie(wert) { return JSON.parse(JSON.stringify(wert)); }
  function objekt(wert) { return !!wert && typeof wert === "object" && !Array.isArray(wert); }
  function lesen(roh) {
    var stand = roh === null ? {} : JSON.parse(roh);
    if (!objekt(stand)) throw new Error("Der Kursstand ist ungültig.");
    felder.forEach(function (feld) {
      if (stand[feld] === undefined) stand[feld] = {};
      if (!objekt(stand[feld])) throw new Error("Der Kursstand «" + feld + "» ist ungültig.");
    });
    if (stand.offen === undefined) stand.offen = null;
    if (stand.offen !== null && !objekt(stand.offen)) throw new Error("Die offene Aufgabe ist ungültig.");
    if (stand.zu === undefined) stand.zu = false;
    if (typeof stand.zu !== "boolean") throw new Error("Der Kartenstatus ist ungültig.");
    return stand;
  }
  function gleich(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function zusammenfuehren(basis, lokal, fern) {
    var ergebnis = kopie(fern);
    felder.forEach(function (feld) {
      var ids = new Set(Object.keys(basis[feld]).concat(Object.keys(lokal[feld])));
      ids.forEach(function (id) {
        var alt = basis[feld][id], neu = lokal[feld][id], anderswo = fern[feld][id];
        if (gleich(alt, neu)) return;
        if (feld !== "programmInfo" && !gleich(alt, anderswo) && !gleich(neu, anderswo))
          throw new Error("«" + id + "» wurde gleichzeitig in einem anderen Tab geändert.");
        if (neu === undefined) delete ergebnis[feld][id];
        else ergebnis[feld][id] = kopie(neu);
      });
    });
    ["offen", "zu"].forEach(function (feld) {
      if (!gleich(basis[feld], lokal[feld])) ergebnis[feld] = kopie(lokal[feld]);
    });
    return ergebnis;
  }
  function aktualisieren(ziel, quelle) {
    Object.keys(ziel).forEach(function (k) { if (!(k in quelle)) delete ziel[k]; });
    Object.keys(quelle).forEach(function (k) {
      if (objekt(ziel[k]) && objekt(quelle[k])) aktualisieren(ziel[k], quelle[k]);
      else ziel[k] = quelle[k];
    });
  }
  var api = { lesen: lesen, kopie: kopie, zusammenfuehren: zusammenfuehren, aktualisieren: aktualisieren };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else global.TurtleKursSpeicher = api;
})(this);
