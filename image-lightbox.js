// Click-to-enlarge lightbox for images inside any .carousel--lightbox, with arrow/key navigation.

(function () {
  var lightbox = document.getElementById("imgLightbox");
  if (!lightbox) return;

  var imgEl     = lightbox.querySelector(".img-lightbox__img");
  var captionEl = lightbox.querySelector(".img-lightbox__caption");
  var closeBtn  = lightbox.querySelector(".img-lightbox__close");
  var prevBtn   = lightbox.querySelector(".img-lightbox__nav--prev");
  var nextBtn   = lightbox.querySelector(".img-lightbox__nav--next");

  var images = [];        // { src, alt } for the currently open carousel
  var index  = 0;
  var lastFocused = null;

  function show(i) {
    index = (i + images.length) % images.length;
    var item = images[index];
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    captionEl.textContent = item.alt || "";
  }

  function open(list, startIndex, trigger) {
    images = list;
    lastFocused = trigger;
    show(startIndex);
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    closeBtn.focus();
  }

  function close() {
    lightbox.hidden = true;
    imgEl.src = "";
    document.body.classList.remove("lightbox-open");
    if (lastFocused) lastFocused.focus();
  }

  // Turn every image in a marked carousel into a trigger, and build its own nav list.
  document.querySelectorAll(".carousel--lightbox").forEach(function (root) {
    var imgs = Array.prototype.slice.call(root.querySelectorAll(".carousel__slide img"));
    var list = imgs.map(function (img) { return { src: img.currentSrc || img.src, alt: img.alt }; });

    imgs.forEach(function (img, i) {
      img.classList.add("carousel__trigger");
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", (img.alt || "Image") + " — view larger");

      img.addEventListener("click", function () { open(list, i, img); });
      img.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(list, i, img); }
      });
    });
  });

  prevBtn.addEventListener("click", function () { show(index - 1); });
  nextBtn.addEventListener("click", function () { show(index + 1); });

  lightbox.querySelectorAll("[data-close]").forEach(function (el) {
    el.addEventListener("click", close);
  });

  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape")     close();
    if (e.key === "ArrowRight") show(index + 1);
    if (e.key === "ArrowLeft")  show(index - 1);
  });
})();