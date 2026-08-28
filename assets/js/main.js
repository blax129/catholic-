(function () {
  "use strict";

  var APPROVED_IMAGE_PREFIX = "assets/approved/recipients/";

  function config() {
    return window.WHRA_CONFIG || {};
  }

  function recipients() {
    return Array.isArray(window.WHRA_RECIPIENTS) ? window.WHRA_RECIPIENTS : [];
  }

  function hasText(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function isPublishable(record) {
    if (!record || record.published !== true || record.photoConsent !== true) {
      return false;
    }
    if (!hasText(record.imagePath) || record.imagePath.indexOf("..") !== -1) {
      return false;
    }
    if (record.imagePath.indexOf(APPROVED_IMAGE_PREFIX) !== 0) {
      return false;
    }
    if (!hasText(record.name) || !hasText(record.alt)) {
      return false;
    }
    return hasText(record.quote) || hasText(record.story);
  }

  function publishableRecipients() {
    return recipients().filter(isPublishable);
  }

  function shouldShowStoriesNav() {
    if (publishableRecipients().length > 0) {
      return true;
    }
    return config().production === false;
  }

  function setYear() {
    var nodes = document.querySelectorAll(".js-year");
    var year = String(new Date().getFullYear());
    for (var i = 0; i < nodes.length; i += 1) {
      nodes[i].textContent = year;
    }
  }

  function isConfiguredEmail(value) {
    if (!hasText(value)) {
      return false;
    }
    var trimmed = value.trim();
    if (/^TODO/i.test(trimmed)) {
      return false;
    }
    return trimmed.indexOf("@") !== -1;
  }

  function setSupportEmail() {
    var nodes = document.querySelectorAll(".js-support-email");
    var email = config().supportEmail;
    var fallback = "info@catholiccharitiesusa.org";

    for (var i = 0; i < nodes.length; i += 1) {
      var node = nodes[i];
      node.replaceChildren();
      var address = isConfiguredEmail(email) ? email.trim() : fallback;
      var link = document.createElement("a");
      link.href = "mailto:" + address;
      link.textContent = address;
      node.appendChild(link);
    }
  }

  function setSupportPhone() {
    var nodes = document.querySelectorAll(".js-support-phone");
    var phone = config().supportPhone || "703-549-1390";
    var href = config().supportPhoneHref || "tel:+17035491390";
    for (var i = 0; i < nodes.length; i += 1) {
      var node = nodes[i];
      node.replaceChildren();
      var link = document.createElement("a");
      link.href = href;
      link.textContent = phone;
      node.appendChild(link);
    }
  }

  function initPartnerLogos() {
    var imgs = document.querySelectorAll(".footer-logos img");
    for (var i = 0; i < imgs.length; i += 1) {
      imgs[i].addEventListener("error", function () {
        this.hidden = true;
      });
    }
  }

  function setCurrentNav() {
    var path = window.location.pathname || "";
    var file = path.split("/").pop();
    if (!file || file === "/") {
      file = "index.html";
    }
    var links = document.querySelectorAll('.site-nav a, .footer-nav a');
    for (var i = 0; i < links.length; i += 1) {
      var href = links[i].getAttribute("href") || "";
      var hrefFile = href.split("/").pop();
      if (hrefFile === file || (file === "index.html" && (href === "/" || hrefFile === "index.html" || hrefFile === ""))) {
        if (links[i].closest(".site-nav")) {
          links[i].setAttribute("aria-current", "page");
        }
      }
    }
  }

  function setStoriesNav() {
    var show = shouldShowStoriesNav();
    var items = document.querySelectorAll(".js-stories-nav");
    for (var i = 0; i < items.length; i += 1) {
      items[i].hidden = !show;
    }
  }

  function escapeText(value) {
    return String(value);
  }

  function recipientCard(record, headingLevel) {
    var article = document.createElement("article");
    article.className = "story-card";
    var headingTag = headingLevel || "h3";

    var img = document.createElement("img");
    img.src = record.imagePath.replace(/^\//, "");
    img.alt = escapeText(record.alt);
    img.width = 640;
    img.height = 480;
    img.loading = "lazy";
    img.decoding = "async";
    article.appendChild(img);

    var body = document.createElement("div");
    body.className = "story-card__body";

    var heading = document.createElement(headingTag);
    heading.textContent = record.name;
    body.appendChild(heading);

    var metaParts = [];
    if (hasText(record.location)) {
      metaParts.push(record.location);
    }
    if (hasText(record.monthLabel)) {
      metaParts.push(record.monthLabel);
    }
    if (metaParts.length) {
      var meta = document.createElement("p");
      meta.className = "muted";
      meta.textContent = metaParts.join(" · ");
      body.appendChild(meta);
    }

    if (hasText(record.quote)) {
      var quote = document.createElement("blockquote");
      quote.textContent = record.quote;
      body.appendChild(quote);
    }

    if (hasText(record.story)) {
      var story = document.createElement("p");
      story.textContent = record.story;
      body.appendChild(story);
    }

    article.appendChild(body);
    return article;
  }

  function initHomeStories() {
    var root = document.getElementById("stories-preview");
    if (!root) {
      return;
    }
    var list = publishableRecipients();
    if (!list.length) {
      root.replaceChildren();
      root.hidden = true;
      return;
    }

    var wrap = document.createElement("div");
    wrap.className = "wrap";

    var header = document.createElement("div");
    header.className = "section__header";
    var h2 = document.createElement("h2");
    h2.textContent = "Recipient stories";
    var p = document.createElement("p");
    p.textContent =
      "Published with documented publicity consent. These accounts do not change program rules or predict future selection.";
    header.appendChild(h2);
    header.appendChild(p);
    wrap.appendChild(header);

    var grid = document.createElement("div");
    grid.className = "story-grid";
    var preview = list;
    for (var i = 0; i < preview.length; i += 1) {
      grid.appendChild(recipientCard(preview[i]));
    }
    wrap.appendChild(grid);

    if (list.length > 0) {
      var more = document.createElement("p");
      more.style.marginTop = "1.5rem";
      var link = document.createElement("a");
      link.href = "stories.html";
      link.textContent = "Read recipient stories";
      more.appendChild(link);
      wrap.appendChild(more);
    }

    root.hidden = false;
    root.className = "section section--white";
    root.replaceChildren(wrap);
  }

  function initStoriesPage() {
    var root = document.getElementById("stories-content");
    if (!root) {
      return;
    }
    var list = publishableRecipients();
    var well = document.querySelector(".photo-well");
    if (well) {
      well.hidden = list.length > 0;
    }
    root.replaceChildren();

    if (list.length) {
      var grid = document.createElement("div");
      grid.className = "story-grid";
      for (var i = 0; i < list.length; i += 1) {
        grid.appendChild(recipientCard(list[i], "h2"));
      }
      root.appendChild(grid);
      return;
    }

    var message = document.createElement("p");
    if (config().production === false) {
      message.textContent =
        "Development: no recipient records currently meet publication rules (published, photo consent, approved local image, and verified copy). Sample records remain unpublished. In production, this page is not promoted in navigation until a publishable record exists.";
    } else {
      message.textContent =
        "Recipient stories are published only with documented consent and verified copy. None are available to display at this time.";
    }
    root.appendChild(message);
  }

  function roundMoney(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  }

  function formatUSD(value) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(value);
  }

  function parseMoney(raw) {
    if (typeof raw !== "string") {
      return { error: "Enter a numeric base-rent amount." };
    }
    var cleaned = raw.trim().replace(/\$/g, "").replace(/,/g, "");
    if (!cleaned) {
      return { error: "Enter a numeric base-rent amount." };
    }
    if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) {
      return { error: "Enter a valid, non-negative dollar amount. Use numbers only, with up to two decimal places." };
    }
    var amount = Number(cleaned);
    if (!Number.isFinite(amount) || amount < 0) {
      return { error: "Enter a valid, non-negative dollar amount." };
    }
    return { amount: amount };
  }

  function estimateAssistance(baseRent) {
    if (typeof baseRent !== "number" || !Number.isFinite(baseRent) || baseRent < 0) {
      return { error: true };
    }
    var contribution = Math.min(roundMoney(baseRent * 0.15), 500);
    contribution = roundMoney(contribution);
    var recipientBaseRentBalance = roundMoney(baseRent - contribution);
    return {
      contribution: contribution,
      recipientBaseRentBalance: recipientBaseRentBalance
    };
  }

  function initCalculator() {
    var form = document.getElementById("assistance-calculator");
    var result = document.getElementById("calc-result");
    var input = document.getElementById("base-rent");
    if (!form || !result || !input) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var parsed = parseMoney(input.value);
      result.replaceChildren();

      if (parsed.error) {
        result.setAttribute("data-state", "error");
        var err = document.createElement("p");
        err.textContent = parsed.error;
        result.appendChild(err);
        return;
      }

      var estimate = estimateAssistance(parsed.amount);
      result.setAttribute("data-state", "ok");

      var intro = document.createElement("p");
      intro.textContent = "Estimate only. Deposits and other charges are not included.";
      result.appendChild(intro);

      var dl = document.createElement("dl");
      function row(term, value) {
        var dt = document.createElement("dt");
        dt.textContent = term;
        var dd = document.createElement("dd");
        dd.textContent = value;
        dl.appendChild(dt);
        dl.appendChild(dd);
      }
      row("First month's base rent", formatUSD(parsed.amount));
      row("Estimated program contribution", formatUSD(estimate.contribution));
      row("Estimated recipient base-rent balance", formatUSD(estimate.recipientBaseRentBalance));
      result.appendChild(dl);
    });
  }

  function initMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) {
      return;
    }

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      nav.classList.toggle("is-open", open);
      toggle.querySelector(".nav-toggle__label").textContent = open ? "Close" : "Menu";
    }

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(open);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });
  }

  window.WHRA = {
    estimateAssistance: estimateAssistance,
    parseMoney: parseMoney,
    isPublishable: isPublishable
  };

  document.addEventListener("DOMContentLoaded", function () {
    setYear();
    setSupportEmail();
    setSupportPhone();
    setCurrentNav();
    setStoriesNav();
    initHomeStories();
    initStoriesPage();
    initCalculator();
    initMobileNav();
    initPartnerLogos();
  });
})();
