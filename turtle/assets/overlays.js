(function () {
  "use strict";

  var eingebettet = document.body.classList.contains("run-einbettung") && window.parent !== window;
  var ziel = document;
  var panel = document.getElementById("doku");
  var dialoge = Array.from(document.querySelectorAll("dialog"));
  var gast = null;
  if (eingebettet) {
    // Shadow DOM keeps editor styles out of the surrounding course page.
    gast = window.parent.document.createElement("div");
    gast.id = "editorOverlays";
    window.parent.document.body.appendChild(gast);
    ziel = gast.attachShadow({ mode: "open" });
    document.querySelectorAll('link[rel="stylesheet"]').forEach(function (link) {
      var kopie = link.cloneNode();
      kopie.href = link.href;
      ziel.appendChild(kopie);
    });
    var stil = document.createElement("style");
    stil.textContent = ":host{color:var(--ink)}.bk-bild{position:fixed}";
    ziel.appendChild(stil);
    ziel.appendChild(panel);
    dialoge.forEach(function (dialog) { ziel.appendChild(dialog); });
    function design() {
      var werte = getComputedStyle(document.documentElement);
      for (var i = 0; i < werte.length; i++) {
        var name = werte[i];
        if (name.indexOf("--") === 0) gast.style.setProperty(name, werte.getPropertyValue(name));
      }
      gast.style.colorScheme = werte.colorScheme;
      gast.style.font = getComputedStyle(document.body).font;
    }
    design();
    var beobachter = new MutationObserver(design);
    beobachter.observe(document.documentElement, { attributes: true });
    var farbschema = matchMedia("(prefers-color-scheme: dark)");
    farbschema.addEventListener("change", design);
    function vollbildOverlays() {
      // Native iframe fullscreen only displays descendants of its own document.
      var vollbild = document.fullscreenElement || document.webkitFullscreenElement;
      (vollbild ? document.body : window.parent.document.body).appendChild(gast);
    }
    ["fullscreenchange", "webkitfullscreenchange"].forEach(function (typ) {
      document.addEventListener(typ, vollbildOverlays);
    });
    window.addEventListener("pagehide", function (event) {
      if (event.persisted) return;
      beobachter.disconnect();
      farbschema.removeEventListener("change", design);
      gast.remove();
    });

    // ARIA ID references cannot cross the iframe/Shadow DOM boundary.
    var beschreibung = document.createElement("span");
    beschreibung.id = "dokuVerweis";
    beschreibung.className = "visuell-versteckt";
    beschreibung.textContent = "Doku als Seitenleiste im Hauptfenster öffnen. Mit Escape schliessen.";
    document.body.appendChild(beschreibung);
    document.querySelectorAll('[aria-controls="doku"]').forEach(function (knopf) {
      knopf.removeAttribute("aria-controls");
      knopf.setAttribute("aria-describedby", beschreibung.id);
    });
  }

  function fokus() {
    var aktiv = eingebettet ? window.parent.document.activeElement : document.activeElement;
    while (aktiv) {
      var naechstes = aktiv.shadowRoot && aktiv.shadowRoot.activeElement;
      if (aktiv === window.frameElement) naechstes = document.activeElement;
      if (!naechstes) break;
      aktiv = naechstes;
    }
    return aktiv;
  }
  function fokusZurueck(element) {
    if (!element || !element.isConnected || !element.getClientRects().length) return;
    var rahmen = element.ownerDocument.defaultView.frameElement;
    if (rahmen) rahmen.focus({ preventScroll: true });
    element.focus({ preventScroll: true });
  }

  window.TurtleOverlays = {
    root: ziel,
    element: function (id) { return document.getElementById(id) || ziel.getElementById(id); },
    fokus: fokus,
    fokusZurueck: fokusZurueck
  };

  dialoge.forEach(function (dialog) {
    var schliesser = dialog.querySelector(".dialog-schliessen, #programmeZu, #uebersichtZu");
    if (!schliesser) {
      schliesser = document.createElement("button");
      schliesser.type = "button";
      dialog.prepend(schliesser);
    }
    schliesser.textContent = "×";
    schliesser.className = "dialog-schliessen";
    schliesser.setAttribute("aria-label", "Schliessen");
    schliesser.title = "Schliessen (Esc)";
    schliesser.addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (event) {
      if (event.target !== dialog) return;
      var r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
  });
  var zu = window.TurtleOverlays.element("dokuZu");
  zu.textContent = "×";
  zu.setAttribute("aria-label", "Doku schliessen");
  zu.classList.add("dialog-schliessen");

  var frageDialog = window.TurtleOverlays.element("rueckfrageDialog");
  var frageForm = window.TurtleOverlays.element("rueckfrageForm");
  var wert = window.TurtleOverlays.element("rueckfrageWert");
  var warteschlange = Promise.resolve();
  frageForm.addEventListener("submit", function (event) {
    if (!wert.required || wert.value.trim()) return;
    event.preventDefault();
    wert.setCustomValidity("Bitte einen Namen eingeben.");
    wert.reportValidity();
  });
  wert.addEventListener("input", function () { wert.setCustomValidity(""); });
  function frage(titel, text, eingabe, ausloeser) {
    var vorher = ausloeser || fokus();
    var antwort = warteschlange.then(function () {
      return new Promise(function (resolve) {
        window.TurtleOverlays.element("rueckfrageTitel").textContent = titel;
        window.TurtleOverlays.element("rueckfrageText").textContent = text;
        window.TurtleOverlays.element("rueckfrageText").hidden = typeof eingabe === "string";
        window.TurtleOverlays.element("rueckfrageLabel").textContent = text;
        window.TurtleOverlays.element("rueckfrageEingabe").hidden = typeof eingabe !== "string";
        wert.required = typeof eingabe === "string";
        wert.value = wert.required ? eingabe : "";
        wert.setCustomValidity("");
        frageDialog.returnValue = "";
        frageDialog.addEventListener("close", function () {
          var ergebnis = frageDialog.returnValue === "ja" ? (wert.required ? wert.value.trim().slice(0, 60) : true) : null;
          fokusZurueck(vorher);
          resolve(ergebnis);
        }, { once: true });
        frageDialog.showModal();
        if (wert.required) { wert.focus(); wert.select(); }
      });
    });
    warteschlange = antwort.then(function () {});
    return antwort;
  }
  window.TurtleOverlays.bestaetigen = function (text, titel, ausloeser) {
    return frage(titel || "Bestätigen", text, null, ausloeser).then(function (antwort) { return antwort === true; });
  };
  window.TurtleOverlays.eingabe = function (text, startwert, ausloeser) {
    return frage("Kopie speichern", text, startwert, ausloeser);
  };
  window.TurtleOverlays.melden = function (text) { return frage("Hinweis", text, null); };
})();
