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

  const hold =
    window.LEGAL_HOLD_PAID_REPORTS === true ||
    (window.TAXDEEDPACK && window.TAXDEEDPACK.legalHoldPaidReports === true);

  if (hold) {
    document.documentElement.setAttribute("data-legal-hold-paid-reports", "1");
    document.querySelectorAll('a[href*="order.html"]').forEach(function (link) {
      const text = (link.textContent || "").trim().toLowerCase();
      if (
        text.indexOf("order for $149") !== -1 ||
        text === "start an order" ||
        text === "go to the order form" ||
        text === "order a research pack" ||
        text === "order"
      ) {
        link.textContent = "Paid reports";
        link.classList.remove("btn-gold");
        if (link.classList.contains("btn")) {
          link.classList.add("btn-outline");
        }
      }
    });
  }
})();
