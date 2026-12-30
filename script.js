/* =========================================================
   Inba Global Ventures — interactions
   ========================================================= */

(function () {
  "use strict";

  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const toTop = document.getElementById("toTop");
  const form = document.getElementById("contactForm");
  const formError = document.getElementById("formError");
  const toast = document.getElementById("toast");
  const yearEl = document.getElementById("year");

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Header state + back-to-top button on scroll */
  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(function () {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("scrolled", y > 24);
      if (toTop) toTop.classList.toggle("visible", y > 500);
      scrollTicking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile navigation */
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  /* Scroll-driven reveal animations */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -60px 0px", threshold: 0.08 }
    );
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("visible"); });
  }

  /* Back to top */
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Toast helper */
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  /* Copy email / phone */
  document.querySelectorAll(".copy-btn").forEach(function (button) {
    button.addEventListener("click", async function () {
      const value = button.getAttribute("data-copy") || "";
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const temp = document.createElement("textarea");
          temp.value = value;
          temp.setAttribute("readonly", "");
          temp.style.position = "fixed";
          temp.style.opacity = "0";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        showToast("Copied to clipboard");
      } catch (err) {
        showToast("Could not copy — please select the text manually");
      }
    });
  });

  /* Enquiry form: validate, then hand off to the visitor's email app.
     No backend and no data is stored anywhere. */
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameField = document.getElementById("name");
      const emailField = document.getElementById("email");
      const messageField = document.getElementById("message");
      const countryField = document.getElementById("country");
      const companyField = document.getElementById("company");
      const websiteField = document.getElementById("website");
      const serviceField = document.getElementById("service");
      const sectorField = document.getElementById("sector");
      const timelineField = document.getElementById("timeline");
      const detailsField = document.getElementById("details");

      const name = nameField.value.trim();
      const email = emailField.value.trim();
      const message = messageField.value.trim();
      const country = countryField.value.trim();
      const company = companyField.value.trim();
      const website = websiteField.value.trim();
      const service = serviceField.value;
      const sector = sectorField.value.trim();
      const timeline = timelineField.value;
      const details = detailsField.value.trim();

      [nameField, emailField, messageField, countryField].forEach(function (field) {
        field.classList.remove("invalid");
      });

      const problems = [];
      if (!name) { problems.push("Please enter your name."); nameField.classList.add("invalid"); }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        problems.push("Please enter a valid email address.");
        emailField.classList.add("invalid");
      }
      if (!country) { problems.push("Please enter your country."); countryField.classList.add("invalid"); }
      if (!message) { problems.push("Please tell us what you want to accomplish in India."); messageField.classList.add("invalid"); }
      const consentField = document.getElementById("consent");
      if (consentField && !consentField.checked) {
        problems.push("Please agree to be contacted and accept the Privacy Notice.");
      }

      if (formError) {
        formError.hidden = problems.length === 0;
        formError.textContent = problems.join(" ");
      }
      if (problems.length) return;

      const subject = "Requirement — " + service + " — Inba Global Ventures";
      const bodyLines = [
        "Hello Inba Global Ventures,",
        "",
        "I would like to discuss: " + service,
        "",
        "Name: " + name,
        "Business email: " + email,
        "Country: " + country
      ];
      if (company) bodyLines.push("Company: " + company);
      if (website) bodyLines.push("Website: " + website);
      if (sector) bodyLines.push("Product / industry / sector: " + sector);
      bodyLines.push(
        "Expected timeline: " + timeline,
        "",
        "What I am looking to accomplish in India:",
        message
      );
      if (details) bodyLines.push("", "Additional details or documents:", details);
      bodyLines.push("", "Regards,", name);
      const body = bodyLines.join("\n");

      window.location.href =
        "mailto:arulmuruga.ad@gmail.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      showToast("Opening your email app…");
    });
  }

  /* Internal checklists: live completion count and reset */
  document.querySelectorAll("[data-checklist]").forEach(function (list) {
    const boxes = Array.prototype.slice.call(list.querySelectorAll('input[type="checkbox"]'));
    if (!boxes.length) return;
    const counter = document.getElementById("launchProgress");
    const counterStrong = counter ? counter.querySelector("strong") : null;

    function updateCount() {
      if (!counterStrong) return;
      const done = boxes.filter(function (box) { return box.checked; }).length;
      counterStrong.textContent = done + "/" + boxes.length;
    }

    boxes.forEach(function (box) { box.addEventListener("change", updateCount); });
    updateCount();

    document.querySelectorAll('[data-reset-checklist="' + list.id + '"]').forEach(function (button) {
      button.addEventListener("click", function () {
        boxes.forEach(function (box) { box.checked = false; });
        updateCount();
        showToast("Checklist reset");
      });
    });
  });
})();
