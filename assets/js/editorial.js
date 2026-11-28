/* Editorial UI interactions: Mobile Drawer, Publication Drawers, BibTeX Copy, Filters, Lightbox, WeChat Modal */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    /* 1. Mobile Navigation Drawer & Mobile Theme Toggle */
    const mobileToggle = document.getElementById("ed-mobile-toggle");
    const mobileDrawer = document.getElementById("ed-mobile-drawer");
    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener("click", function () {
        const isOpen = mobileDrawer.classList.toggle("is-open");
        mobileToggle.setAttribute("aria-expanded", String(isOpen));
      });
    }
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (typeof toggleThemeSetting === "function") toggleThemeSetting();
      });
    });

    /* 2. Publication Abstract & BibTeX Toggles + Copy */
    document.querySelectorAll("[data-drawer-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const targetId = btn.getAttribute("data-drawer-target");
        const drawer = document.getElementById(targetId);
        if (!drawer) return;
        const card = btn.closest(".ed-pub-item") || btn.closest(".ed-pub-card");
        const willOpen = !drawer.classList.contains("is-open");
        if (card) {
          card.querySelectorAll(".ed-pub-drawer.is-open").forEach(function (el) {
            el.classList.remove("is-open");
          });
        }
        if (willOpen) {
          drawer.classList.add("is-open");
        }
      });
    });

    document.querySelectorAll("[data-copy-bib]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const targetId = btn.getAttribute("data-copy-bib");
        const pre = document.getElementById(targetId);
        if (!pre || !navigator.clipboard) return;
        navigator.clipboard.writeText(pre.textContent.trim()).then(function () {
          const prev = btn.textContent;
          btn.textContent = "Copied!";
          btn.classList.add("is-copied");
          setTimeout(function () {
            btn.textContent = prev;
            btn.classList.remove("is-copied");
          }, 1600);
        });
      });
    });

    /* 3. Client-side Category / Album Filter Pills */
    document.querySelectorAll("[data-filter-group]").forEach(function (bar) {
      const groupName = bar.getAttribute("data-filter-group");
      const items = document.querySelectorAll('[data-filter-item="' + groupName + '"]');
      const buttons = bar.querySelectorAll("[data-filter-value]");

      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const value = btn.getAttribute("data-filter-value");
          buttons.forEach(function (b) {
            b.classList.toggle("is-active", b === btn);
          });
          items.forEach(function (item) {
            const tags = (item.getAttribute("data-filter-tags") || "")
              .toLowerCase()
              .split(",")
              .map(function (s) { return s.trim(); });
            const match = value === "all" || tags.includes(value.toLowerCase());
            item.classList.toggle("is-hidden", !match);
          });
        });
      });
    });

    /* 4. Custom Editorial Lightbox */
    const lightbox = document.getElementById("ed-lightbox");
    const triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
    if (lightbox && triggers.length > 0) {
      const lbImg = document.getElementById("ed-lightbox-img");
      const lbTitle = document.getElementById("ed-lightbox-title");
      const lbCaption = document.getElementById("ed-lightbox-caption");
      const lbExif = document.getElementById("ed-lightbox-exif");
      const lbClose = document.getElementById("ed-lightbox-close");
      const lbPrev = document.getElementById("ed-lightbox-prev");
      const lbNext = document.getElementById("ed-lightbox-next");
      let activeList = triggers;
      let currentIndex = 0;

      function renderSlide(idx) {
        if (!activeList.length) return;
        currentIndex = (idx + activeList.length) % activeList.length;
        const el = activeList[currentIndex];
        lbImg.src = el.getAttribute("data-lightbox-src") || "";
        lbImg.alt = el.getAttribute("data-lightbox-title") || "";
        lbTitle.textContent = el.getAttribute("data-lightbox-title") || "";
        lbCaption.textContent = el.getAttribute("data-lightbox-caption") || "";
        const loc = el.getAttribute("data-lightbox-location") || "";
        const cam = el.getAttribute("data-lightbox-camera") || "";
        const metaParts = [loc, cam, (currentIndex + 1) + " / " + activeList.length].filter(Boolean);
        lbExif.textContent = metaParts.join(" · ");
      }

      function openLightbox(trigger) {
        activeList = triggers.filter(function (el) {
          return !el.classList.contains("is-hidden");
        });
        const idx = activeList.indexOf(trigger);
        renderSlide(idx >= 0 ? idx : 0);
        lightbox.classList.add("is-open");
        document.body.style.overflow = "hidden";
      }

      function closeLightbox() {
        lightbox.classList.remove("is-open");
        document.body.style.overflow = "";
      }

      triggers.forEach(function (el) {
        el.addEventListener("click", function () {
          openLightbox(el);
        });
      });

      if (lbClose) lbClose.addEventListener("click", closeLightbox);
      if (lbPrev) lbPrev.addEventListener("click", function () { renderSlide(currentIndex - 1); });
      if (lbNext) lbNext.addEventListener("click", function () { renderSlide(currentIndex + 1); });

      lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) closeLightbox();
      });

      document.addEventListener("keydown", function (e) {
        if (!lightbox.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") renderSlide(currentIndex - 1);
        if (e.key === "ArrowRight") renderSlide(currentIndex + 1);
      });
    }

    /* 5. WeChat QR Modal */
    const wechatModal = document.getElementById("ed-wechat-modal");
    const wechatClose = document.getElementById("ed-wechat-close");
    document.querySelectorAll("[data-open-wechat]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        if (wechatModal) {
          wechatModal.classList.add("is-open");
          document.body.style.overflow = "hidden";
        }
      });
    });

    function closeWechat() {
      if (wechatModal) {
        wechatModal.classList.remove("is-open");
        document.body.style.overflow = "";
      }
    }

    if (wechatClose) wechatClose.addEventListener("click", closeWechat);
    if (wechatModal) {
      wechatModal.addEventListener("click", function (e) {
        if (e.target === wechatModal) closeWechat();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && wechatModal.classList.contains("is-open")) closeWechat();
      });
    }
  });
})();
