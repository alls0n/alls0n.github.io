// Lightbox: PDF preview in a modal iframe on desktop; phones and tablets open the PDF in a new tab.

(function () {
  var lightbox = document.getElementById("pdfLightbox");
  if (!lightbox) return;

  var frame        = lightbox.querySelector(".lightbox__frame");
  var closeBtn     = lightbox.querySelector(".lightbox__close");
  var preferNewTab = window.matchMedia("(max-width: 800px), (pointer: coarse)");
  var lastFocused  = null;

  function open(url) {
    lastFocused = document.activeElement;
    frame.src = url;
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    closeBtn.focus();
  }

  function close() {
    lightbox.hidden = true;
    frame.src = "";
    document.body.classList.remove("lightbox-open");
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll("[data-pdf]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (preferNewTab.matches) return;   // let the link open the PDF in a new tab
      e.preventDefault();
      open(link.dataset.pdf);
    });
  });

  lightbox.querySelectorAll("[data-close]").forEach(function (el) {
    el.addEventListener("click", close);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !lightbox.hidden) close();
  });
})();