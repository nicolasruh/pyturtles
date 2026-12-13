/* Design vor dem Zeichnen setzen; die gesamte Vorschau verwendet denselben RUN-Schlüssel.
   Eine bisherige Editorwahl dient als Rückfall, sonst ist Blau die Vorgabe. */
(function () {
  "use strict";
  var id = null;
  try { id = localStorage.getItem("turtle.run.design.v1") || localStorage.getItem("turtle.design.v1"); } catch (e) { /* gesperrt */ }
  if (id !== "klassisch" && id !== "bluete" && id !== "winter" && id !== "blau") {
    id = "blau";
  }
  if (id !== "klassisch") document.documentElement.setAttribute("data-design", id);
})();
