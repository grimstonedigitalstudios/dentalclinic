/* Clarity Dental Studio — Lightweight Frontend Interactivity */

(function () {
  "use strict";

  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const treatmentCards = document.querySelectorAll(".treatment-card");
  const bookButtons = document.querySelectorAll("[data-book]");
  const treatmentSelect = document.getElementById("treatment");
  const bookingForm = document.getElementById("booking-form");
  const bookingStatus = document.getElementById("booking-status");
  const dateInput = document.getElementById("patient-date");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // Mobile nav toggle
  function closeMenu() {
    if (!siteNav || !menuToggle) return;
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = siteNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  // Treatment filter tabs
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const selected = btn.getAttribute("data-filter") || "all";

      filterBtns.forEach(function (other) {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", String(active));
      });

      treatmentCards.forEach(function (card) {
        const cat = card.getAttribute("data-cat");
        card.hidden = !(selected === "all" || cat === selected);
      });
    });
  });

  // Pre-select treatment & scroll to booking form
  bookButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const chosen = btn.getAttribute("data-book") || "";
      if (treatmentSelect && chosen) {
        treatmentSelect.value = chosen;
      }
      const target = document.getElementById("book");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      window.setTimeout(function () {
        const nameInput = document.getElementById("patient-name");
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 420);
    });
  });

  // Appointment request preview validation
  if (bookingForm && bookingStatus) {
    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = bookingForm.name.value.trim();
      const phone = bookingForm.phone.value.trim();
      const digits = phone.replace(/\D/g, "");
      const treatment = bookingForm.treatment.value;
      const session = bookingForm.session.value;

      bookingStatus.classList.remove("is-error", "is-success");

      if (!name) {
        bookingStatus.textContent = "Please enter the patient's name.";
        bookingStatus.classList.add("is-error");
        bookingForm.name.focus();
        return;
      }

      if (digits.length < 10) {
        bookingStatus.textContent = "Please enter a valid 10-digit mobile number.";
        bookingStatus.classList.add("is-error");
        bookingForm.phone.focus();
        return;
      }

      bookingStatus.textContent =
        "Demo request received for " +
        name +
        " — " +
        treatment +
        " (" +
        session +
        "). Connect WhatsApp or Web3Forms before launching for a live clinic.";
      bookingStatus.classList.add("is-success");
      bookingForm.reset();
    });
  }

  // Subtle scroll reveals
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length > 0) {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
