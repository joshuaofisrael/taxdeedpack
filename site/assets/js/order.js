(function () {
  const form = document.getElementById("request-form");
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  function clean(v, max) {
    return String(v || "").replace(/[<>]/g, "").trim().slice(0, max);
  }

  if (params.get("county") && form.county && !form.county.value) {
    form.county.value = clean(params.get("county"), 80);
  }
  if (params.get("state") && form.state && !form.state.value) {
    form.state.value = clean(params.get("state"), 40).toUpperCase();
  }
  if ((params.get("apn") || params.get("parcel")) && form.parcel && !form.parcel.value) {
    form.parcel.value = clean(params.get("apn") || params.get("parcel"), 120);
  }
  if (params.get("auction_date") && form.auction_date && !form.auction_date.value) {
    form.auction_date.value = clean(params.get("auction_date"), 80);
  }

  form.addEventListener("submit", function (event) {
    const errorEl = document.getElementById("form-error");
    if (errorEl) errorEl.textContent = "";
    if (form._honey && form._honey.value) {
      event.preventDefault();
      return;
    }
    if (!form.request_ack || !form.request_ack.checked) {
      event.preventDefault();
      if (errorEl) {
        errorEl.textContent = "Please confirm the quote-request acknowledgment before submitting.";
      }
      return;
    }
    if (!form.email.value.trim()) {
      event.preventDefault();
      if (errorEl) errorEl.textContent = "Email is required.";
    }
  });
})();
