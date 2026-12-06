/* Morning-after label for dated tax deed sales.
   Static HTML is stamped from site/data/auctions.json.
   This script covers the gap if a page is still open after sale day
   and before the next stamp. America/New_York calendar date. */
(function () {
  var today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());

  function isPast(end) {
    return Boolean(end) && today > end;
  }

  document.querySelectorAll("[data-sale-end]").forEach(function (root) {
    if (!isPast(root.getAttribute("data-sale-end"))) return;
    var kicker = root.querySelector("[data-kicker]");
    if (!kicker && root === document.body) {
      kicker = document.querySelector("[data-kicker]");
    }
    if (kicker && /upcoming/i.test(kicker.textContent || "")) {
      kicker.textContent = "Past county auction";
    }
    root.querySelectorAll("[data-order-by]").forEach(function (el) {
      el.hidden = true;
    });
    root.querySelectorAll("[data-passed-note]").forEach(function (el) {
      el.hidden = false;
    });
  });

  var pastList = document.getElementById("past-auction-list");
  if (!pastList) return;
  document.querySelectorAll("[data-upcoming-until]").forEach(function (card) {
    if (!isPast(card.getAttribute("data-upcoming-until"))) return;
    if (card.parentElement === pastList) return;
    card.querySelectorAll("[data-order-by]").forEach(function (el) {
      el.hidden = true;
    });
    card.querySelectorAll("[data-passed-note]").forEach(function (el) {
      el.hidden = false;
    });
    pastList.appendChild(card);
  });
})();
