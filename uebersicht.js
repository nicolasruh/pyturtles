(function () {
  "use strict";

  var liste = document.getElementById("aufgabenliste");
  var demos = document.getElementById("demoliste");
  var schwierig = document.getElementById("schwierigkeit");
  var konzept = document.getElementById("konzept");
  var sortierung = document.getElementById("sortierung");
  var filterEntfernen = document.getElementById("filterEntfernen");
  var ladefehler = document.getElementById("ladefehler");
  var keineTreffer = document.getElementById("keine-treffer");
  var daten = null;
  var karten = [];
  var kurs = null;
  var kursSchluessel = "turtle.kurs.turtle-aufgaben/beispiel.v1";
  var bereich = new URLSearchParams(location.search).get("bereich");
  if (["demos", "aufgaben", "kurs"].indexOf(bereich) < 0) {
    bereich = location.hash === "#aufgaben" ? "aufgaben" : "demos";
  }
  document.getElementById("bereich-" + bereich).hidden = false;
  document.querySelector('[data-bereich="' + bereich + '"]').setAttribute("aria-current", "page");

  function zeigeFehler(text) {
    ladefehler.textContent = text;
    ladefehler.hidden = false;
  }

  function unitUrl(item, typ) {
    return "einheit.html?typ=" + encodeURIComponent(typ) + "&slug=" + encodeURIComponent(item.slug);
  }

  function erstelleFortschritt(item) {
    var status = document.createElement("span");
    status.className = "fortschritt";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    status.dataset.id = item.id;
    if (item.id.indexOf("aufgabe-") === 0) {
      try {
        var aufgabeErledigt = window.RunFortschritt.aufgabenLesen()[item.id] === true;
        status.textContent = aufgabeErledigt ? "✓ Umgesetzt" : "";
        status.classList.toggle("voll", aufgabeErledigt);
      } catch (error) {
        status.textContent = "Aufgabenstand nicht verfügbar";
        status.title = error.message;
        zeigeFehler("Der gespeicherte Aufgabenstand konnte nicht gelesen werden: " + error.message);
      }
      return status;
    }
    if (!item.erweiterungen.length) {
      status.textContent = "Keine Erweiterungen";
      return status;
    }
    try {
      var erledigt = window.RunFortschritt.anzahl(window.RunFortschritt.lesen(), item);
      status.textContent = erledigt + " / " + item.erweiterungen.length + " Erweiterungen umgesetzt";
      status.classList.toggle("voll", erledigt === item.erweiterungen.length);
      status.classList.toggle("teilweise", erledigt > 0 && erledigt < item.erweiterungen.length);
    } catch (error) {
      status.textContent = "Fortschritt nicht verfügbar";
      status.title = error.message;
      zeigeFehler("Der gespeicherte Umsetzungsstand konnte nicht gelesen werden: " + error.message);
    }
    return status;
  }

  function aktualisiereFortschritt() {
    Array.from(document.querySelectorAll(".fortschritt[data-id]")).forEach(function (status) {
      var item = daten.demos.concat(daten.aufgaben).find(function (eintrag) {
        return eintrag.id === status.dataset.id;
      });
      if (!item) return;
      var neu = erstelleFortschritt(item);
      status.textContent = neu.textContent;
      status.className = neu.className;
      status.title = neu.title;
    });
  }

  function renderDemos(items) {
    items.forEach(function (item, index) {
      var li = document.createElement("li");
      var link = document.createElement("a");
      link.href = unitUrl(item, "demo");
      link.className = "demolink";
      var inhalt = document.createElement("span");
      inhalt.className = "demo-inhalt";
      var title = document.createElement("strong");
      title.textContent = item.titel + (item.entwurf ? " · Entwurf" : "");
      var beschreibung = document.createElement("span");
      beschreibung.textContent = item.einleitung || "";
      inhalt.append(title, beschreibung);
      link.append(inhalt, erstelleFortschritt(item));
      li.appendChild(link);
      demos.appendChild(li);
    });
  }

  function renderTags(container, item) {
    (item.tags || []).forEach(function (tag) {
      var etikett = document.createElement("a");
      etikett.textContent = tag;
      etikett.href = "?bereich=aufgaben&konzept=" + encodeURIComponent(tag);
      container.appendChild(etikett);
    });
    if (item.entwurf) {
      var entwurf = document.createElement("span");
      entwurf.textContent = "Entwurf";
      container.appendChild(entwurf);
    }
  }

  function renderAufgabe(item) {
    var article = document.createElement("article");
    article.className = "karte";
    article.dataset.titel = item.titel;
    article.dataset.stufe = item.stufe || "";
    article.dataset.konzepte = JSON.stringify(item.tags || []);

    var link = document.createElement("a");
    link.href = unitUrl(item, "aufgabe");
    if (item.bild) {
      var bild = document.createElement("img");
      bild.src = item.bild;
      bild.alt = "Zielbild: " + item.titel;
      bild.loading = "lazy";
      bild.addEventListener("error", function () {
        var fehlerbild = document.createElement("span");
        fehlerbild.className = "bild-platzhalter fehlerbild";
        fehlerbild.textContent = "Vorschaubild nicht verfügbar";
        bild.replaceWith(fehlerbild);
      }, { once: true });
      link.appendChild(bild);
    } else {
      var platzhalter = document.createElement("span");
      platzhalter.className = "bild-platzhalter";
      platzhalter.setAttribute("aria-hidden", "true");
      link.appendChild(platzhalter);
    }

    var kopf = document.createElement("div");
    kopf.className = "kartenkopf";
    var titel = document.createElement("h3");
    titel.textContent = item.titel;
    kopf.appendChild(titel);
    if (item.stufe) {
      var stufe = document.createElement("span");
      stufe.className = "kartenstufe";
      stufe.setAttribute("aria-label", "Stufe " + item.stufe);
      stufe.textContent = "★".repeat(Number(item.stufe));
      stufe.style.visibility = "hidden";
      kopf.appendChild(stufe);
      var stufenlink = document.createElement("a");
      stufenlink.className = "kartenstufe filterlink";
      stufenlink.href = "?bereich=aufgaben&schwierigkeit=" + encodeURIComponent(item.stufe);
      stufenlink.textContent = stufe.textContent;
      stufenlink.setAttribute("aria-label", "Stufe " + item.stufe);
      article.appendChild(stufenlink);
    }
    kopf.appendChild(erstelleFortschritt(item));
    link.appendChild(kopf);

    var tags = document.createElement("p");
    tags.className = "tags kartentags";
    renderTags(tags, item);
    article.appendChild(link);
    article.appendChild(tags);
    return article;
  }

  function fuelleFilter(items) {
    var stufen = Array.from(new Set(items.map(function (item) { return item.stufe; }).filter(Boolean)));
    stufen.sort(function (a, b) { return Number(a) - Number(b); }).forEach(function (stufe) {
      var option = document.createElement("option");
      option.value = stufe;
      option.textContent = "Stufe " + stufe;
      schwierig.appendChild(option);
    });

    var tags = Array.from(new Set(items.reduce(function (alle, item) {
      return alle.concat(item.tags || []);
    }, [])));
    tags.sort(function (a, b) { return a.localeCompare(b, "de"); }).forEach(function (tag) {
      var option = document.createElement("option");
      option.value = tag;
      option.textContent = tag;
      konzept.appendChild(option);
    });
  }

  function aktualisieren() {
    karten.sort(function (a, b) {
      var stufeA = Number(a.dataset.stufe || 0);
      var stufeB = Number(b.dataset.stufe || 0);
      return (sortierung.value === "stufe" ? stufeA - stufeB : 0) ||
        a.dataset.titel.localeCompare(b.dataset.titel, "de");
    });
    var sichtbar = 0;
    karten.forEach(function (karte) {
      var tags = JSON.parse(karte.dataset.konzepte);
      var passt = (!schwierig.value || karte.dataset.stufe === schwierig.value) &&
        (!konzept.value || tags.includes(konzept.value));
      karte.hidden = !passt;
      if (passt) sichtbar++;
      liste.appendChild(karte);
    });
    keineTreffer.hidden = sichtbar !== 0;
    filterEntfernen.disabled = !schwierig.value && !konzept.value;
    var url = new URL(location.href);
    [["schwierigkeit", schwierig.value], ["konzept", konzept.value]].forEach(function (filter) {
      if (filter[1]) url.searchParams.set(filter[0], filter[1]);
      else url.searchParams.delete(filter[0]);
    });
    history.replaceState(null, "", url);
  }

  function kursAufgabeUrl(a, r) {
    return "turtle/?kurs=inhalte/sma&reihe=" + encodeURIComponent(r.id) + "&aufgabe=" + encodeURIComponent(a.id);
  }

  function kursAnzeigen() {
    var stand;
    try {
      var roh = localStorage.getItem(kursSchluessel);
      stand = roh === null ? {} : JSON.parse(roh);
      if (!stand || typeof stand !== "object" || Array.isArray(stand) ||
          (stand.erledigt && (typeof stand.erledigt !== "object" || Array.isArray(stand.erledigt)))) {
        throw new Error("Der gespeicherte Kursstand ist ungültig.");
      }
    } catch (error) {
      zeigeFehler("Der Kursstand konnte nicht gelesen werden: " + error.message);
      return;
    }
    window.TurtleKursUebersicht.anzeigen(document.getElementById("kursuebersicht"), kurs, {
      erledigt: function (a) { return (stand.erledigt || {})[a.id] || {}; },
      href: kursAufgabeUrl
    });
  }

  [schwierig, konzept, sortierung].forEach(function (feld) {
    feld.addEventListener("change", aktualisieren);
  });
  filterEntfernen.addEventListener("click", function () {
    schwierig.value = "";
    konzept.value = "";
    aktualisieren();
  });
  window.addEventListener("storage", function (event) {
    if (daten && (event.key === window.RunFortschritt.schluessel ||
        event.key === window.RunFortschritt.aufgabenSchluessel)) aktualisiereFortschritt();
    if (kurs && event.key === kursSchluessel) kursAnzeigen();
  });

  if (bereich === "kurs") {
    fetch("inhalte/sma/kurs.json").then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    }).then(function (data) {
      var ergebnis = window.TurtleKurs.pruefe(data);
      ergebnis.warnungen.forEach(function (warnung) { console.warn("[kurs]", warnung); });
      kurs = ergebnis.kurs;
      var titel = document.createElement("a");
      titel.className = "tu-ue-titel";
      titel.textContent = kurs.titel;
      titel.href = kursAufgabeUrl(kurs.reihen[0].aufgaben[0], kurs.reihen[0]);
      document.getElementById("kurstitel").replaceChildren(titel);
      kursAnzeigen();
    }).catch(function (error) {
      zeigeFehler("Der Kurs konnte nicht geladen werden: " + error.message);
    });
    return;
  }

  fetch("inhalte/kursdaten.json").then(function (response) {
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
  }).then(function (kursdaten) {
    if (!Array.isArray(kursdaten.demos) || !Array.isArray(kursdaten.aufgaben)) {
      throw new Error("Die Datei hat nicht das erwartete Format.");
    }
    daten = kursdaten;
    renderDemos(daten.demos);
    fuelleFilter(daten.aufgaben);
    var filter = new URLSearchParams(location.search);
    if (Array.from(schwierig.options).some(function (o) { return o.value === filter.get("schwierigkeit"); }))
      schwierig.value = filter.get("schwierigkeit");
    if (Array.from(konzept.options).some(function (o) { return o.value === filter.get("konzept"); }))
      konzept.value = filter.get("konzept");
    karten = daten.aufgaben.map(renderAufgabe);
    aktualisieren();
  }).catch(function (error) {
    zeigeFehler("Die Kursdaten konnten nicht geladen werden: " + error.message);
  });
})();
