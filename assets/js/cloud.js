/* tfkir.net — طبقة «الخدمات الحالية»: أقراص عائمة دائرية متوهّجة، مشغّل مداري تلقائي، ونوافذ تفاصيل متحرّكة. سكربت مستقل بلا مكتبات. */
(function () {
  "use strict";

  if (window.TFKIR_NOW) return;

  var clouds = document.getElementById("now-clouds");
  var launcher = clouds && clouds.querySelector("[data-now-launcher]");
  var dockCloses = clouds ? Array.prototype.slice.call(clouds.querySelectorAll("[data-now-dock-close]")) : [];
  var opens = Array.prototype.slice.call(document.querySelectorAll("[data-now-open]"));
  var dialogCloses = Array.prototype.slice.call(document.querySelectorAll("[data-now-close]"));
  var dialogs = Array.prototype.slice.call(document.querySelectorAll(".now-dialog"));
  var reducedMotion = function () {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  };

  /* ---------- المشغّل المداري التلقائي لمنع التزاحم ---------- */
  function isDockOpen() {
    return !!(clouds && clouds.getAttribute("data-dock-open") === "true");
  }

  function setDockOpen(open) {
    if (!clouds) return;
    clouds.setAttribute("data-dock-open", open ? "true" : "false");
    if (launcher) launcher.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function syncDockMode() {
    if (!clouds) return;
    var count = opens.length;
    var w = window.innerWidth || 1280;
    /* على الجوال والتابلت الضيق (<= 960px) عند 3 فأكثر، أو على الحاسوب عند 4 فأكثر */
    var orbital = (count >= 3 && w <= 960) || count >= 4;
    var mode = orbital ? "orbital" : "row";
    if (clouds.getAttribute("data-dock-mode") !== mode) {
      clouds.setAttribute("data-dock-mode", mode);
      if (!orbital && isDockOpen()) setDockOpen(false);
    }
  }

  if (launcher) {
    launcher.addEventListener("click", function (event) {
      event.preventDefault();
      setDockOpen(!isDockOpen());
    });
  }
  dockCloses.forEach(function (el) {
    el.addEventListener("click", function () {
      if (isDockOpen()) setDockOpen(false);
    });
  });

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(syncDockMode, 90);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isDockOpen() && !dialogs.some(function (d) { return d.open; })) {
      setDockOpen(false);
      if (launcher) launcher.focus();
    }
  });
  syncDockMode();

  /* ---------- نوافذ التفاصيل ---------- */
  function showDialog(dialog) {
    if (!dialog) return false;
    dialog.removeAttribute("data-closing");
    if (!dialog.open) {
      try { dialog.showModal(); } catch (e) { return false; }
    }
    try {
      document.dispatchEvent(new CustomEvent("tfkir:now-open", { detail: { id: dialog.id } }));
    } catch (e) {}
    return true;
  }

  function openDialogFor(el) {
    var id = el && el.getAttribute("data-now-target");
    var dialog = id ? document.getElementById(id) : dialogs[0];
    if (!dialog || dialog.open || dialog.hasAttribute("data-closing")) return false;

    if (!el || reducedMotion()) {
      if (isDockOpen()) setDockOpen(false);
      return showDialog(dialog);
    }

    /* نبضة ضغط وتوسّع لحظي (Shockwave) من الدائرة قبل فتح النافذة */
    clearTimeout(el._pulseTimer);
    clearTimeout(el._openTimer);
    el.classList.remove("is-pulsing");
    void el.offsetWidth;
    el.classList.add("is-pulsing");

    el._openTimer = setTimeout(function () {
      if (isDockOpen()) setDockOpen(false);
      showDialog(dialog);
    }, 145);

    el._pulseTimer = setTimeout(function () {
      el.classList.remove("is-pulsing");
    }, 560);

    return true;
  }

  function finishClose(dialog) {
    if (!dialog) return;
    clearTimeout(dialog._closeTimer);
    dialog._closeTimer = null;
    dialog.removeAttribute("data-closing");
    if (dialog.open) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
    try {
      document.dispatchEvent(new CustomEvent("tfkir:now-close", { detail: { id: dialog.id } }));
    } catch (e) {}
  }

  function closeDialog(dialog) {
    if (!dialog || !dialog.open || dialog.hasAttribute("data-closing")) return;

    if (reducedMotion() || typeof dialog.close !== "function") {
      finishClose(dialog);
      return;
    }

    /* أنيميشن إغلاق ناعم (انكماش وتلاشي خلال ~250ms) قبل الإغلاق الفعلي */
    dialog.setAttribute("data-closing", "true");
    var panel = dialog.querySelector(".now-dialog__panel");
    var done = false;

    function complete() {
      if (done) return;
      done = true;
      if (panel) panel.removeEventListener("animationend", onEnd);
      finishClose(dialog);
    }

    function onEnd(ev) {
      if (ev.target === panel) complete();
    }

    if (panel) panel.addEventListener("animationend", onEnd);
    dialog._closeTimer = setTimeout(complete, 270);
  }

  opens.forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      openDialogFor(el);
    });
  });

  dialogCloses.forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      closeDialog(el.closest ? el.closest("dialog") : null);
    });
  });

  dialogs.forEach(function (dialog) {
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) closeDialog(dialog);
    });
    dialog.addEventListener("cancel", function (event) {
      event.preventDefault();
      closeDialog(dialog);
    });
  });

  window.TFKIR_NOW = {
    open: function (index) {
      var dialog = dialogs[index || 0];
      return showDialog(dialog);
    },
    close: function (index) { closeDialog(dialogs[index || 0]); },
    toggleDock: function (force) { setDockOpen(force === undefined ? !isDockOpen() : !!force); },
  };
})();
