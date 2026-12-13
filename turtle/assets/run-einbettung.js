(function () {
  "use strict";

  if (!document.body.classList.contains("run-einbettung") || window.parent === window) return;
  var inhalt = document.getElementById("bk");
  function hoeheMelden() {
    window.parent.postMessage({ type: "turtle-run-height",
      height: Math.ceil(inhalt.getBoundingClientRect().bottom + window.scrollY) }, location.origin);
  }
  if (window.ResizeObserver) new ResizeObserver(hoeheMelden).observe(inhalt);
  else new MutationObserver(hoeheMelden).observe(inhalt, { childList: true, subtree: true, attributes: true });
  window.addEventListener("resize", hoeheMelden);
  window.addEventListener("load", hoeheMelden);
  requestAnimationFrame(hoeheMelden);
})();
