const { test, expect } = require("@playwright/test");

test("Ansichtsumschalter, Demo-Reihenfolge und Filter entfernen", async ({ page }) => {
  await page.goto("/?bereich=demos");
  const titel = await page.locator(".demo-inhalt strong").allTextContents();
  expect(titel).toHaveLength(12);
  expect(titel.slice(-3)).toEqual(["Zahlenraten", "Farblisten", "Objekte"]);
  expect(titel.some(t => t.includes("Entwurf"))).toBe(false);
  await expect(page.getByRole("group", { name: "Ansicht wechseln" }).locator("a")).toHaveCount(3);
  const editor = page.locator(".editorlink");
  const schalter = await page.locator(".ansichtsumschalter").boundingBox();
  expect((await editor.boundingBox()).x).toBeGreaterThan(schalter.x + schalter.width);
  await page.goto("/?bereich=aufgaben&konzept=Farben&schwierigkeit=1");
  await expect(page.locator("#konzept")).toHaveValue("Farben");
  await page.locator("#sortierung").selectOption("stufe");
  await page.locator("#filterEntfernen").click();
  await expect(page.locator("#schwierigkeit")).toHaveValue("");
  await expect(page.locator("#konzept")).toHaveValue("");
  await expect(page.locator("#sortierung")).toHaveValue("stufe");
  await expect(page.locator(".karte:visible")).toHaveCount(79);
  expect(new URL(page.url()).searchParams.has("konzept")).toBe(false);
  expect(new URL(page.url()).searchParams.has("schwierigkeit")).toBe(false);
  await expect(page.locator("#filterEntfernen")).toBeDisabled();
  const controls = await page.locator(".filter > *").evaluateAll(elements =>
    elements.map(e => Math.round(e.getBoundingClientRect().top + e.getBoundingClientRect().height / 2)));
  expect(Math.max(...controls) - Math.min(...controls)).toBeLessThan(2);
  await page.setViewportSize({ width: 375, height: 800 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
});

test("Aufgabenbilder und Erweiterungen haben kompakte, vergrösserbare Vorschauen", async ({ page }) => {
  await page.goto("/einheit.html?typ=aufgabe&slug=dashdot");
  await page.locator(".erweiterungen-kopf").click();
  const bilder = page.locator(".bildvorschau");
  expect(await bilder.count()).toBeGreaterThan(1);
  const ziel = await bilder.first().boundingBox();
  const erweiterung = await bilder.nth(1).boundingBox();
  expect(erweiterung.width).toBeCloseTo(ziel.width, 0);
  expect(erweiterung.height).toBeCloseTo(ziel.height, 0);
  const dialog = page.locator(".bilddialog");
  for (const [index, methode] of ["x", "escape", "hintergrund"].entries()) {
    const bild = bilder.nth(index === 0 ? 0 : 1);
    await bild.click();
    await expect(dialog).toBeVisible();
    const box = await dialog.boundingBox();
    expect(Math.abs(box.x + box.width / 2 - 640)).toBeLessThan(2);
    expect(Math.abs(box.y + box.height / 2 - 400)).toBeLessThan(2);
    expect((await dialog.locator("img").boundingBox()).width).toBeGreaterThan(ziel.width);
    if (methode === "x") await dialog.getByRole("button", { name: "Schliessen", exact: true }).click();
    else if (methode === "escape") await page.keyboard.press("Escape");
    else await page.mouse.click(2, 2);
    await expect(dialog).toBeHidden();
    await expect(bild).toBeFocused();
  }
  await page.frameLocator("#editor").locator("#knopfDoku").click();
  await bilder.nth(1).click();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page.locator("#editorOverlays #doku")).toBeVisible();
});

test("Doku bleibt im Programm-Vollbild rechts über dem Turtle-Feld erreichbar", async ({ page, browserName }) => {
  for (const url of ["/turtle/", "/einheit.html?typ=demo&slug=stern", "/einheit.html?typ=aufgabe&slug=quadrat",
    "/turtle/?kurs=inhalte/sma&aufgabe=erste-striche"]) {
    await page.goto(url);
    const eingebettet = url.startsWith("/einheit");
    const editor = eingebettet ? page.frameLocator("#editor") : page;
    await expect(editor.locator("#name")).not.toHaveValue("");
    await editor.locator('.tu-vollbild[data-vollbild="programm"]').click();
    await expect(editor.locator("body")).toHaveAttribute("data-vollbild", "programm");
    if (browserName === "chromium") {
      await expect.poll(() => editor.locator("body").evaluate(() => !!document.fullscreenElement)).toBe(true);
    }
    await expect(editor.locator(".tu-sektionkopf #knopfDoku")).toBeVisible();
    await editor.locator("#knopfDoku").click();
    const panel = eingebettet ? editor.locator("#editorOverlays #doku") : page.locator("#doku");
    await expect(panel).toBeVisible();
    const box = await panel.boundingBox();
    const feld = await editor.locator(".bk-lauf").boundingBox();
    expect(box.x + box.width).toBeCloseTo(await editor.locator("body").evaluate(() => innerWidth), 0);
    expect(box.x).toBeLessThan(feld.x + feld.width);
    await panel.locator("#dokuZu").click();
    await expect(panel).toBeHidden();
    await editor.locator('.tu-vollbild[data-vollbild="programm"]').click();
    await expect(editor.locator("body")).not.toHaveAttribute("data-vollbild");
    await editor.locator("#knopfDoku").click();
    await expect(page.locator(eingebettet ? "#editorOverlays #doku" : "#doku")).toBeVisible();
  }
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/einheit.html?typ=demo&slug=stern");
  const editor = page.frameLocator("#editor");
  await expect(editor.locator("#name")).toHaveValue("my Stern");
  await editor.locator("body").evaluate(() => {
    document.documentElement.requestFullscreen = undefined;
    document.documentElement.webkitRequestFullscreen = undefined;
  });
  await editor.locator('.tu-vollbild[data-vollbild="programm"]').click();
  await expect(editor.locator("#knopfDoku")).toBeVisible();
  await editor.locator("#knopfDoku").click();
  await expect(page.locator("#editorOverlays #doku")).toBeVisible();
});

test("Objekte: autonomes Muster, Pfeiltasten, Maus ohne Klick und Pause", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/einheit.html?typ=demo&slug=objekte");
  const editor = page.frameLocator("#editor");
  await expect(editor.locator("#name")).toHaveValue("my Objekte");
  await editor.locator("#knopfStart").click();
  const feld = editor.frameLocator("#feld iframe");
  await expect.poll(() => feld.locator("body").evaluate(() => {
    const hauptmodul = window.Sk && Sk.sysmodules.mp$lookup(new Sk.builtin.str("__main__"));
    window.demoGlobals = hauptmodul && hauptmodul.$d;
    return !!(window.demoGlobals && demoGlobals.folger && demoGlobals.muster);
  })).toBe(true);
  const stand = name => feld.locator("body").evaluate((element, name) => {
    const t = demoGlobals[name].instance;
    return { x: t._x, y: t._y, winkel: t._angle };
  }, name);
  const vorher = await stand("zeichner");
  await expect.poll(() => stand("zeichner")).not.toEqual(vorher);
  expect(await stand("spieler")).toMatchObject({ x: 80, y: -100 });
  await page.keyboard.press("ArrowUp");
  await expect.poll(async () => (await stand("spieler")).x).toBeCloseTo(100, 0);
  await page.keyboard.press("ArrowLeft");
  await expect.poll(async () => (await stand("spieler")).winkel).toBeCloseTo(30, 0);
  const frame = editor.locator("#feld iframe");
  await frame.scrollIntoViewIfNeeded();
  const box = await frame.boundingBox();
  await page.mouse.move(box.x + box.width * .75, box.y + box.height * .4);
  await expect.poll(async () => Math.abs((await stand("folger")).x - 125)).toBeLessThan(2);
  await expect.poll(async () => Math.abs((await stand("folger")).y - 50)).toBeLessThan(2);
  await page.mouse.move(box.x + box.width * .3, box.y + box.height * .6);
  await expect.poll(async () => Math.abs((await stand("folger")).x + 100)).toBeLessThan(2);
  await expect.poll(async () => Math.abs((await stand("folger")).y + 50)).toBeLessThan(2);
  await editor.locator("#knopfStart").click();
  await expect(editor.locator("#knopfStart")).toHaveText("Weiter");
  // Let an already dispatched callback reach its suspension before measuring.
  await page.waitForTimeout(200);
  const pausiert = await stand("zeichner");
  await page.waitForTimeout(300);
  expect(await stand("zeichner")).toEqual(pausiert);
  await editor.locator("#knopfStart").click();
  await expect.poll(() => stand("zeichner")).not.toEqual(pausiert);
  await expect(editor.locator("#meldung")).toBeHidden();
  expect(errors).toEqual([]);
});

