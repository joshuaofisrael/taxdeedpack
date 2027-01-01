(function () {
  const toggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
  }
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  document.querySelectorAll('a[href*="order"]').forEach(function (link) {
    const text = (link.textContent || "").trim().toLowerCase();
    if (
      text.indexOf("order for $149") !== -1 ||
      text.indexOf("pay $149") !== -1 ||
      text === "start an order" ||
      text === "go to the order form" ||
      text === "order a research pack" ||
      text === "order" ||
      text.indexOf("optional custom research") !== -1
    ) {
      link.textContent = "Request a report";
      link.classList.remove("btn-gold");
      if (link.classList.contains("btn")) {
        link.classList.add("btn-outline");
      }
    }
  });
})();
