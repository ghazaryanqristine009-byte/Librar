(function () {
  "use strict";

  /* ---------- Rows of book spines ---------- */
  var spineColors = ["#7a2e2e", "#2f4f6f", "#4a5d3a", "#8a6a2b", "#3b3a52", "#6b3f55", "#a8553a", "#26504a", "#c9b98a"];

  function buildShelf(el, count) {
    var seed = 7;
    function rand() {                      /* fixed sequence so the shelf looks the same every visit */
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    }
    for (var i = 0; i < count; i++) {
      var b = document.createElement("span");
      b.className = "book";
      b.style.height = 55 + Math.round(rand() * 45) + "%";
      b.style.background = spineColors[Math.floor(rand() * spineColors.length)];
      b.style.flexGrow = (0.7 + rand() * 0.8).toFixed(2);
      el.appendChild(b);
    }
  }
  document.querySelectorAll(".shelf").forEach(function (s) {
    buildShelf(s, s.id === "heroShelf" ? 46 : 22);
  });

  /* ---------- Elements ---------- */
  var photo = document.getElementById("libraryPhoto");
  var video = document.getElementById("libraryVideo");
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var toggleBtn = document.getElementById("toggleVideo");

  function missingOf(media) { return media.parentNode.querySelector(".missing"); }
  function showMissing(media) { media.hidden = true; missingOf(media).hidden = false; }
  function showMedia(media) { media.hidden = false; missingOf(media).hidden = true; }

  /* Missing files fall back to the shelf illustration */
  photo.addEventListener("error", function () { showMissing(photo); });
  video.querySelector("source").addEventListener("error", function () { showMissing(video); });

  /* ---------- Photo lightbox ---------- */
  function openLightbox() {
    if (photo.hidden) return;
    lightboxImg.src = photo.currentSrc || photo.src;
    lightboxImg.alt = photo.alt;
    lightbox.showModal();
  }
  photo.addEventListener("click", openLightbox);
  document.getElementById("openPhoto").addEventListener("click", openLightbox);
  document.getElementById("closeLightbox").addEventListener("click", function () { lightbox.close(); });
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) lightbox.close(); });

  /* ---------- Video play / pause ---------- */
  toggleBtn.addEventListener("click", function () {
    if (video.hidden) return;
    if (video.paused) { video.play(); } else { video.pause(); }
  });
  video.addEventListener("play", function () { toggleBtn.textContent = "Pause"; });
  video.addEventListener("pause", function () { toggleBtn.textContent = "Play"; });

  /* ---------- Preview your own files ---------- */
  document.getElementById("photoInput").addEventListener("change", function (e) {
    var file = e.target.files[0];
    if (!file) return;
    photo.src = URL.createObjectURL(file);
    showMedia(photo);
  });
  document.getElementById("videoInput").addEventListener("change", function (e) {
    var file = e.target.files[0];
    if (!file) return;
    video.removeAttribute("poster");
    video.src = URL.createObjectURL(file);
    video.load();
    showMedia(video);
  });

  /* ---------- Active nav link ---------- */
  var links = document.querySelectorAll(".top nav a");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-40% 0px -50% 0px" });
    document.querySelectorAll(".block").forEach(function (s) { io.observe(s); });
  }
})();