test("Alle Demos laden; Empfehlungen öffnen die passende Doku", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const daten = require("../../inhalte/kursdaten.json");
  for (const demo of daten.demos) {
    await page.goto("/einheit.html?typ=demo&slug=" + demo.slug);
    const editor = page.frameLocator("#editor");
    await expect(editor.locator("#name")).toHaveValue("my " + demo.titel);
    await expect(page.locator("#ladefehler")).toBeHidden();
    await page.getByText("Mehr", { exact: true }).click();
    await expect(page.locator('.empfehlungen a[href^="turtle/"]')).toHaveCount(3);
    await expect(page.locator(".empfehlungen > p")).toHaveCount(4);
    const konzept = page.locator('.empfehlungen a[href^="#doku-konzept-"]').first();
    await konzept.click();
    await expect(page.locator("#editorOverlays #doku")).toBeVisible();
    await expect(page.locator("#editorOverlays .konzept[open]")).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(page.locator("#editorOverlays #doku")).toBeHidden();
    await expect(konzept).toBeFocused();
  }
  expect(errors).toEqual([]);
});

test("Demo speichert, führt Python aus und setzt den Startcode zurück", async ({ page }) => {
  await page.goto("/einheit.html?typ=demo&slug=stern");
  const editor = page.frameLocator("#editor");
  await expect(editor.locator("#name")).toHaveValue("my Stern");
  await editor.locator(".CodeMirror").evaluate(e => e.CodeMirror.setValue('print("Test bestanden")'));
  await editor.locator("#knopfStart").click();
  await expect(editor.locator("#ausgabe")).toContainText("Test bestanden");
  await page.reload();
  await expect(editor.locator(".CodeMirror")).toContainText('print("Test bestanden")');
  await editor.locator("#knopfStartcode").click();
  await page.locator("#rueckfrageDialog").getByRole("button", { name: "OK", exact: true }).click();
  await expect(editor.locator(".CodeMirror")).toContainText("for count in range(8)");
  await page.locator(".erweiterungen-kopf").click();
  await page.locator(".erweiterung input").first().check();
  await expect(page.locator("#erweiterungsstand")).toHaveText("1 / 3 umgesetzt");
});

