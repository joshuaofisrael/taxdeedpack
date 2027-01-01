(function () {
  var STORAGE_KEY = "tdp_cookie_consent_v1";
  var GA_ID = "G-702DE55215";
  var CF_TOKEN = "db9e79b7b3714930a77698b5920f2702";
  var GOAT_URL = "https://taxdeedpack.goatcounter.com/count";

  var state = {
    choice: null,
    loaded: false,
  };

  function readStored() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      return null;
    }
  }

  function writeStored(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (err) {
      /* ignore quota / private mode */
    }
  }

  function clearStored() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      /* ignore */
    }
  }

  function gpcEnabled() {
    try {
      return navigator.globalPrivacyControl === true;
    } catch (err) {
      return false;
    }
  }

  function stripPersonalLocation() {
    try {
      var clean = window.location.origin + window.location.pathname;
      return clean;
    } catch (err) {
      return undefined;
    }
  }

  function ensureGtagStub() {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
    }
  }

  function setConsentDefaultsDenied() {
    ensureGtagStub();
    window.gtag("consent", "default", {
      ad_storage: "denied",
      analytics_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      wait_for_update: 500,
    });
  }

  function updateConsent(granted) {
    ensureGtagStub();
    var value = granted ? "granted" : "denied";
    window.gtag("consent", "update", {
      ad_storage: value,
      analytics_storage: value,
      ad_user_data: value,
      ad_personalization: value,
    });
  }

  function loadScript(src, attrs) {
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        resolve();
        return;
      }
      var s = document.createElement("script");
      s.src = src;
      s.async = true;
      Object.keys(attrs || {}).forEach(function (key) {
        s.setAttribute(key, attrs[key]);
      });
      s.onload = function () {
        resolve();
      };
      s.onerror = function () {
        reject(new Error("Failed to load " + src));
      };
      document.head.appendChild(s);
    });
  }

  function loadNonessential() {
    if (state.loaded) return;
    state.loaded = true;
    ensureGtagStub();
    updateConsent(true);
    loadScript("https://www.googletagmanager.com/gtag/js?id=" + GA_ID)
      .then(function () {
        window.gtag("js", new Date());
        window.gtag("config", GA_ID, {
          anonymize_ip: true,
          page_location: stripPersonalLocation(),
          send_page_view: true,
        });
      })
      .catch(function () {
        /* analytics failure must not break the page */
      });

    loadScript("//gc.zgo.at/count.js", {
      "data-goatcounter": GOAT_URL,
    }).catch(function () {});

    var beacon = document.createElement("script");
    beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
    beacon.defer = true;
    beacon.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_TOKEN }));
    document.body.appendChild(beacon);
  }

  function unloadHint() {
    updateConsent(false);
    /* Scripts already injected cannot be fully unloaded; preference blocks future loads. */
  }

  function applyChoice(choice, persist) {
    state.choice = choice;
    if (persist) writeStored(choice);
    if (choice === "accept") {
      loadNonessential();
    } else {
      unloadHint();
      state.loaded = false;
    }
    renderBanner();
    renderFooterLink();
  }

  function clearAnalyticsCookies() {
    try {
      var cookies = document.cookie ? document.cookie.split(";") : [];
      cookies.forEach(function (part) {
        var name = part.split("=")[0].trim();
        if (!name) return;
        if (name.indexOf("_ga") === 0 || name.indexOf("_gid") === 0) {
          document.cookie =
            name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax";
        }
      });
    } catch (err) {
      /* ignore */
    }
  }

  function withdraw() {
    // Persist reject and reload so previously injected analytics tags are not kept alive.
    writeStored("reject");
    clearAnalyticsCookies();
    state.choice = "reject";
    state.loaded = false;
    updateConsent(false);
    window.location.reload();
  }

  function bannerHtml() {
    return (
      '<div class="consent-banner__inner wrap" role="dialog" aria-modal="false" aria-labelledby="consent-title">' +
      '<div class="consent-banner__copy">' +
      '<p id="consent-title"><strong>Cookies and analytics</strong></p>' +
      "<p>We use optional analytics (Google Analytics, GoatCounter, and Cloudflare Web Analytics) only if you accept. " +
      'Necessary site operation does not require these. See our <a href="' +
      privacyHref() +
      '">Privacy Policy</a>.</p>' +
      "</div>" +
      '<div class="consent-banner__actions">' +
      '<button type="button" class="btn btn-navy" data-consent="accept">Accept</button>' +
      '<button type="button" class="btn btn-outline" data-consent="reject">Reject</button>' +
      "</div></div>"
    );
  }

  function privacyHref() {
    var path = window.location.pathname || "";
    if (path.indexOf("/guides/") !== -1 || path.indexOf("/auctions/") !== -1) return "../privacy.html";
    if (path.indexOf("/contact") !== -1) return "/privacy.html";
    return "privacy.html";
  }

  function ensureBannerEl() {
    var el = document.getElementById("consent-banner");
    if (el) return el;
    el = document.createElement("div");
    el.id = "consent-banner";
    el.className = "consent-banner";
    el.hidden = true;
    el.innerHTML = bannerHtml();
    document.body.appendChild(el);
    el.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-consent]");
      if (!btn) return;
      applyChoice(btn.getAttribute("data-consent"), true);
    });
    return el;
  }

  function renderBanner() {
    var el = ensureBannerEl();
    var show = !state.choice;
    el.hidden = !show;
    el.setAttribute("aria-hidden", show ? "false" : "true");
  }

  function renderFooterLink() {
    var footers = document.querySelectorAll(".legal-footer p, .site-footer .wrap");
    footers.forEach(function (node) {
      if (node.querySelector("[data-cookie-settings]")) return;
      var link = document.createElement("a");
      link.href = "#cookie-settings";
      link.setAttribute("data-cookie-settings", "1");
      link.textContent = "Cookie settings";
      link.addEventListener("click", function (event) {
        event.preventDefault();
        withdraw();
      });
      var sep = document.createTextNode(" · ");
      node.appendChild(sep);
      node.appendChild(link);
    });
  }

  function init() {
    setConsentDefaultsDenied();
    if (gpcEnabled()) {
      applyChoice("reject", true);
      return;
    }
    var stored = readStored();
    if (stored === "accept" || stored === "reject") {
      applyChoice(stored, false);
      return;
    }
    state.choice = null;
    renderBanner();
    renderFooterLink();
  }

  window.TDPConsent = {
    accept: function () {
      applyChoice("accept", true);
    },
    reject: function () {
      applyChoice("reject", true);
    },
    withdraw: withdraw,
    getChoice: function () {
      return state.choice;
    },
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
