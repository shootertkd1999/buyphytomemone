/* Scroll-triggered discount popup -- Purple & Light Cream themed */
(function () {
  "use strict";

  var TIMER_MINUTES = 17;
  var SCROLL_TRIGGER = 0.52;
  var SESSION_KEY = "wp_popup_shown";
  var DEADLINE_KEY = "wp_popup_deadline";

  if (sessionStorage.getItem(SESSION_KEY)) return;

  function text(el) {
    return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  }

  function pickHook() {
    var h1 = document.querySelector("h1");
    var t = text(h1) || document.title.split("|")[0].trim();
    return t.length > 90 ? t.slice(0, 87).trim() + "…" : t;
  }

  function pickHeroImage() {
    var hero = document.querySelector("[class*='hero'] img, [id*='hero'] img");
    if (hero) return hero.src;
    var og = document.querySelector('meta[property="og:image"]');
    if (og) return og.content;
    var any = document.querySelector("img");
    return any ? any.src : "";
  }

  function pickButton() {
    var cfgUrl = window.PMX_CONFIG && window.PMX_CONFIG.affiliateOrderUrl;
    if (cfgUrl) return { text: "Check Official Offer", href: cfgUrl };
    var primary = document.querySelector("[class*='pric'] a[class*='btn'], a[rel*='sponsored']");
    if (primary) return { text: text(primary) || "Order Now", href: primary.getAttribute("href") };
    return { text: "Order Now", href: "https://3f7dfju76gp7rr2bvt0iu1sq0k.hop.clickbank.net/?&tid=unitedstates" };
  }

  function fmtTime(ms) {
    var total = Math.max(0, Math.floor(ms / 1000));
    var m = Math.floor(total / 60);
    var s = total % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function buildPopup() {
    var hook = pickHook();
    var img = pickHeroImage();
    var btn = pickButton();

    var deadline = sessionStorage.getItem(DEADLINE_KEY);
    if (!deadline) {
      deadline = Date.now() + TIMER_MINUTES * 60 * 1000;
      sessionStorage.setItem(DEADLINE_KEY, deadline);
    } else {
      deadline = parseInt(deadline, 10);
    }

    var style = document.createElement("style");
    style.textContent =
      ".wp-ovl{position:fixed;inset:0;background:rgba(34,14,63,.65);z-index:99998;" +
      "display:flex;align-items:center;justify-content:center;padding:16px;" +
      "opacity:0;transition:opacity .25s ease}" +
      ".wp-ovl.wp-on{opacity:1}" +
      ".wp-box{background:#FFFBF5;border:2px solid #E0D2F4;max-width:420px;width:100%;border-radius:22px;" +
      "position:relative;padding:28px 22px 24px;text-align:center;" +
      "box-shadow:0 24px 60px rgba(34,14,63,.35);transform:scale(.92);" +
      "transition:transform .25s ease;font-family:inherit;color:#22133A}" +
      ".wp-ovl.wp-on .wp-box{transform:scale(1)}" +
      ".wp-close{position:absolute;top:10px;right:12px;background:none;border:none;" +
      "font-size:24px;line-height:1;cursor:pointer;color:#5A4A70}" +
      ".wp-close:hover{color:#22133A}" +
      ".wp-hook{font-size:1.12rem;font-weight:800;margin:0 0 12px;line-height:1.3;color:#220E3F}" +
      ".wp-img{max-width:140px;height:auto;margin:0 auto 14px;display:block}" +
      ".wp-price{margin:0 0 6px}" +
      ".wp-price del{color:#7A6A8E;font-size:1rem;margin-right:8px}" +
      ".wp-price b{font-size:1.65rem;color:#5B21B6}" +
      ".wp-timer{font-weight:700;color:#C85A0B;margin:6px 0 16px;font-size:.95rem;letter-spacing:.02em}" +
      ".wp-btn{display:inline-block;background:linear-gradient(135deg,#5B21B6 0%,#3B1D63 100%);color:#fff;text-decoration:none;" +
      "font-weight:700;padding:13px 26px;border-radius:999px;font-size:1rem}" +
      ".wp-btn:hover{opacity:.94;color:#fff}";
    document.head.appendChild(style);

    var ovl = document.createElement("div");
    ovl.className = "wp-ovl";
    ovl.innerHTML =
      '<div class="wp-box" role="dialog" aria-modal="true" aria-label="Official Offer Reminder">' +
      '<button class="wp-close" aria-label="Close">&times;</button>' +
      (img ? '<img class="wp-img" src="' + img + '" alt="Phytomem One Bottle">' : "") +
      '<p class="wp-hook">' + hook + "</p>" +
      '<p class="wp-price"><del>$99</del><b>$49/bottle</b></p>' +
      '<div class="wp-timer">60-Day Money-Back Guarantee · <span class="wp-countdown"></span></div>' +
      '<a class="wp-btn" href="' + btn.href + '" target="_blank" rel="sponsored nofollow noopener">' + btn.text + "</a>" +
      "</div>";
    document.body.appendChild(ovl);

    var countdownEl = ovl.querySelector(".wp-countdown");
    var tick = setInterval(function () {
      var left = deadline - Date.now();
      countdownEl.textContent = fmtTime(left);
      if (left <= 0) clearInterval(tick);
    }, 1000);
    countdownEl.textContent = fmtTime(deadline - Date.now());

    function close() {
      ovl.classList.remove("wp-on");
      setTimeout(function () { ovl.remove(); }, 250);
    }
    ovl.querySelector(".wp-close").addEventListener("click", close);
    ovl.addEventListener("click", function (e) { if (e.target === ovl) close(); });

    requestAnimationFrame(function () { ovl.classList.add("wp-on"); });
    sessionStorage.setItem(SESSION_KEY, "1");
  }

  function scrollPct() {
    var doc = document.documentElement;
    var scrolled = window.scrollY || doc.scrollTop;
    var max = (doc.scrollHeight || document.body.scrollHeight) - window.innerHeight;
    return max > 0 ? scrolled / max : 0;
  }

  function onScroll() {
    if (scrollPct() >= SCROLL_TRIGGER) {
      window.removeEventListener("scroll", onScroll);
      buildPopup();
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
})();