test("Aufgaben-Neu erhält den Stand und öffnet den freien Editor", async ({ page }) => {
  await page.goto("/einheit.html?typ=aufgabe&slug=quadrat");
  const editor = page.frameLocator("#editor");
  await expect(editor.locator("#name")).toHaveValue("Quadrat");
  await expect(editor.locator("#knopfStartcode")).toBeHidden();
  await editor.locator(".CodeMirror").evaluate(e => e.CodeMirror.setValue('print("behalten")'));
  await editor.locator("#knopfNeu").click();
  await expect(page).toHaveURL(/\/turtle\/$/);
  await expect(page.locator("#name")).toHaveValue("Neues Programm");
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("turtle.run.kurs.inhalte/prototyp.v1"))
    .programme["aufgabe-quadrat"])).toBe('print("behalten")');
});

test("Dialoge beziehen sich auf das Fenster und schliessen mit X, Escape und Hintergrund", async ({ page }) => {
  await page.goto("/einheit.html?typ=demo&slug=stern");
  const editor = page.frameLocator("#editor");
  await expect(editor.locator("#name")).toHaveValue("my Stern");
  const dialog = page.locator("#editorOverlays #programmeDialog");
  for (const methode of ["x", "escape", "hintergrund"]) {
    await editor.locator("#knopfProgramme").click();
    await expect(dialog).toBeVisible();
    const box = await dialog.boundingBox();
    const viewport = page.viewportSize();
    expect(Math.abs(box.x + box.width / 2 - viewport.width / 2)).toBeLessThan(2);
    expect(Math.abs(box.y + box.height / 2 - viewport.height / 2)).toBeLessThan(2);
    if (methode === "x") await dialog.getByRole("button", { name: "Schliessen", exact: true }).click();
    else if (methode === "escape") await page.keyboard.press("Escape");
    else await page.mouse.click(2, 2);
    await expect(dialog).toBeHidden();
  }
});

