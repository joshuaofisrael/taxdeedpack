window.TAXDEEDPACK = Object.assign(
  {
    siteUrl: "https://taxdeedpack.com",
    // Quote requests post to FormSubmit; payment is arranged manually by email.
    requestEndpoint: "https://formsubmit.co/4497ee41a1200e746e967998473d21da",
    // LEGAL_HOLD_PAID_REPORTS remains true: no on-site payment. The quote form is allowed while held.
    legalHoldPaidReports:
      typeof window.LEGAL_HOLD_PAID_REPORTS === "boolean"
        ? window.LEGAL_HOLD_PAID_REPORTS
        : true,
  },
  window.TAXDEEDPACK || {},
);
