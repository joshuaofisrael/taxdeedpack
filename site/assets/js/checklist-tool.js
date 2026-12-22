(function () {
  const STORAGE_KEY = "tdp-dd-checklist-v1";
  const form = document.getElementById("checklist-form");
  if (!form) return;

  const items = Array.from(form.querySelectorAll("[data-check-id]"));
  const summary = document.getElementById("checklist-summary");
  const progress = document.getElementById("checklist-progress");
  const progressLabel = document.getElementById("checklist-progress-label");
  const parcel = document.getElementById("parcelLabel");
  const county = document.getElementById("countyLabel");
  const state = document.getElementById("stateLabel");
  const saleDate = document.getElementById("saleDateLabel");

  function snapshot() {
    return {
      parcel: parcel.value.trim(),
      county: county.value.trim(),
      state: state.value.trim(),
      saleDate: saleDate.value,
      savedAt: new Date().toISOString(),
      items: items.map(function (row) {
        const id = row.getAttribute("data-check-id");
        return {
          id: id,
          title: row.querySelector("strong").textContent,
          done: row.querySelector("input[type=checkbox]").checked,
          status: row.querySelector("select").value,
          notes: row.querySelector("textarea").value.trim(),
        };
      }),
    };
  }

  function apply(data) {
    if (!data) return;
    parcel.value = data.parcel || "";
    county.value = data.county || "";
    state.value = data.state || "";
    saleDate.value = data.saleDate || "";
    (data.items || []).forEach(function (item) {
      const row = form.querySelector('[data-check-id="' + item.id + '"]');
      if (!row) return;
      row.querySelector("input[type=checkbox]").checked = !!item.done;
      row.querySelector("select").value = item.status || "open";
      row.querySelector("textarea").value = item.notes || "";
    });
  }

  function render() {
    const data = snapshot();
    const done = data.items.filter(function (item) { return item.done; }).length;
    const flagged = data.items.filter(function (item) { return item.status === "flag"; }).length;
    const unknown = data.items.filter(function (item) { return item.status === "unknown"; }).length;
    const pct = Math.round((done / data.items.length) * 100);
    progress.style.width = pct + "%";
    progressLabel.textContent = done + " of " + data.items.length + " items checked · " + flagged + " flagged · " + unknown + " still unknown";

    const lines = [];
    lines.push("Tax Deed Pack due diligence worksheet");
    lines.push("Parcel: " + (data.parcel || "(not entered)"));
    lines.push("County / state: " + (data.county || "(county)") + ", " + (data.state || "(state)"));
    lines.push("Sale date: " + (data.saleDate || "(not entered)"));
    lines.push("Saved: " + data.savedAt);
    lines.push("");
    data.items.forEach(function (item, index) {
      lines.push((index + 1) + ". [" + (item.done ? "x" : " ") + "] " + item.title + " — " + item.status);
      if (item.notes) lines.push("    Notes: " + item.notes);
    });
    lines.push("");
    lines.push("This worksheet is a personal research aid. It is not a title search, appraisal, or bid recommendation.");
    summary.textContent = lines.join("\n");
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  try {
    apply(JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"));
  } catch (err) {
    /* ignore corrupt storage */
  }

  form.addEventListener("input", render);
  form.addEventListener("change", render);

  document.getElementById("print-checklist").addEventListener("click", function () {
    window.print();
  });

  document.getElementById("download-checklist").addEventListener("click", function () {
    const blob = new Blob([summary.textContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tax-deed-due-diligence-summary.txt";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("reset-checklist").addEventListener("click", function () {
    localStorage.removeItem(STORAGE_KEY);
    form.reset();
    render();
  });

  render();
})();