test("Kurze Labels bleiben einzeilig und Doku nutzt die ganze Fensterhöhe", async ({ page }) => {
  for (const width of [375, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/einheit.html?typ=demo&slug=stern");
    const editor = page.frameLocator("#editor");
    await expect(editor.locator("#name")).toHaveValue("my Stern");
    expect(await editor.locator(".bk-leiste-knoepfe").evaluate(e => new Set([...e.children]
      .filter(x => x.offsetParent && !x.hidden).map(x => Math.round(x.getBoundingClientRect().top))).size)).toBe(1);
    await expect(editor.locator("#knopfProgramme")).toHaveText("Meine Programme");
    await expect(editor.locator("#knopfSpeichernUnter")).toHaveText("Speichern unter …");
    await editor.locator("#knopfDoku").click();
    const panel = page.locator("#editorOverlays #doku");
    await expect(panel).toBeVisible();
    const box = await panel.boundingBox();
    expect(box.y).toBe(0);
    expect(box.height).toBe(800);
    expect(box.x + box.width).toBe(width);
  }
});

test("Doku verändert in keiner Editoransicht Positionen oder Grössen", async ({ page }) => {
  for (const url of ["/turtle/", "/turtle/?kurs=inhalte/sma&aufgabe=erste-striche",
    "/einheit.html?typ=demo&slug=stern", "/einheit.html?typ=aufgabe&slug=quadrat"]) {
    for (const width of [1280, 768, 375]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(url);
      const eingebettet = url.startsWith("/einheit");
      const editor = eingebettet ? page.frameLocator("#editor") : page;
      await expect(editor.locator("#name")).not.toHaveValue("");
      await editor.locator("#knopfDoku").scrollIntoViewIfNeeded();
      await editor.locator("body").evaluate(async () => {
        await document.fonts.ready;
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
      const geometrie = () => editor.locator("body").evaluate(() =>
        [".bk-raster", ".CodeMirror", ".tu-feld"].map(selector => {
          const r = document.querySelector(selector).getBoundingClientRect();
          return [r.x, r.y + scrollY, r.width, r.height].map(v => Math.round(v));
        }));
      const vorher = await geometrie();
      await editor.locator("#knopfDoku").click();
      const panel = eingebettet ? page.locator("#editorOverlays #doku") : page.locator("#doku");
      await expect(panel).toBeVisible();
      await expect.poll(geometrie, { message: url + " bei " + width + "px" }).toEqual(vorher);
      const box = await panel.boundingBox();
      expect(box).toMatchObject({ y: 0, width: Math.min(380, width), height: 800 });
      expect(box.x + box.width).toBe(width);
      const design = page.locator(".design-knopf:visible, .kurs-design-knopf:visible");
      await expect(design).toHaveCount(1);
      await design.click({ trial: true });
      await panel.locator("#dokuZu").click();
      await expect(panel).toBeHidden();
      await expect.poll(geometrie).toEqual(vorher);
    }
  }
});

test("Tags und Sterne führen zu wirksamen Aufgabenfiltern", async ({ page }) => {
  await page.goto("/einheit.html?typ=aufgabe&slug=quadrat");
  await page.locator("#einheitTags a").filter({ hasText: "Farben" }).click();
  await expect(page.locator("#konzept")).toHaveValue("Farben");
  expect(await page.locator(".karte:visible").evaluateAll(cards => cards.every(c =>
    JSON.parse(c.dataset.konzepte).includes("Farben")))).toBe(true);
  await page.locator(".karte:visible > .kartenstufe").first().click();
  await expect(page.locator("#schwierigkeit")).not.toHaveValue("");
  await expect(page.locator(".karte:visible").first()).toBeVisible();
  const stufe = await page.locator("#schwierigkeit").inputValue();
  expect(stufe).not.toBe("");
  expect(await page.locator(".karte:visible").evaluateAll((cards, value) =>
    cards.every(c => c.dataset.stufe === value), stufe)).toBe(true);
});

test("Geführter Kurs und freier Editor behalten ihre Controls", async ({ page }) => {
  await page.goto("/turtle/?kurs=inhalte/sma&aufgabe=erste-striche");
  await expect(page.locator("#aufgabeName")).toHaveText("Erste Striche");
  await expect(page.locator("#knopfProgramme")).toBeHidden();
  await page.locator("#knopfMenue").click();
  await page.locator("#knopfUebersicht").click();
  await expect(page.locator("#uebersichtDialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#uebersichtDialog")).toBeHidden();
  await page.goto("/turtle/");
  await expect(page.locator("#knopfProgramme")).toHaveText("Meine Programme");
  await expect(page.locator("#knopfSpeichernUnter")).toHaveText("Speichern unter …");
});

test("Kursnavigation trennt Übersicht, Doku und Kursübersicht-Dialog", async ({ page }) => {
  const kurs = require("../../inhalte/sma/kurs.json");
  for (const adresse of ["inhalte/sma", "turtle-aufgaben/beispiel"]) {
    await page.goto("/turtle/?kurs=" + adresse + "&aufgabe=erste-striche");
    await expect(page.locator("#aufgabeName")).toHaveText("Erste Striche");
    await expect(page.locator("#linkKursUebersicht")).toHaveText("Übersicht");
    await expect(page.locator("#linkKursUebersicht")).toHaveAttribute("href", "../?bereich=kurs");
    expect(await page.locator("#kursLeiste > a:visible, #kursLeiste > button:visible").allTextContents())
      .toEqual(["Übersicht", "Konzepte", "Befehle", "⋯"]);
    for (const bereich of ["Konzepte", "Befehle"]) {
      const knopf = page.locator("#knopf" + bereich);
      await knopf.click();
      await expect(page.locator("#doku")).toBeVisible();
      await expect(page.locator("#dokuReiter" + bereich)).toHaveAttribute("aria-pressed", "true");
      await page.keyboard.press("Escape");
      await expect(knopf).toBeFocused();
    }
    await page.locator("#knopfMenue").click();
    expect(await page.locator("#menue [role=menuitem]").allTextContents())
      .toEqual(["Kursübersicht", "Ohne Kurs programmieren"]);
    await page.locator("#knopfUebersicht").click();
    await expect(page.locator("#uebersichtDialog")).toBeVisible();
    await expect(page.locator("#menue")).toBeHidden();
    await page.locator("#uebersichtGitter h3 button").nth(1).click();
    await expect(page.locator("#aufgabeName")).toHaveText(kurs.reihen[1].aufgaben[0].titel);
    await expect(page.locator("#uebersichtDialog")).toBeHidden();
  }
  await page.locator("#linkKursUebersicht").click();
  await expect(page).toHaveURL(/bereich=kurs/);
});

test("Kurs-, Reihen- und Abschnittstitel öffnen die erste zugehörige Aufgabe", async ({ page }) => {
  const kurs = require("../../inhalte/sma/kurs.json");
  await page.goto("/?bereich=kurs");
  await expect(page.locator("#kursuebersicht h3 a")).toHaveCount(kurs.reihen.length);
  const titel = page.locator("#kurstitel a");
  expect(new URL(await titel.getAttribute("href"), page.url()).searchParams.get("aufgabe"))
    .toBe(kurs.reihen[0].aufgaben[0].id);
  const reihe = page.locator("#kursuebersicht .tu-ue-einheit").nth(1);
  const link = reihe.locator("h3 a");
  expect(new URL(await link.getAttribute("href"), page.url()).searchParams.get("aufgabe"))
    .toBe(kurs.reihen[1].aufgaben[0].id);
  const abschnitt = reihe.locator(".tu-ue-abschnitt a").first();
  expect(await abschnitt.getAttribute("href")).toBe(await link.getAttribute("href"));
  await abschnitt.click();
  await expect(page.locator("#aufgabeName")).toHaveText(kurs.reihen[1].aufgaben[0].titel);
});

test("Demos und Aufgaben zeigen Meine Programme neben dem Namen und teilen den Speicherdialog", async ({ page }) => {
  for (const typ of ["demo", "aufgabe"]) {
    for (const width of [375, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/einheit.html?typ=" + typ + "&slug=" + (typ === "demo" ? "stern" : "quadrat"));
      const editor = page.frameLocator("#editor");
      const name = editor.locator("#name");
      await expect(name).toHaveValue(typ === "demo" ? "my Stern" : "Quadrat");
      const original = await name.inputValue();
      const programme = editor.locator(".tu-kopf #knopfProgramme");
      await expect(programme).toHaveText("Meine Programme");
      const nameBox = await name.boundingBox(), programmeBox = await programme.boundingBox();
      expect(Math.abs(nameBox.y - programmeBox.y)).toBeLessThan(2);
      expect(programmeBox.x).toBeGreaterThanOrEqual(nameBox.x + nameBox.width);
      await name.click();
      const dialog = page.locator("#rueckfrageDialog");
      await expect(dialog).toBeVisible();
      await expect(page.locator("#rueckfrageWert")).toHaveValue(original);
      await page.keyboard.press("Escape");
      await expect(name).toBeFocused();
      await name.press("Enter");
      await expect(dialog).toBeVisible();
      const kopie = "Namensklick-" + typ + "-" + width;
      await page.locator("#rueckfrageWert").fill(kopie);
      await dialog.getByRole("button", { name: "OK", exact: true }).click();
      await expect(dialog).toBeHidden();
      await expect(name).toHaveValue(original);
      await programme.click();
      await expect(page.locator("#liste li").filter({ hasText: kopie })).toBeVisible();
    }
  }
});

test("Benannte Kopien und geteilte Programme öffnen unabhängig im freien Editor", async ({ page, context }) => {
  await page.goto("/turtle/#programm=defekt");
  await expect(page.locator("#importDialog")).toBeVisible();
  await expect(page.locator("#importNein")).toBeHidden();
  await page.locator("#importDialog").getByRole("button", { name: "Schliessen", exact: true }).click();
  await expect(page.locator("#importDialog")).toBeHidden();
  await page.goto("/einheit.html?typ=demo&slug=stern");
  const editor = page.frameLocator("#editor");
  await expect(editor.locator("#name")).toHaveValue("my Stern");
  await editor.locator(".CodeMirror").evaluate(e => e.CodeMirror.setValue('print("Meine Kopie")'));
  await editor.locator("#knopfSpeichernUnter").click();
  await page.locator("#rueckfrageWert").fill("Stern-Kopie");
  await page.locator("#rueckfrageDialog").getByRole("button", { name: "OK", exact: true }).click();
  await editor.locator("#knopfProgramme").click();
  const kopie = page.locator("#editorOverlays #liste li").filter({ hasText: "Stern-Kopie" });
  await expect(kopie).toBeVisible();
  await page.keyboard.press("Escape");
  await editor.locator("#knopfTeilen").click();
  const link = await editor.locator("#teilenLink").inputValue();
  expect(new URL(link).search).toBe("");
  const andere = await context.newPage();
  await andere.goto(link);
  await expect(andere.locator("#importDialog")).toBeVisible();
  await andere.locator("#importJa").click();
  await expect(andere.locator(".CodeMirror")).toContainText('print("Meine Kopie")');
  await andere.close();
  await editor.locator("#knopfProgramme").click();
  await kopie.getByRole("button", { name: "Öffnen", exact: true }).click();
  await expect(page).toHaveURL(/\/turtle\/$/);
  await expect(page.locator("#name")).toHaveValue("Stern-Kopie");
});

test("Zielbildprüfung markiert eine passende Quadrat-Lösung automatisch", async ({ page }) => {
  await page.goto("/einheit.html?typ=aufgabe&slug=quadrat");
  const editor = page.frameLocator("#editor");
  await expect(editor.locator("#name")).toHaveValue("Quadrat");
  const loesung = page.locator("details").filter({ has: page.locator("summary").filter({ hasText: /^Musterlösung$/ }) });
  await loesung.locator("summary").click();
  await page.locator("#rueckfrageDialog").getByRole("button", { name: "OK", exact: true }).click();
  await expect(loesung).toHaveAttribute("open", "");
  const code = await page.locator(".detailinhalt pre code").first().innerText();
  await editor.locator(".CodeMirror").evaluate((e, value) => e.CodeMirror.setValue(value), code);
  await editor.locator("#knopfStart").click();
  await expect(page.locator(".aufgabe-erledigt input")).toBeChecked();
});

test("Doku bleibt beim Programmieren offen und gibt den Fokus korrekt zurück", async ({ page }) => {
  for (const url of ["/turtle/", "/turtle/?kurs=inhalte/sma&aufgabe=erste-striche",
    "/einheit.html?typ=demo&slug=stern", "/einheit.html?typ=aufgabe&slug=quadrat"]) {
    await page.goto(url);
    const eingebettet = url.startsWith("/einheit");
    const editor = eingebettet ? page.frameLocator("#editor") : page;
    const knopf = editor.locator("#knopfDoku");
    await expect(editor.locator("#name")).not.toHaveValue("");
    if (eingebettet) {
      expect(await knopf.getAttribute("aria-controls")).toBeNull();
      const id = await knopf.getAttribute("aria-describedby");
      await expect(editor.locator("#" + id)).toContainText("Hauptfenster");
    } else expect(await knopf.getAttribute("aria-controls")).toBe("doku");
    await knopf.click();
    const panel = page.getByRole("complementary", { name: "Doku", exact: true });
    await expect(panel).toBeVisible();
    await editor.locator(".CodeMirror").click();
    await page.keyboard.type("# Weiterarbeiten");
    await expect(panel).toBeVisible();
    await expect(knopf).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    expect(await editor.locator(".CodeMirror").evaluate(e => e.CodeMirror.hasFocus())).toBe(true);
    await knopf.click();
    await panel.locator("#dokuZu").click();
    await expect(knopf).toBeFocused();
    await knopf.click();
    await page.keyboard.press("Escape");
    await expect(knopf).toBeFocused();
  }
});

test("Doku synchronisiert Design, OS-Farbschema und Schrift; aktive Knöpfe bleiben lesbar", async ({ page }) => {
  await page.goto("/einheit.html?typ=demo&slug=stern");
  const editor = page.frameLocator("#editor");
  await expect(editor.locator("#name")).toHaveValue("my Stern");
  await editor.locator("#knopfDoku").click();
  const panel = page.locator("#doku");
  const design = page.locator(".kurs-design-knopf");
  for (let i = 0; i < 4; i++) {
    for (const scheme of ["light", "dark"]) {
      await page.emulateMedia({ colorScheme: scheme });
      const quelle = await editor.locator("body").evaluate(e => {
        const s = getComputedStyle(e);
        return { farbe: s.getPropertyValue("--surface").trim(), schrift: s.fontFamily };
      });
      await expect.poll(() => panel.evaluate(e => {
        const s = getComputedStyle(e);
        return { farbe: s.getPropertyValue("--surface").trim(), schrift: s.fontFamily };
      })).toEqual(quelle);
      await editor.locator("#knopfDoku").hover();
      const kontrast = await editor.locator("#knopfDoku").evaluate(e => {
        const s = getComputedStyle(e);
        function luminanz(farbe) {
          const rgb = farbe.match(/[\d.]+/g).slice(0, 3).map(Number).map(v => {
            v /= 255;
            return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
          });
          return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
        }
        const a = luminanz(s.color), b = luminanz(s.backgroundColor);
        return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
      });
      expect(kontrast).toBeGreaterThanOrEqual(4.5);
      await expect(panel).toBeVisible();
    }
    await design.click();
    await expect(panel).toBeVisible();
  }
});

test("Kopie-Dialog validiert Namen und Abbrechen verändert kein Programm", async ({ page }) => {
  page.on("dialog", dialog => { throw new Error("Unerwarteter Browserdialog: " + dialog.message()); });
  for (const url of ["/turtle/", "/einheit.html?typ=demo&slug=stern"]) {
    await page.goto(url);
    const editor = url.startsWith("/einheit") ? page.frameLocator("#editor") : page;
    await expect(editor.locator("#name")).not.toHaveValue("");
    const anzahl = () => page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("turtle.programme.v1")).programme).length);
    const vorher = await anzahl();
    const knopf = editor.locator("#knopfSpeichernUnter");
    const dialog = page.locator("#rueckfrageDialog");
    await editor.locator("#knopfDoku").click();
    const doku = page.locator("#doku");
    for (const methode of ["x", "escape", "hintergrund"]) {
      await knopf.click();
      await expect(dialog).toBeVisible();
      await page.locator("#rueckfrageWert").fill("Nicht speichern");
      if (methode === "x") await dialog.getByRole("button", { name: "Schliessen", exact: true }).click();
      else if (methode === "escape") await page.keyboard.press("Escape");
      else await page.mouse.click(2, 2);
      await expect(dialog).toBeHidden();
      await expect(knopf).toBeFocused();
      await expect(doku).toBeVisible();
      expect(await anzahl()).toBe(vorher);
    }
    await knopf.click();
    const box = await dialog.boundingBox(), viewport = page.viewportSize();
    expect(Math.abs(box.x + box.width / 2 - viewport.width / 2)).toBeLessThan(2);
    expect(Math.abs(box.y + box.height / 2 - viewport.height / 2)).toBeLessThan(2);
    await page.locator("#rueckfrageWert").fill("   ");
    await dialog.getByRole("button", { name: "OK", exact: true }).click();
    await expect(dialog).toBeVisible();
    expect(await page.locator("#rueckfrageWert").evaluate(e => e.checkValidity())).toBe(false);
    await page.locator("#rueckfrageWert").fill("Neue Kopie");
    await page.locator("#rueckfrageWert").press("Enter");
    await expect(dialog).toBeHidden();
    await expect.poll(anzahl).toBe(vorher + 1);
  }
});

test("Löschen bestätigt gezielt und erhält bei Abbruch die Programmliste", async ({ page }) => {
  await page.goto("/turtle/");
  await expect(page.locator("#name")).not.toHaveValue("");
  await page.locator("#knopfSpeichernUnter").click();
  await page.locator("#rueckfrageWert").fill("Zum Löschen");
  const dialog = page.locator("#rueckfrageDialog");
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(dialog).toBeHidden();
  await page.locator("#knopfProgramme").click();
  const zeile = page.locator("#liste li").filter({ hasText: "Zum Löschen" });
  await zeile.getByRole("button", { name: "Löschen", exact: true }).click();
  await expect(dialog).toContainText("Zum Löschen");
  await page.keyboard.press("Escape");
  await expect(zeile).toBeVisible();
  await expect(zeile.getByRole("button", { name: "Löschen", exact: true })).toBeFocused();
  await zeile.getByRole("button", { name: "Löschen", exact: true }).click();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(zeile).toHaveCount(0);
  await expect(page.locator("#programmeDialog")).toBeVisible();
});

test("Reset und Musterlösung werden erst nach ausdrücklicher Bestätigung ausgeführt", async ({ page }) => {
  await page.goto("/einheit.html?typ=demo&slug=stern");
  const editor = page.frameLocator("#editor");
  await expect(editor.locator("#name")).toHaveValue("my Stern");
  await editor.locator(".CodeMirror").evaluate(e => e.CodeMirror.setValue('print("behalten")'));
  const dialog = page.locator("#rueckfrageDialog");
  await editor.locator("#knopfStartcode").click();
  await expect(dialog).toContainText("Ihre Änderungen");
  await page.keyboard.press("Escape");
  await expect(editor.locator(".CodeMirror")).toContainText('print("behalten")');
  await editor.locator("#knopfStartcode").click();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(editor.locator(".CodeMirror")).toContainText("for count in range(8)");
  await page.goto("/einheit.html?typ=aufgabe&slug=quadrat");
  await expect(editor.locator("#name")).toHaveValue("Quadrat");
  const summary = page.locator("summary").filter({ hasText: /^Musterlösung$/ });
  const loesung = summary.locator("..");
  await summary.click();
  await expect(dialog).toContainText("wirklich ansehen");
  expect(await loesung.evaluate(e => e.open)).toBe(false);
  await dialog.getByRole("button", { name: "Schliessen", exact: true }).click();
  await expect(summary).toBeFocused();
  expect(await loesung.evaluate(e => e.open)).toBe(false);
  await summary.click();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(loesung).toHaveAttribute("open", "");
  await expect(loesung.locator(".cm-keyword").first()).toBeVisible();
});
