/* ==========================================================================
   my charm — Clean Lightweight Storefront Interactions
   Scroll hairline, instant category filters, Photo/Pin toggle,
   Reels carousel arrows, mute/unmute toggle, and Reel/Pin spotlight switcher.
   ========================================================================== */
(function () {
  "use strict";

  const progressBar = document.getElementById("scroll-progress-bar");
  if (progressBar) {
    const updateProgress = () => {
      const maxScroll = Math.max(
        1,
        Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) - window.innerHeight
      );
      const sy = window.scrollY || document.documentElement.scrollTop || 0;
      progressBar.style.transform = `scaleX(${Math.max(0, Math.min(1, sy / maxScroll)).toFixed(4)})`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  /* Category Filter Pills */
  const filterBtns = document.querySelectorAll("[data-filter]");
  const catalogCards = document.querySelectorAll(".card[data-category]");
  const countBadge = document.getElementById("filter-count");

  if (filterBtns.length && catalogCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        let shown = 0;
        catalogCards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const isGift = card.getAttribute("data-gift") === "1";
          const price = parseFloat(card.getAttribute("data-price") || "99");
          const match =
            filter === "all" ||
            filter === cat ||
            (filter === "gifts" && (cat === "gifts" || isGift)) ||
            (filter === "under15" && price <= 15.5);
          card.style.display = match ? "" : "none";
          if (match) shown++;
        });
        if (countBadge) {
          countBadge.textContent = `${shown} item${shown === 1 ? "" : "s"}`;
        }
      });
    });
  }

  /* Photo / Pin View Switcher */
  const viewToggleBtns = document.querySelectorAll("[data-view-mode]");
  if (viewToggleBtns.length && catalogCards.length) {
    viewToggleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-view-mode");
        viewToggleBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        catalogCards.forEach((card) => {
          const media = card.querySelector(".card-media");
          const img = card.querySelector(".card-media img");
          if (!media || !img) return;
          const pinSrc = img.getAttribute("data-pin-src");
          const photoSrc = img.getAttribute("data-photo-src");
          if (mode === "pin" && pinSrc) {
            img.src = pinSrc;
            media.classList.add("pin-ratio");
          } else if (mode === "photo" && photoSrc) {
            img.src = photoSrc;
            media.classList.remove("pin-ratio");
          }
        });
      });
    });
  }

  /* Horizontal Reels Strip Arrows */
  const reelStrip = document.querySelector(".reel-strip");
  document.querySelectorAll("[data-reel-scroll]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!reelStrip) return;
      const dir = parseInt(btn.getAttribute("data-reel-scroll") || "1", 10);
      reelStrip.scrollBy({ left: dir * 500, behavior: "smooth" });
    });
  });

  /* Reel Sound Toggle */
  document.querySelectorAll(".reel-sound-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const wrap = btn.closest(".reel-media, .spotlight-media");
      const vid = wrap ? wrap.querySelector("video") : null;
      if (!vid) return;
      vid.muted = !vid.muted;
      if (!vid.muted) vid.play().catch(() => {});
      btn.textContent = vid.muted ? "🔇" : "🔊";
    });
  });

  /* Product Spotlight Reel / Pin Media Switcher */
  document.querySelectorAll(".spotlight-media-tabs").forEach((tabGroup) => {
    const mediaBox = tabGroup.closest(".spotlight-media");
    const vid = mediaBox ? mediaBox.querySelector("video") : null;
    const img = mediaBox ? mediaBox.querySelector("img") : null;
    const soundBtn = mediaBox ? mediaBox.querySelector(".reel-sound-btn") : null;
    tabGroup.querySelectorAll(".media-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-media-tab");
        tabGroup.querySelectorAll(".media-tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (target === "reel" && vid && img) {
          vid.style.display = "block";
          img.style.display = "none";
          if (soundBtn) soundBtn.style.display = "";
          vid.play().catch(() => {});
        } else if (vid && img) {
          vid.pause();
          vid.style.display = "none";
          img.style.display = "block";
          if (soundBtn) soundBtn.style.display = "none";
        }
      });
    });
  });
})();
