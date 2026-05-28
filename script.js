(function () {
  const config = window.FUNNEL_CONFIG || {};
  const gumroadUrl = (config.gumroadUrl || "").trim();
  const waitlistEmail = config.waitlistEmail || "hello@example.com";

  document.querySelectorAll("[data-price]").forEach((el) => {
    el.textContent = config.price || "$27";
  });

  document.querySelectorAll("[data-launch-price]").forEach((el) => {
    el.textContent = config.launchPrice || "$17";
  });

  document.querySelectorAll(".buy-link").forEach((link) => {
    if (gumroadUrl) {
      link.href = gumroadUrl;
      link.setAttribute("data-gumroad-single-product", "true");
      return;
    }

    const subject = encodeURIComponent("Bandana-To-Business Gumroad launch");
    const body = encodeURIComponent("Send me the Bandana-To-Business Seller Kit when Gumroad is live.");
    link.href = `mailto:${waitlistEmail}?subject=${subject}&body=${body}`;
    link.classList.remove("gumroad-button");
  });

  const fallback = document.querySelector("[data-fallback-note]");
  if (fallback && gumroadUrl) {
    fallback.textContent = "Secure checkout opens through Gumroad.";
  }

  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", () => {
      const fallbackSrc = img.getAttribute("data-fallback");
      if (fallbackSrc && img.getAttribute("src") !== fallbackSrc) {
        img.setAttribute("src", fallbackSrc);
      }
    });
  });
})();
