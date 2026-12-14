"use strict";

var assert = require("node:assert/strict");
var test = require("node:test");
var fs = require("node:fs");
var vm = require("node:vm");
var path = require("node:path");
var kursSpeicher = require("../turtle/assets/kursspeicher.js");
var kurs = require("../turtle/assets/kurs.js");
var empfehlungen = require("../demo-empfehlungen.js");

var datei = path.join(__dirname, "../turtle/assets/run-fortschritt.js");

function fortschritt() {
  var speicher = new Map();
  var localStorage = {
    getItem: function (key) { return speicher.has(key) ? speicher.get(key) : null; },
    setItem: function (key, value) { speicher.set(key, value); }
  };
  var umgebung = { window: {}, localStorage: localStorage };
  vm.runInNewContext(fs.readFileSync(datei, "utf8"), umgebung);
  return { api: umgebung.window.RunFortschritt, speicher: speicher };
}

test("Aufgabenstatus bleibt unabhängig vom Erweiterungsstand", function () {
  var f = fortschritt(), api = f.api;
  var demo = { id: "demo-stern", erweiterungen: ["Erste", "Zweite"] };
  api.setzen(demo.id, demo.erweiterungen[0], true);
  api.aufgabeSetzen("aufgabe-stern", true);
  assert.equal(api.anzahl(api.lesen(), demo), 1);
  assert.equal(api.aufgabenLesen()["aufgabe-stern"], true);
  api.aufgabeSetzen("aufgabe-stern", false);
  assert.equal(api.aufgabenLesen()["aufgabe-stern"], undefined);
  assert.equal(api.anzahl(api.lesen(), demo), 1);
});

test("Beschädigter Aufgabenstand wird nicht stillschweigend überschrieben", function () {
  var f = fortschritt();
  f.speicher.set(f.api.aufgabenSchluessel, "[]");
  assert.throws(function () { f.api.aufgabeSetzen("aufgabe-stern", true); }, /ungültig/);
  assert.equal(f.speicher.get(f.api.aufgabenSchluessel), "[]");
});

test("Kursstände aus zwei Tabs mit unterschiedlichen Aufgaben bleiben erhalten", function () {
  var basis = kursSpeicher.lesen(null);
  var erster = kursSpeicher.kopie(basis);
  var zweiter = kursSpeicher.kopie(basis);
  erster.programme["demo-stern"] = "erstes Programm";
  zweiter.programme["demo-schneemann"] = "zweites Programm";
  var gespeichert = kursSpeicher.zusammenfuehren(basis, zweiter, erster);
  assert.deepEqual(gespeichert.programme, {
    "demo-stern": "erstes Programm",
    "demo-schneemann": "zweites Programm"
  });
});

test("Gleichzeitige Änderungen derselben Aufgabe werden nicht überschrieben", function () {
  var basis = kursSpeicher.lesen(null);
  var erster = kursSpeicher.kopie(basis);
  var zweiter = kursSpeicher.kopie(basis);
  erster.programme["demo-stern"] = "Version eins";
  zweiter.programme["demo-stern"] = "Version zwei";
  assert.throws(function () {
    kursSpeicher.zusammenfuehren(basis, zweiter, erster);
  }, /gleichzeitig/);
  assert.equal(erster.programme["demo-stern"], "Version eins");
});

test("Kursstand erhält fremde Aufgaben und bestehende Zusatzfelder", function () {
  var basis = kursSpeicher.lesen('{"zusatzdaten":{"behalten":true}}');
  var lokal = kursSpeicher.kopie(basis);
  var fern = kursSpeicher.kopie(basis);
  lokal.erledigt.stern = { s: 1 };
  fern.programme.treppe = "forward(20)";
  var neu = kursSpeicher.zusammenfuehren(basis, lokal, fern);
  kursSpeicher.aktualisieren(lokal, neu);
  assert.equal(lokal.programme.treppe, "forward(20)");
  assert.deepEqual(lokal.erledigt.stern, { s: 1 });
  assert.deepEqual(lokal.zusatzdaten, { behalten: true });
});

test("Lokale Kurskopie und bisheriger Kurslink nutzen denselben Fortschritt", function () {
  var tool = "https://example.test/turtle-kurs-RUN/turtle/";
  var alt = kurs.adresse("turtle-aufgaben/beispiel", tool);
  var lokal = kurs.adresse("inhalte/sma", tool);
  assert.equal(alt.kennung, lokal.kennung);
  assert.equal(alt.datei, lokal.datei);
  assert.equal(kurs.adresse("andere/aufgaben/kurs", tool).datei,
    "https://andere.github.io/aufgaben/kurs/kurs.json");
});

test("Jede Demo verweist auf vorhandene Aufgaben und Kursübungen", function () {
  var daten = JSON.parse(fs.readFileSync(path.join(__dirname, "../inhalte/kursdaten.json"), "utf8"));
  var sma = JSON.parse(fs.readFileSync(path.join(__dirname, "../inhalte/sma/kurs.json"), "utf8"));
  var aufgaben = new Set(daten.aufgaben.map(function (a) { return a.slug; }));
  var kursaufgaben = new Set(sma.reihen.flatMap(function (r) { return r.aufgaben.map(function (a) { return a.id; }); }));
  var konzepte = require("../turtle/assets/befehle.js").konzept;
  assert.deepEqual(Object.keys(empfehlungen).sort(), daten.demos.map(function (d) { return d.slug; }).sort());
  daten.demos.forEach(function (demo) {
    var e = empfehlungen[demo.slug];
    assert.ok(e.aufgaben.length >= 2 && e.aufgaben.length <= 3, demo.slug);
    assert.ok(e.kurs.length >= 2 && e.kurs.length <= 3, demo.slug);
    assert.equal(new Set(e.aufgaben).size, e.aufgaben.length, demo.slug);
    assert.equal(new Set(e.kurs).size, e.kurs.length, demo.slug);
    e.aufgaben.forEach(function (id) { assert.ok(aufgaben.has(id), demo.slug + ": " + id); });
    e.kurs.forEach(function (id) { assert.ok(kursaufgaben.has(id), demo.slug + ": " + id); });
    e.konzepte.forEach(function (id) { assert.ok(konzepte[id], demo.slug + ": " + id); });
  });

});

test("Demo-Empfehlungen stehen auch bei vorhandenem module im Browser bereit", function () {
  var umgebung = { window: {}, module: { exports: {} } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../demo-empfehlungen.js"), "utf8"), umgebung);
  assert.ok(umgebung.window.RunDemoEmpfehlungen.stern);
  assert.equal(umgebung.window.RunDemoEmpfehlungen, umgebung.module.exports);
});
