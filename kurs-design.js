(function () {
  "use strict";

  var SCHLUESSEL = "turtle.run.design.v1";
  var designs = [
    { id: "blau", name: "Blau", symbol: "▦" },
    { id: "klassisch", name: "Klassisch", symbol: "▦" },
    { id: "bluete", name: "Blüte", symbol: "✿" },
    { id: "winter", name: "Winter", symbol: "❄" }
  ];
  var root = document.documentElement;
  var status = document.getElementById("designStatus");
  var gewaehlt = null;
  try {
    gewaehlt = localStorage.getItem(SCHLUESSEL) || localStorage.getItem("turtle.design.v1");
  } catch (error) {
    status.textContent = "Die Designwahl kann in diesem Browser nicht gespeichert werden.";
  }
  if (!designs.some(function (design) { return design.id === gewaehlt; })) gewaehlt = "blau";

  var knopf = document.createElement("button");
  knopf.type = "button";
  knopf.className = "kurs-design-knopf";
  knopf.setAttribute("aria-label", "Design wechseln");

  function anwenden(id) {
    gewaehlt = id;
    root.setAttribute("data-design", id);
    var index = designs.findIndex(function (design) { return design.id === id; });
    var next = designs[(index + 1) % designs.length];
    knopf.textContent = designs[index].symbol + " " + designs[index].name;
    knopf.title = "Zum Design «" + next.name + "» wechseln";
    knopf.setAttribute("aria-label", "Design wechseln, jetzt: " + designs[index].name + ", als Nächstes: " + next.name);
  }

  knopf.addEventListener("click", function () {
    var index = designs.findIndex(function (design) { return design.id === gewaehlt; });
    var next = designs[(index + 1) % designs.length];
    anwenden(next.id);
    try {
      localStorage.setItem(SCHLUESSEL, next.id);
      status.textContent = "";
    } catch (error) {
      status.textContent = "Das Design wurde geändert, konnte aber nicht gespeichert werden.";
    }
  });
  document.body.appendChild(knopf);
  anwenden(gewaehlt);

  window.addEventListener("storage", function (event) {
    if (event.key !== SCHLUESSEL || !designs.some(function (design) { return design.id === event.newValue; })) return;
    anwenden(event.newValue);
  });
})();
