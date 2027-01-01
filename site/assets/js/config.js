window.TAXDEEDPACK = Object.assign(
  {
    siteUrl: "https://taxdeedpack.com",
    // Live Stripe Payment Link: Tax Deed Due Diligence Research Pack, $149 USD.
    // Held while LEGAL_HOLD_PAID_REPORTS is true — do not accept new paid orders.
    paymentLink: "https://buy.stripe.com/28E5kE0jS9ole87d6wb3r1u",
    // Order intake copy (FormSubmit, delivers to joshuaofisrael@gmail.com).
    intakeEndpoint: "https://formsubmit.co/ajax/4497ee41a1200e746e967998473d21da",
    // Mirrors site/assets/js/legal-hold.js and wrangler LEGAL_HOLD_PAID_REPORTS.
    legalHoldPaidReports:
      typeof window.LEGAL_HOLD_PAID_REPORTS === "boolean"
        ? window.LEGAL_HOLD_PAID_REPORTS
        : true,
  },
  window.TAXDEEDPACK || {},
);
