(function () {
  const form = document.getElementById("bid-form");
  if (!form) return;

  const fields = [
    "openingBid",
    "plannedBid",
    "survivingGovLiens",
    "hoaCatchup",
    "quietTitle",
    "titleWork",
    "rehab",
    "monthlyCarry",
    "holdMonths",
    "sellingCostsPct",
    "targetResale",
    "targetMarginPct",
  ];

  function num(id) {
    const value = Number(document.getElementById(id).value);
    return Number.isFinite(value) ? value : 0;
  }

  function money(n) {
    return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  }

  function setText(id, value) {
    document.getElementById(id).textContent = value;
  }

  function compute() {
    const plannedBid = num("plannedBid");
    const cashIn =
      plannedBid +
      num("survivingGovLiens") +
      num("hoaCatchup") +
      num("quietTitle") +
      num("titleWork") +
      num("rehab") +
      num("monthlyCarry") * num("holdMonths");
    const sellingCosts = num("targetResale") * (num("sellingCostsPct") / 100);
    const netAtResale = num("targetResale") - sellingCosts;
    const profit = netAtResale - cashIn;
    const margin = num("targetResale") > 0 ? (profit / num("targetResale")) * 100 : 0;
    const maxCash = netAtResale * (1 - num("targetMarginPct") / 100);
    const otherCosts = cashIn - plannedBid;
    const ceiling = Math.max(0, maxCash - otherCosts);
    const opening = num("openingBid");

    setText("out-cash-in", money(cashIn));
    setText("out-carry", money(num("monthlyCarry") * num("holdMonths")));
    setText("out-sell-costs", money(sellingCosts));
    setText("out-net", money(netAtResale));
    setText("out-profit", money(profit));
    setText("out-margin", margin.toFixed(1) + "%");
    setText("out-ceiling", money(ceiling));
    setText(
      "out-note",
      plannedBid > ceiling
        ? "The planned bid is above the worksheet ceiling for the margin you entered. Recheck liens, title cost, and resale assumptions before sale day."
        : plannedBid < opening
          ? "The planned bid is below the opening figure you entered. Confirm the published opening bid with the county before relying on this sheet."
          : "The planned bid sits at or under the worksheet ceiling for the numbers you typed. This is a planning sheet only, not a recommended or maximum bid."
    );
  }

  form.addEventListener("input", compute);
  document.getElementById("print-calc").addEventListener("click", function () {
    window.print();
  });
  compute();
})();
