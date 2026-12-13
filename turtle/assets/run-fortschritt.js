(function () {
  "use strict";
  var SCHLUESSEL = "turtle.run.erweiterungen.v1";
  var AUFGABEN_SCHLUESSEL = "turtle.run.aufgaben.v1";

  function kennung(id, inhalt) {
    var hash = 2166136261;
    for (var i = 0; i < inhalt.length; i++) {
      hash = Math.imul(hash ^ inhalt.charCodeAt(i), 16777619);
    }
    return id + ":" + (hash >>> 0).toString(16) + ":" + inhalt.length;
  }
  function lesen() {
    var roh = localStorage.getItem(SCHLUESSEL);
    if (roh === null) return {};
    var stand = JSON.parse(roh);
    if (!stand || typeof stand !== "object" || Array.isArray(stand)) {
      throw new Error("Der gespeicherte Erweiterungsstand ist ungültig.");
    }
    return stand;
  }
  function setzen(id, inhalt, erledigt) {
    var stand = lesen(), key = kennung(id, inhalt);
    if (erledigt) stand[key] = true;
    else delete stand[key];
    localStorage.setItem(SCHLUESSEL, JSON.stringify(stand));
  }
  function anzahl(stand, item) {
    return item.erweiterungen.filter(function (inhalt) {
      return stand[kennung(item.id, inhalt)] === true;
    }).length;
  }
  function aufgabenLesen() {
    var roh = localStorage.getItem(AUFGABEN_SCHLUESSEL);
    if (roh === null) return {};
    var stand = JSON.parse(roh);
    if (!stand || typeof stand !== "object" || Array.isArray(stand)) {
      throw new Error("Der gespeicherte Aufgabenstand ist ungültig.");
    }
    return stand;
  }
  function aufgabeSetzen(id, erledigt) {
    var stand = aufgabenLesen();
    if (erledigt) stand[id] = true;
    else delete stand[id];
    localStorage.setItem(AUFGABEN_SCHLUESSEL, JSON.stringify(stand));
  }
  window.RunFortschritt = {
    lesen: lesen, setzen: setzen, kennung: kennung, anzahl: anzahl, schluessel: SCHLUESSEL,
    aufgabenLesen: aufgabenLesen, aufgabeSetzen: aufgabeSetzen, aufgabenSchluessel: AUFGABEN_SCHLUESSEL
  };
})();
