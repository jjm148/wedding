// ==========================================================
// Wedding site v1 – behaviour
// ==========================================================

// EDIT THIS: set the ceremony date/time (local time) to show a countdown.
// Example: "2027-10-16T11:30:00". Leave as null to hide the countdown.
const WEDDING_DATE = null;

(function () {
  "use strict";

  const header = document.getElementById("siteHeader");
  const nav = document.getElementById("siteNav");
  const toggle = document.getElementById("navToggle");
  const navLinks = Array.from(nav.querySelectorAll("a"));

  // ---- Mobile menu ----
  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Close the menu after choosing a link, or pressing Escape
  navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  // ---- Solid header once the page scrolls past the top ----
  function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // ---- Highlight the nav link for the section in view ----
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
            });
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // ---- Countdown ----
  const countdownEl = document.getElementById("countdown");

  function updateCountdown() {
    const diff = new Date(WEDDING_DATE) - new Date();
    if (diff <= 0) {
      countdownEl.textContent = "Today is the day!";
      return false;
    }
    const days = Math.floor(diff / 86400000);
    countdownEl.textContent = days === 1 ? "1 day to go" : days + " days to go";
    return true;
  }

  if (WEDDING_DATE && !Number.isNaN(new Date(WEDDING_DATE).getTime())) {
    countdownEl.hidden = false;
    if (updateCountdown()) {
      // Days only, so refreshing once an hour is plenty
      setInterval(updateCountdown, 3600000);
    }
  }
})();
