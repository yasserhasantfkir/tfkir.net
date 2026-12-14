/* ============================================================
   tfkir.net — app.js
   كل الوظائف خفيفة، بدون أي مكتبات خارجية.
   ============================================================ */
(function () {
  "use strict";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var STRINGS = window.TFKIR_STR || {};
  var S = function (key, fallback) { return STRINGS[key] || fallback; };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     1) السمة (داكن ← غسق حضاري ← فاتح)
     --------------------------------------------------------- */
  var THEME_KEY = "tfkir-theme";
  var THEMES = ["dark", "dusk", "light"];
  var THEME_COLORS = { dark: "#0b1530", dusk: "#232c40", light: "#f7f3ea" };
  function syncThemeMeta(theme) {
    var col = THEME_COLORS[theme] || THEME_COLORS.dark;
    $$('meta[name="theme-color"]').forEach(function (m) {
      if (!m.hasAttribute("media")) m.setAttribute("content", col);
    });
  }
  function syncThemeBtn(btn, current) {
    var idx = THEMES.indexOf(current);
    var next = THEMES[(idx + 1) % THEMES.length];
    var labels = {
      dark: S("themeDark", "التبديل إلى السمة الداكنة"),
      dusk: S("themeDusk", "التبديل إلى سمة الغسق الحضاري"),
      light: S("themeLight", "التبديل إلى السمة الفاتحة"),
    };
    btn.setAttribute("aria-label", labels[next] || labels.light);
    btn.setAttribute("title", labels[next] || labels.light);
  }
  function initTheme() {
    var root = document.documentElement;
    var btn = $("#theme-toggle");
    var cur = root.getAttribute("data-theme") || "dark";
    if (THEMES.indexOf(cur) === -1) cur = "dark";
    syncThemeMeta(cur);
    if (!btn) return;
    syncThemeBtn(btn, cur);
    btn.addEventListener("click", function () {
      var now = root.getAttribute("data-theme") || "dark";
      var idx = THEMES.indexOf(now);
      var next = THEMES[(idx + 1) % THEMES.length];
      root.setAttribute("data-theme", next);
      syncThemeMeta(next);
      syncThemeBtn(btn, next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    });
  }

  /* ---------------------------------------------------------
     2) الهيدر: التثبيت + شريط التقدّم
     --------------------------------------------------------- */
  function initHeader() {
    var header = $("#site-header");
    var bar = $("#scroll-progress");
    var toTop = $("#to-top");
    var root = document.documentElement;
    if (!header) return;
    var last = -1;

    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop;
      var stuck = y > 12;
      if (stuck !== (header.dataset.stuck === "true")) header.dataset.stuck = String(stuck);

      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(1, y / max) : 0;
      if (bar) bar.style.transform = "scaleX(" + pct + ")";

      if (toTop) toTop.dataset.show = String(y > 620);

      /* وقف حلقات الخلفية عندما يغادر البطل الشاشة */
      var hero = document.getElementById("hero");
      if (hero) {
        var inView = String(y < window.innerHeight * 0.9);
        if (inView !== root.dataset.heroInView) root.dataset.heroInView = inView;
      }

      // active nav item (desktop + mobile drawer, RTL & LTR locales)
      var path = location.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
      if (path === "") path = "/";
      var cleanPath = path.replace(/\/+$/, "") || "/";
      if (cleanPath !== last) {
        last = cleanPath;
        $$(".nav__link, .drawer__link").forEach(function (a) {
          var h = (a.getAttribute("href") || "").replace(/\/index\.html$/, "/").replace(/\.html$/, "");
          var cleanH = h.replace(/\/+$/, "") || "/";
          var isHome = cleanH === "/" || cleanH === "/en" || cleanH === "/tr";
          var match = cleanH === cleanPath || (!isHome && cleanPath.indexOf(cleanH + "/") === 0);
          if (match) a.setAttribute("aria-current", "page");
          else a.removeAttribute("aria-current");
        });
      }
    }

    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { onScroll(); ticking = false; });
    }, { passive: true });
    onScroll();

    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" });
      });
    }
  }

  /* ---------------------------------------------------------
     3) قائمة الهاتف
     --------------------------------------------------------- */
  function initDrawer() {
    var drawer = $("#drawer");
    var toggle = $("#nav-toggle");
    if (!drawer || !toggle) return;
    var lastFocus = null;

    function open() {
      lastFocus = document.activeElement;
      drawer.dataset.open = "true";
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      var first = $(".drawer__link", drawer);
      if (first) setTimeout(function () { first.focus(); }, 220);
    }
    function close() {
      drawer.dataset.open = "false";
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }
    function isOpen() { return drawer.dataset.open === "true"; }

    toggle.addEventListener("click", function () { isOpen() ? close() : open(); });
    $$("[data-close-drawer]", drawer).forEach(function (el) { el.addEventListener("click", close); });
    $$(".drawer__link", drawer).forEach(function (el) { el.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) close();
      if (e.key === "Tab" && isOpen()) {
        var f = $$('a[href],button:not([disabled])', drawer);
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 1080 && isOpen()) close(); });
    document.addEventListener("tfkir:now-open", function () { if (isOpen()) close(); });
  }

  /* ---------------------------------------------------------
     4) الظهور عند التمرير
     --------------------------------------------------------- */
  function initReveal() {
    var items = $$('[data-reveal], .split-line, .is-in');
    if (!items.length) return;
    if (REDUCED || !("IntersectionObserver" in window)) {
      $$('[data-reveal]').forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    $$('[data-reveal]').forEach(function (el) { io.observe(el); });
    $$('.split-line').forEach(function (el) { io.observe(el.parentElement || el); });
  }

  /* ---------------------------------------------------------
     5) عدّادات
     --------------------------------------------------------- */
  function initCounters() {
    var nums = $$("[data-count]");
    if (!nums.length) return;
    if (REDUCED || !("IntersectionObserver" in window)) {
      nums.forEach(function (el) { el.textContent = el.dataset.count; });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var target = parseFloat(el.dataset.count || "0");
        var dur = 1500;
        var t0 = null;
        function step(t) {
          if (t0 === null) t0 = t;
          var p = Math.min(1, (t - t0) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = String(target);
        }
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    nums.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------
     6) الأكورديون
     --------------------------------------------------------- */
  function initAccordions() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest(".acc__btn");
      if (!btn) return;
      var item = btn.closest(".acc__item");
      var open = item.dataset.open === "true";
      item.dataset.open = open ? "false" : "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
    });
  }

  /* ---------------------------------------------------------
     7) التصفية (أفكار / مشاريع / محاضرات)
     --------------------------------------------------------- */
  function initFilters() {
    var sets = [
      { filters: "#idea-filters", grid: "#idea-grid", empty: "#idea-empty", key: "cat" },
      { filters: "#proj-filters", grid: "#proj-grid", empty: "#proj-empty", key: "cat" },
      { filters: "#talk-filters", grid: "#talk-grid", empty: "#talk-empty", key: "cat" },
    ];

    sets.forEach(function (cfg) {
      var bar = $(cfg.filters);
      var grid = $(cfg.grid);
      if (!bar || !grid) return;

      bar.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-filter]");
        if (!btn) return;
        var val = btn.dataset.filter;
        $$("[data-filter]", bar).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });

        var shown = 0;
        $$("[data-cat]", grid).forEach(function (card) {
          var match = val === "*" || card.dataset.cat === val;
          card.hidden = !match;
          if (match) shown++;
        });
        var empty = cfg.empty && $(cfg.empty);
        if (empty) empty.hidden = shown > 0;
      });

      // support ?cat=
      var params = new URLSearchParams(location.search);
      var want = params.get("cat");
      if (want) {
        var hit = $$("[data-filter]", bar).filter(function (b) { return b.dataset.filter === want; })[0];
        if (hit) hit.click();
      }
    });

    /* شبكة بلا بطاقات تُظهر حالة الفراغ فور الإقلاع */
    sets.forEach(function (cfg) {
      var grid = $(cfg.grid);
      if (!grid || $$("[data-cat]", grid).length) return;
      var empty = cfg.empty && $(cfg.empty);
      if (empty) empty.hidden = false;
    });
  }

  /* ---------------------------------------------------------
     8) النسخ إلى الحافظة + التنبيه
     --------------------------------------------------------- */
  function initCopy() {
    var toast = $("#toast");
    var toastText = $("#toast-text");
    var timer;

    function notify(msg) {
      if (!toast) return;
      toastText.textContent = msg;
      toast.dataset.show = "true";
      clearTimeout(timer);
      timer = setTimeout(function () { toast.dataset.show = "false"; }, 2400);
    }

    function copyText(text) {
      if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text);
      }
      return new Promise(function (resolve, reject) {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
        document.body.appendChild(ta);
        ta.select();
        try {
          var ok = document.execCommand("copy");
          document.body.removeChild(ta);
          ok ? resolve() : reject(new Error("copy failed"));
        } catch (err) {
          document.body.removeChild(ta);
          reject(err);
        }
      });
    }

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-copy], [data-copy-href]");
      if (!btn) return;
      e.preventDefault();
      var val = btn.dataset.copy || "";
      if (btn.hasAttribute("data-copy-href")) {
        var acts = btn.closest(".hub__acts");
        var link = acts && acts.querySelector("a[href]");
        if (link && link.href) val = link.href.replace(/^mailto:/i, "");
      }
      if (!val) return;
      copyText(val).then(function () { notify(S("copiedPrefix","نُسخ: ") + val); })
        .catch(function () { notify(S("copyFailed","تعذّر النسخ — انسخ يدويًا: ") + val); });
    });

    window.__tfkirToast = notify;
  }

  /* ---------------------------------------------------------
     9) نموذج التواصل
     --------------------------------------------------------- */
  function initContactForm() {
    var form = $("#contact-form");
    if (!form) return;

    var statusBox = $("#form-status");
    var statusIcon = $("#form-status-icon");
    var statusText = $("#form-status-text");
    var submit = $("#cf-submit");
    var reset = $("#cf-reset");
    var counter = $("#char-count");
    var msg = $("#cf-message");

    // عدّاد الأحرف
    if (counter && msg) {
      var upd = function () { counter.textContent = String(msg.value.length); };
      msg.addEventListener("input", upd);
      upd();
    }

    // ملء الموضوع من ?type=
    var params = new URLSearchParams(location.search);
    var typeMap = {
      course: "التسجيل في دورة الاضطرابات السيكوسوماتية",
      medical: "طلب خدمة التواصل الطبي المفتوح",
      consulting: "طلب خدمة الاستشارات التفكيرية",
      talk: "طلب محاضرة أو ورشة",
      resource: "اقتراح مصدر لصفحة الروابط",
      project: "مقترح مشروع أو فكرة",
      general: "رسالة عامة",
    };
    var sel = $("#cf-subject");
    if (params.get("type") && sel && typeMap[params.get("type")]) sel.value = typeMap[params.get("type")];

    function fieldOf(input) { return input.closest(".field"); }

    function validateField(input) {
      var wrap = fieldOf(input);
      if (!wrap) return true;
      var trimmed = input.value.trim();
      var ok = input.checkValidity();
      if (input.type === "checkbox") ok = !input.required || input.checked;
      else if (!input.required && trimmed === "") ok = true;
      else if (input.type === "email") ok = /^[^@\s]+@[^@\s.]+\.[^@\s]{2,}$/.test(trimmed);
      else if (input.hasAttribute("minlength")) {
        ok = trimmed.length >= parseInt(input.getAttribute("minlength"), 10);
      } else ok = trimmed.length > 0;
      wrap.dataset.invalid = ok ? "false" : "true";
      return ok;
    }

    function validateAll() {
      var ok = true;
      $$("input[name], textarea[name], select[name]", form).forEach(function (i) {
        if (i.name === "website") return;
        if (!validateField(i)) ok = false;
      });
      return ok;
    }

    $$("input[name], textarea[name], select[name]", form).forEach(function (input) {
      if (input.name === "website") return;
      input.addEventListener("blur", function () { validateField(input); });
      input.addEventListener("input", function () {
        var w = fieldOf(input);
        if (w && w.dataset.invalid === "true") validateField(input);
      });
      if (input.type === "checkbox") {
        input.addEventListener("change", function () { validateField(input); });
      }
    });

    function setStatus(tone, html) {
      if (!statusBox) return;
      statusBox.dataset.tone = tone;
      statusBox.dataset.show = "true";
      statusIcon.innerHTML = tone === "ok"
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12.4l2.6 2.6L16 9.5"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.6v5M12 16.2h.01"/></svg>';
      statusText.innerHTML = html;
    }

    function buildMailto(data) {
      var from = S("mailFrom", "من");
      var lName = S("labelName", "الاسم");
      var lEmail = S("labelEmail", "البريد");
      var lPhone = S("labelPhone", "الهاتف");
      return (
        "mailto:" + form.dataset.email + "?subject=" +
        encodeURIComponent("[" + data.subject + "] " + from + " " + data.name) +
        "&body=" + encodeURIComponent(data.message + "\n\n—\n" + lName + ": " + data.name +
          "\n" + lEmail + ": " + data.email + (data.phone ? "\n" + lPhone + ": " + data.phone : ""))
      );
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validateAll()) {
        setStatus("err", S("fixFields", "الرجاء تصحيح الحقول المعلَّمة بالأحمر قبل الإرسال."));
        var bad = $('[data-invalid="true"] input, [data-invalid="true"] textarea, [data-invalid="true"] select', form);
        if (bad) bad.focus();
        return;
      }

      // مصيدة الرسائل الآلية (honeypot)
      if (form.elements.website && form.elements.website.value) {
        setStatus("ok",S("thanksSpam", "شكرًا لك، تم استلام رسالتك."));
        return;
      }

      var consentEl = $("#cf-consent");
      var data = {
        name: $("#cf-name").value.trim(),
        email: $("#cf-email").value.trim(),
        phone: $("#cf-phone").value.trim(),
        subject: (function () { var sl = $("#cf-subject"); return sl && sl.selectedIndex >= 0 ? sl.options[sl.selectedIndex].textContent.trim() : sl.value; })(),
        message: $("#cf-message").value.trim(),
        consent: Boolean(consentEl && consentEl.checked),
      };

      var btnLabel = submit ? submit.innerHTML : "";
      if (submit) {
        submit.disabled = true;
        submit.innerHTML = '<span>' + S("sending", "جارٍ الإرسال…") + '</span>';
      }

      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      })
        .then(function (r) {
          return r.json().catch(function () { return null; }).then(function (j) {
            return { ok: r.ok, status: r.status, j: j };
          });
        })
        .then(function (res) {
          if (res.ok && res.j && res.j.ok) {
            setStatus("ok", S("sentOk", "وصلت رسالتك بنجاح. سيُردّ عليها خلال ٢–٧ أيام عمل. شكرًا لك."));
            form.reset();
            if (counter) counter.textContent = "0";
          } else if (res.status === 422) {
            setStatus("err", S("fixFields", "الرجاء تصحيح الحقول المعلَّمة بالأحمر قبل الإرسال."));
          } else {
            // لا توجد وظيفة خادم مفعّلة: افتح برنامج البريد كبديل آمن
            window.location.href = buildMailto(data);
            setStatus("ok", S("mailtoAuto",
              "لم يتوفّر الإرسال التلقائي، فُتح برنامج البريد برسالتك جاهزة. اضغط <b>إرسال</b> لإتمامها."));
          }
        })
        .catch(function () {
          window.location.href = buildMailto(data);
          setStatus("ok", S("mailtoDirect",
            "تعذّر الاتصال المباشر، فُتح برنامج البريد برسالتك جاهزة. اضغط <b>إرسال</b> لإتمامها."));
        })
        .then(function () {
          if (submit) { submit.disabled = false; submit.innerHTML = btnLabel; }
        });
    });

    if (reset) {
      reset.addEventListener("click", function () {
        form.reset();
        $$(".field", form).forEach(function (w) { w.dataset.invalid = "false"; });
        if (statusBox) statusBox.dataset.show = "false";
        if (counter) counter.textContent = "0";
      });
    }
  }

  /* ---------------------------------------------------------
     11) صورة البورتريه: بديل إذا لم يوجد الملف
     --------------------------------------------------------- */
  function initPortrait() {
    // مسارات بديلة: إن وُضعت الصورة باسمها الأصلي في أي منها، التقطها الموقع تلقائيًا
    var CANDIDATES = [
      "/assets/img/doctor-yasser.jpg",
      "/assets/img/doctor-yasser.jpeg",
      "/assets/img/doctor-yasser.png",
      "/assets/img/doctor-yasser.webp",
      "/assets/img/IMG-20251209-WA0052.jpg",
      "/IMG-20251209-WA0052.jpg",
    ];

    $$("[data-portrait-img]").forEach(function (img) {
      var frame = img.parentElement;
      var fb = frame && frame.querySelector("[data-portrait-fallback]");
      var list = CANDIDATES.slice();
      var preferred = img.getAttribute("src");
      if (preferred) {
        preferred = preferred.charAt(0) === "/" ? preferred : "/" + preferred;
        list = [preferred].concat(list.filter(function (p) { return p !== preferred; }));
      }
      var i = 0;

      function fail() {
        i++;
        if (i < list.length) {
          img.src = list[i];
          return;
        }
        img.style.display = "none";
        if (fb) fb.style.display = "grid";
      }
      function ok() {
        if (fb) fb.style.display = "none";
        img.style.display = "";
      }

      if (img.complete && img.naturalWidth > 0) ok();
      else if (img.complete) fail();
      img.addEventListener("load", ok);
      img.addEventListener("error", fail);
    });
  }

  /* ---------------------------------------------------------
     12) سنة الفوتر
     --------------------------------------------------------- */
  function initYear() {
    var y = $("#year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  /* ---------------------------------------------------------
     13) التحديث التلقائي: إن نُشرت نسخة جديدة تُعرض فورًا
     --------------------------------------------------------- */
  function initAutoUpdate() {
    var meta = $('meta[name="site-version"]');
    if (!meta || !window.fetch) return;
    var current = meta.getAttribute("content");
    if (!current) return;
    var checking = false;

    function typing() {
      return $$("input, textarea").some(function (el) {
        var t = (el.getAttribute("type") || "text").toLowerCase();
        if (t === "checkbox" || t === "radio" || t === "hidden" || t === "submit" || t === "button") return false;
        return String(el.value || "").trim() !== "";
      });
    }

    function apply(version) {
      try {
        if (sessionStorage.getItem("tfkir-updated") === version) return;
        sessionStorage.setItem("tfkir-updated", version);
      } catch (e) {}
      window.location.reload();
    }

    function check() {
      if (checking || document.visibilityState === "hidden" || typing()) return;
      checking = true;
      fetch("/version.json?ts=" + Date.now(), { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          checking = false;
          if (d && d.v && d.v !== current) apply(d.v);
        })
        .catch(function () { checking = false; });
    }

    setInterval(check, 60000);
    document.addEventListener("visibilitychange", check);
    window.addEventListener("focus", check);
    window.addEventListener("pageshow", function (e) { if (e.persisted) check(); });
    setTimeout(check, 4000);
  }

  /* ---------------------------------------------------------
     14) إظهار رقم فريق المنصة وإخفاؤه
     --------------------------------------------------------- */
  function initPhoneReveal() {
    var btn = $("[data-phone-toggle]");
    var box = $("#platform-phone");
    if (!btn || !box) return;
    var show = $("[data-phone-show]", btn);
    var hide = $("[data-phone-hide]", btn);

    btn.addEventListener("click", function () {
      var opening = box.hidden;
      box.hidden = !opening;
      btn.setAttribute("aria-expanded", String(opening));
      if (show) show.hidden = opening;
      if (hide) hide.hidden = !opening;
    });
  }

  /* ---------------------------------------------------------
     boot
     --------------------------------------------------------- */
  function boot() {
    initTheme();
    initHeader();
    initDrawer();
    initReveal();
    initCounters();
    initAccordions();
    initFilters();
    initCopy();
    initPortrait();
    initContactForm();
    initPhoneReveal();
    initYear();
    initAutoUpdate();
    document.documentElement.classList.add("js-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();