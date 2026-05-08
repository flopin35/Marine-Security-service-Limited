/* ============================================================
   Marine Security Services — site script
   ============================================================ */

// ⚠️ EDIT THESE TWO CONSTANTS BEFORE GOING LIVE
const WHATSAPP_NUMBER = "233000000000"; // International format, no + sign
const PHONE_DISPLAY   = "+233 XXX XXX XXX";

// Shared config used by assistant.js and other modules
window.MARINE_CONFIG = {
  WHATSAPP_NUMBER: WHATSAPP_NUMBER,
  PHONE_DISPLAY: PHONE_DISPLAY,
  // Gemini API key — restrict it to your domain in Google Cloud Console for safety
  GEMINI_API_KEY: "AIzaSyCaXSeFkNw3XJaTaU7NTsISJ5IataarA_M",
  GEMINI_MODEL: "gemini-2.0-flash"
};

(function () {
  // -------- Mobile nav toggle --------
  const toggle = document.querySelector(".nav-toggle");
  const mobile = document.querySelector(".nav-mobile");
  if (toggle && mobile) {
    toggle.addEventListener("click", () => {
      mobile.classList.toggle("open");
      const expanded = mobile.classList.contains("open");
      toggle.setAttribute("aria-expanded", String(expanded));
    });
    mobile.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => mobile.classList.remove("open"));
    });
  }

  // -------- Scroll reveal --------
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll("section").forEach((sec) => {
      sec.classList.add("reveal");
      observer.observe(sec);
    });
  }

  // -------- Back to top --------
  const backTop = document.querySelector(".back-top");
  if (backTop) {
    const onScroll = () => {
      if (window.scrollY > 480) backTop.classList.add("visible");
      else backTop.classList.remove("visible");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // -------- Insert dynamic phone numbers --------
  document.querySelectorAll("[data-phone]").forEach((el) => {
    el.textContent = PHONE_DISPLAY;
  });
  document.querySelectorAll("[data-wa-link]").forEach((a) => {
    const text = a.getAttribute("data-wa-text") || "Hello Marine Security";
    a.setAttribute(
      "href",
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    );
  });

  // -------- Request form -> WhatsApp --------
  const form = document.getElementById("requestForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const get = (id) => (document.getElementById(id) || {}).value || "";
      const name     = get("name");
      const phone    = get("phone");
      const service  = get("service");
      const location = get("location");
      const date     = get("date");
      const notes    = get("notes");

      const lines = [
        "*New Security Request*",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service: ${service}`,
        `Location: ${location}`,
        `Date: ${date}`,
      ];
      if (notes) lines.push(`Notes: ${notes}`);

      const message = lines.join("\n");
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        message
      )}`;
      window.open(url, "_blank");
    });
  }
})();
