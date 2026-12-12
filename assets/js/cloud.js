/* tfkir.net — طبقة «الخدمات الحالية»: أقراص عائمة دائرية متوهّجة ونوافذ تفاصيل متحرّكة. سكربت مستقل بلا مكتبات. */
(function () {
  "use strict";

  if (window.TFKIR_NOW) return;

  var opens = Array.prototype.slice.call(document.querySelectorAll("[data-now-open]"));
  var dialogCloses = Array.prototype.slice.call(document.querySelectorAll("[data-now-close]"));
  var dialogs = Array.prototype.slice.call(document.querySelectorAll(".now-dialog"));
  var reducedMotion = function () {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  };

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
      return showDialog(dialog);
    }

    /* نبضة ضغط وتوسّع لحظي (Shockwave) من الدائرة قبل فتح النافذة */
    clearTimeout(el._pulseTimer);
    clearTimeout(el._openTimer);
    el.classList.remove("is-pulsing");
    void el.offsetWidth;
    el.classList.add("is-pulsing");

    el._openTimer = setTimeout(function () {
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
  };
})();
