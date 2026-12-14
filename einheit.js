(function () {
  "use strict";

  var params = new URLSearchParams(location.search);
  var typ = params.get("typ");
  var slug = params.get("slug");
  var istDemo = typ === "demo";
  var abschnitte = document.getElementById("infobereich");
  var ladefehler = document.getElementById("ladefehler");
  var aktivesItem = null;
  var aufgabeCheckbox = null;

  function fehler(text) {
    ladefehler.textContent = text;
    ladefehler.hidden = false;
  }

  function einheitUrl(item, art) {
    return "einheit.html?typ=" + encodeURIComponent(art) + "&slug=" + encodeURIComponent(item.slug);
  }

  function textElement(tag, text, klasse) {
    var element = document.createElement(tag);
    if (klasse) element.className = klasse;
    element.textContent = text;
    return element;
  }

  function setzeHtml(container, html) {
    container.innerHTML = html || "";
  }

  function fortschritt(item) {
    var stand = window.RunFortschritt.lesen();
    return window.RunFortschritt.anzahl(stand, item);
  }

  function erweiterungen(item) {
    var details = document.createElement("details");
    var summary = document.createElement("summary");
    summary.className = "erweiterungen-kopf";
    summary.appendChild(textElement("span", "Erweiterungen"));
    if (istDemo) {
      var stand = textElement("span", "", "fortschritt");
      stand.id = "erweiterungsstand";
      stand.setAttribute("role", "status");
      stand.setAttribute("aria-live", "polite");
      summary.appendChild(stand);
    }
    details.appendChild(summary);
    var liste = document.createElement("ol");
    liste.className = "erweiterungsliste";

    item.erweiterungen.forEach(function (inhalt, index) {
      var eintrag = document.createElement("li");
      eintrag.className = "erweiterung";
      var text = document.createElement("div");
      text.className = "erweiterungstext";
      setzeHtml(text, inhalt);
      var zeile = document.createElement("div");
      zeile.className = "erweiterungszeile";
      zeile.appendChild(text);
      if (istDemo) {
        var label = document.createElement("label");
        label.className = "erledigt";
        var checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.setAttribute("aria-label", "Erweiterung " + (index + 1) + " umgesetzt");
        try {
          checkbox.checked = window.RunFortschritt.lesen()[
            window.RunFortschritt.kennung(item.id, inhalt)
          ] === true;
        } catch (error) {
          fehler("Der Umsetzungsstand konnte nicht gelesen werden: " + error.message);
        }
        checkbox.addEventListener("change", function () {
          var neu = checkbox.checked;
          try {
            window.RunFortschritt.setzen(item.id, inhalt, neu);
            aktualisiereFortschritt(item);
          } catch (error) {
            checkbox.checked = !neu;
            fehler("Der Umsetzungsstand konnte nicht gespeichert werden: " + error.message);
          }
        });
        label.append(checkbox, document.createTextNode(" Umgesetzt"));
        zeile.appendChild(label);
      }
      eintrag.appendChild(zeile);
      liste.appendChild(eintrag);
    });

    details.appendChild(liste);
    abschnitte.appendChild(details);
  }

  function aktualisiereFortschritt(item) {
    var status = document.getElementById("erweiterungsstand");
    if (!status || !item.erweiterungen.length) return;
    try {
      var erledigt = fortschritt(item);
      status.textContent = erledigt + " / " + item.erweiterungen.length + " umgesetzt";
      status.className = "fortschritt " + (erledigt === item.erweiterungen.length ? "voll" : erledigt ? "teilweise" : "");
    } catch (error) {
      fehler("Der Umsetzungsstand konnte nicht gelesen werden: " + error.message);
    }
  }

  function highlight(container) {
    container.querySelectorAll("pre code").forEach(function (code) {
      var mode = CodeMirror.getMode({ indentUnit: 2 }, "python");
      var state = CodeMirror.startState(mode);
      var lines = code.textContent.split("\n");
      code.textContent = "";
      code.classList.add("python-code");
      lines.forEach(function (line, i) {
        if (i) code.appendChild(document.createTextNode("\n"));
        if (!line && mode.blankLine) mode.blankLine(state);
        var stream = new CodeMirror.StringStream(line);
        while (!stream.eol()) {
          var style = mode.token(stream, state);
          var text = stream.current();
          if (style) {
            var span = document.createElement("span");
            span.className = style.split(" ").map(function (name) { return "cm-" + name; }).join(" ");
            span.textContent = text;
            code.appendChild(span);
          } else {
            code.appendChild(document.createTextNode(text));
          }
          stream.start = stream.pos;
        }
      });
    });
  }

  function detailsAbschnitt(titel, html, offen, istLoesung) {
    if (!html) return;
    var details = document.createElement("details");
    details.open = !!offen;
    var summary = textElement("summary", titel);
    if (istLoesung) summary.addEventListener("click", async function (event) {
      if (details.open) return;
      event.preventDefault();
      var editor = document.getElementById("editor").contentWindow;
      if (!editor.TurtleOverlays) { fehler("Der Editor wird noch geladen. Bitte die Musterlösung nochmals öffnen."); return; }
      if (await editor.TurtleOverlays.bestaetigen("Möchten Sie die Musterlösung wirklich ansehen?", "Musterlösung", summary)) details.open = true;
    });
    details.appendChild(summary);
    var inhalt = document.createElement("div");
    inhalt.className = "detailinhalt";
    setzeHtml(inhalt, html);
    if (istLoesung) highlight(inhalt);
    details.appendChild(inhalt);
    abschnitte.appendChild(details);
  }

  function mehrAbschnitt(item) {
    var empfehlung = window.RunDemoEmpfehlungen && window.RunDemoEmpfehlungen[item.slug];
    if (!empfehlung) { fehler("Für diese Demo fehlen die Empfehlungen."); return; }
    var details = document.createElement("details");
    details.appendChild(textElement("summary", "Mehr"));
    var inhalt = document.createElement("div");
    inhalt.className = "detailinhalt empfehlungen";

    function gruppe(titel) {
      var p = document.createElement("p");
      p.appendChild(textElement("strong", titel + ": "));
      inhalt.appendChild(p);
      return p;
    }
    function verweise(p, eintraege, url) {
      eintraege.forEach(function (eintrag, index) {
        if (index) p.appendChild(document.createTextNode(" · "));
        var link = document.createElement("a");
        link.href = url(eintrag);
        link.textContent = eintrag.titel;
        p.appendChild(link);
      });
    }
    var aufgaben = empfehlung.aufgaben.map(function (slug) {
      return window.kursdaten.aufgaben.find(function (aufgabe) { return aufgabe.slug === slug; });
    });
    var aufgabenZeile = gruppe("Ähnliche Aufgaben");
    if (aufgaben.some(function (aufgabe) { return !aufgabe; })) {
      aufgabenZeile.appendChild(document.createTextNode("Die Empfehlungen konnten nicht geladen werden."));
    } else {
      verweise(aufgabenZeile, aufgaben, function (aufgabe) { return einheitUrl(aufgabe, "aufgabe"); });
    }
    var kursZeile = gruppe("Passende Übungen im Kurs");
    kursZeile.appendChild(document.createTextNode("Wird geladen …"));
    var konzepteZeile = gruppe("Benutzte Konzepte");
    var titel = { befehle: "Befehle", schleifen: "Schleifen", variablen: "Variablen", farben: "Farben",
      modulo: "Modulo", verzweigungen: "Verzweigungen", zufall: "Zufall", funktionen: "Funktionen",
      listen: "Listen", eingaben: "Eingaben", objekte: "Mehrere Turtles (Objekte)", ereignisse: "Tasten, Klicks, Timer", animation: "Animation" };
    empfehlung.konzepte.forEach(function (id, index) {
      if (index) konzepteZeile.appendChild(document.createTextNode(" · "));
      var link = textElement("a", titel[id]);
      link.href = "#doku-konzept-" + id;
      link.addEventListener("click", function (event) {
        event.preventDefault();
        var editor = document.getElementById("editor").contentWindow;
        if (editor.TurtleDoku) editor.TurtleDoku.konzept(id, link);
        else fehler("Der Editor wird noch geladen. Bitte den Konzeptlink nochmals öffnen.");
      });
      konzepteZeile.appendChild(link);
    });
    var auswahl = gruppe("Selbst Aufgabe aussuchen");
    var uebersicht = document.createElement("a");
    uebersicht.href = "index.html?bereich=aufgaben";
    uebersicht.textContent = "Zur Aufgabenübersicht";
    auswahl.appendChild(uebersicht);

    details.appendChild(inhalt);
    abschnitte.appendChild(details);

    var geladen = false;
    details.addEventListener("toggle", function () {
      if (!details.open || geladen) return;
      geladen = true;
      fetch("inhalte/sma/kurs.json").then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      }).then(function (kurs) {
        var alle = kurs.reihen.reduce(function (a, reihe) { return a.concat(reihe.aufgaben); }, []);
        var auswahl = empfehlung.kurs.map(function (id) {
          return alle.find(function (aufgabe) { return aufgabe.id === id; });
        });
        if (auswahl.some(function (aufgabe) { return !aufgabe; })) throw new Error("Eine Kursübung wurde nicht gefunden.");
        kursZeile.lastChild.remove();
        verweise(kursZeile, auswahl, function (aufgabe) {
          return "turtle/?kurs=inhalte/sma&aufgabe=" + encodeURIComponent(aufgabe.id);
        });
      }).catch(function (error) {
        kursZeile.lastChild.textContent = "Die Kursübungen konnten nicht geladen werden: " + error.message;
        geladen = false;
      });
    });
  }

  function aufgabenstandAnzeigen(item) {
    if (!aufgabeCheckbox) return;
    try {
      aufgabeCheckbox.checked = window.RunFortschritt.aufgabenLesen()[item.id] === true;
    } catch (error) {
      fehler("Der Aufgabenstand konnte nicht gelesen werden: " + error.message);
    }
  }

  function aufgabenstellung(item) {
    var aufgabe = document.createElement("section");
    aufgabe.className = "aufgabenstellung";
    var text = document.createElement("div");
    text.className = "aufgabentext";
    text.appendChild(textElement("h2", "Aufgabe"));
    var inhalt = document.createElement("div");
    setzeHtml(inhalt, item.aufgabe);
    var bild = inhalt.querySelector("img");
    if (bild) {
      var parent = bild.parentElement;
      bild.remove();
      if (parent.tagName === "P" && !parent.textContent.trim() && !parent.querySelector("img")) parent.remove();
    } else if (item.bild) {
      bild = document.createElement("img");
      bild.src = item.bild;
      bild.alt = "Zielbild: " + item.titel;
    }
    var inhaltText = inhalt.textContent.trim();
    if (bild && (!inhaltText || item.slug === "wuerfel" ||
        /^(Hinweis|Hinweise|Tipp|Hilfreicher Befehl|Zum Vorgehen|Vorgehen)\s*[:：]/i.test(inhaltText))) {
      text.appendChild(textElement("p", "Zeichnen Sie die abgebildete Figur."));
    } else if (bild && inhaltText === "Das ursprüngliche interaktive Beispiel ist nicht verfügbar.") {
      text.appendChild(textElement("p", "Setzen Sie die abgebildete Vorlage um."));
    }
    text.appendChild(inhalt);

    var label = document.createElement("label");
    label.className = "aufgabe-erledigt";
    aufgabeCheckbox = document.createElement("input");
    aufgabeCheckbox.type = "checkbox";
    label.append(aufgabeCheckbox, document.createTextNode(" Habe ich umgesetzt"));
    aufgabeCheckbox.addEventListener("change", function () {
      var neu = aufgabeCheckbox.checked;
      try {
        window.RunFortschritt.aufgabeSetzen(item.id, neu);
      } catch (error) {
        aufgabeCheckbox.checked = !neu;
        fehler("Der Aufgabenstand konnte nicht gespeichert werden: " + error.message);
      }
    });
    text.appendChild(label);
    if (item.pruefbar) {
      text.appendChild(textElement("p", "Diese Aufgabe wird auch automatisch anhand der Vorlage geprüft. Grösse und Position müssen ungefähr passen.", "pruefhinweis"));
    }
    aufgabe.appendChild(text);
    if (bild) {
      var zielbild = document.createElement("div");
      zielbild.className = "aufgabenziel";
      zielbild.appendChild(bild);
      aufgabe.appendChild(zielbild);
    }
    abschnitte.appendChild(aufgabe);
    aufgabenstandAnzeigen(item);
  }

  function erzeugeNavigation(items, index) {
    var nav = document.getElementById("navigation");
    var uebersicht = document.createElement("a");
    uebersicht.href = "index.html?bereich=" + (istDemo ? "demos" : "aufgaben");
    uebersicht.textContent = "← Übersicht";
    nav.appendChild(uebersicht);

    var nachbarn = document.createElement("div");
    function link(indexDelta, label) {
      var item = items[index + indexDelta];
      if (!item) {
        var disabled = document.createElement("span");
        disabled.setAttribute("aria-disabled", "true");
        disabled.textContent = label;
        nachbarn.appendChild(disabled);
        return;
      }
      var anchor = document.createElement("a");
      anchor.href = einheitUrl(item, typ);
      anchor.textContent = label;
      nachbarn.appendChild(anchor);
    }
    link(-1, "‹ Vorherige " + (istDemo ? "Demo" : "Aufgabe"));
    link(1, "Nächste " + (istDemo ? "Demo" : "Aufgabe") + " ›");
    nav.appendChild(nachbarn);
  }

  function accordion(details) {
    details.addEventListener("toggle", function () {
      if (!details.open) return;
      Array.from(abschnitte.children).forEach(function (other) {
        if (other !== details && other.tagName === "DETAILS") other.open = false;
      });
    });
  }

  function bildvorschauen() {
    var dialog = document.createElement("dialog");
    dialog.className = "bilddialog";
    dialog.setAttribute("aria-label", "Vergrösserte Vorlage");
    var schliessen = textElement("button", "×");
    schliessen.type = "button";
    schliessen.setAttribute("aria-label", "Schliessen");
    schliessen.title = "Schliessen (Esc)";
    var gross = document.createElement("img");
    dialog.append(schliessen, gross);
    document.body.appendChild(dialog);
    schliessen.addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (event) {
      if (event.target !== dialog) return;
      var r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
    abschnitte.querySelectorAll(".aufgabenziel img, .erweiterungstext img").forEach(function (bild) {
      var knopf = document.createElement("button");
      knopf.type = "button";
      knopf.className = "bildvorschau";
      knopf.setAttribute("aria-label", (bild.alt || "Vorlage") + " vergrössern");
      bild.before(knopf);
      knopf.appendChild(bild);
      knopf.addEventListener("click", function () {
        gross.src = bild.src;
        gross.alt = bild.alt || "Vorlage";
        dialog.showModal();
      });
    });
  }

  function render(item, items) {
    var index = items.indexOf(item);
    erzeugeNavigation(items, index);
    document.title = (istDemo ? "Demo: " : "Aufgabe: ") + item.titel + " · Turtle RUN";
    document.getElementById("einheitArt").textContent =
      (istDemo ? "Demo " + (index + 1) : "Aufgabe") + (item.entwurf ? " · Entwurf" : "");
    document.getElementById("einheitTitel").textContent = item.titel;
    var einleitung = document.getElementById("einheitText");
    einleitung.textContent = istDemo ? item.einleitung : "";
    einleitung.hidden = !istDemo || !item.einleitung;

    var tags = document.getElementById("einheitTags");
    if (!istDemo && item.stufe) {
      var stufe = textElement("a", "★".repeat(Number(item.stufe)));
      stufe.href = "index.html?bereich=aufgaben&schwierigkeit=" + encodeURIComponent(item.stufe);
      stufe.setAttribute("aria-label", "Stufe " + item.stufe);
      tags.appendChild(stufe);
    }
    (item.tags || []).forEach(function (tag) {
      var link = textElement("a", tag);
      link.href = "index.html?bereich=aufgaben&konzept=" + encodeURIComponent(tag);
      tags.appendChild(link);
    });
    if (item.entwurf) tags.appendChild(textElement("span", "Entwurf"));

    if (istDemo) {
      detailsAbschnitt("Fragen zum Code", item.fragen, false);
      if (item.erweiterungen.length) {
        erweiterungen(item);
        aktualisiereFortschritt(item);
      }
      mehrAbschnitt(item);
    } else {
      aufgabenstellung(item);
      if (item.erweiterungen.length) erweiterungen(item);
      (item.loesungen || []).forEach(function (loesung) {
        detailsAbschnitt(loesung.titel, loesung.inhalt, false, true);
      });
      var passendeDemo = (window.kursdaten.demos || []).find(function (demo) {
        return (item.tags || []).some(function (tag) { return demo.tags.indexOf(tag) >= 0; });
      });
      if (passendeDemo) {
        var hinweis = textElement("p", "", "passende-demo");
        var anker = document.createElement("a");
        anker.href = einheitUrl(passendeDemo, "demo");
        anker.textContent = "Passende Demo: " + passendeDemo.titel;
        hinweis.appendChild(anker);
        abschnitte.appendChild(hinweis);
      }
    }

    Array.from(abschnitte.querySelectorAll(":scope > details")).forEach(accordion);
    bildvorschauen();

    var iframe = document.getElementById("editor");
    iframe.title = "Turtle-Editor zur " + (istDemo ? "Demo " : "Aufgabe ") + item.titel;
    iframe.src = "turtle/?kurs=inhalte/prototyp&aufgabe=" +
      encodeURIComponent(item.id) + "&ansicht=run";
  }

  window.addEventListener("message", function (event) {
    if (event.origin !== location.origin ||
        event.source !== document.getElementById("editor").contentWindow ||
        !event.data) return;
    if (event.data.type === "turtle-run-height") {
      if (!Number.isFinite(event.data.height) || event.data.height < 300 ||
          event.data.height > 10000) return;
      document.getElementById("editor").style.height = Math.ceil(event.data.height) + "px";
    } else if (event.data.type === "turtle-run-aufgabe-erledigt" &&
        aktivesItem && !istDemo && aktivesItem.pruefbar && event.data.id === aktivesItem.id) {
      try {
        window.RunFortschritt.aufgabeSetzen(aktivesItem.id, true);
        aufgabenstandAnzeigen(aktivesItem);
      } catch (error) {
        fehler("Die geprüfte Aufgabe konnte nicht als umgesetzt gespeichert werden: " + error.message);
      }
    }
  });

  if (!istDemo && typ !== "aufgabe") {
    fehler("Diese Einheit wurde nicht gefunden.");
    return;
  }

  fetch("inhalte/kursdaten.json").then(function (response) {
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
  }).then(function (data) {
    window.kursdaten = data;
    var items = istDemo ? data.demos : data.aufgaben.slice().sort(function (a, b) {
      return a.titel.localeCompare(b.titel, "de");
    });
    var item = items.find(function (eintrag) { return eintrag.slug === slug; });
    if (!item) throw new Error("Die Einheit «" + slug + "» ist nicht in den Kursdaten enthalten.");
    aktivesItem = item;
    render(item, items);
    window.addEventListener("storage", function (event) {
      if (istDemo && event.key === window.RunFortschritt.schluessel) aktualisiereFortschritt(item);
      if (!istDemo && event.key === window.RunFortschritt.aufgabenSchluessel) aufgabenstandAnzeigen(item);
    });
  }).catch(function (error) {
    fehler("Die Kursdaten konnten nicht geladen werden: " + error.message);
  });
})();
