/* ============================================================
   tools/render.mjs — القوالب والهياكل المشتركة
   ============================================================ */
import {
  site, doctor, nav, footer, now,
} from "./content.mjs";
import { icon, socialIcon } from "./icons.mjs";

/* ---------- helpers ---------- */
export const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const attr = (o = {}) =>
  Object.entries(o)
    .filter(([, v]) => v !== undefined && v !== null && v !== false)
    .map(([k, v]) => (v === true ? k : `${k}="${esc(v)}"`))
    .join(" ");

/* ---------- العلامة وطبقة «الآن» ---------- */
const nowItems = now.items || [];
const brandMark = (extra = "") =>
  `<span class="brand__mark${extra ? ` ${extra}` : ""}" aria-hidden="true"><img class="brand__mark-img" src="/assets/img/logo-mark-sm.png" alt="" width="44" height="44" decoding="async" data-no-translate></span>`;

const nowTone = (item, i) => item.tone || (i === 0 ? "amber" : i === 1 ? "medical" : "royal");

function nowClouds() {
  if (!nowItems.length) return "";
  const count = nowItems.length;
  const buttons = nowItems
    .map((item, i) => {
      const iconName = item.icon || (i === 0 ? "spark" : i === 1 ? "stethoscope" : "brain");
      const tone = nowTone(item, i);
      return `<div class="now-orb" style="--orb-i:${i}">
  <button class="now-trigger" type="button" data-now-open data-now-target="now-dialog-${i}" data-now-tone="${esc(tone)}" aria-haspopup="dialog" aria-label="${esc(item.title)}" title="${esc(item.title)}">
    <span class="now-trigger__aura" aria-hidden="true"></span>
    <span class="now-trigger__ripple now-trigger__ripple--1" aria-hidden="true"></span>
    <span class="now-trigger__ripple now-trigger__ripple--2" aria-hidden="true"></span>
    <span class="now-trigger__rim" aria-hidden="true"></span>
    <span class="now-trigger__shock" aria-hidden="true"></span>
    <span class="now-trigger__disc">
      <span class="now-trigger__sheen" aria-hidden="true"></span>
      <span class="now-trigger__status" aria-hidden="true"><span class="now-live-dot"></span></span>
      <span class="now-trigger__icon" aria-hidden="true">${icon(iconName)}</span>
      <span class="now-trigger__label">${esc(item.title)}</span>
      <span class="now-trigger__hint">
        <span>${esc(now.detail)}</span>
        ${icon("arrowRight", "now-trigger__arrow")}
      </span>
    </span>
  </button>
</div>`;
    })
    .join("\n");

  const launcher =
    count >= 3
      ? `<div class="now-launcher-wrap">
  <button class="now-launcher" type="button" data-now-launcher aria-expanded="false" aria-controls="now-orbs" aria-label="الخدمات الحالية النشطة" title="الخدمات الحالية النشطة">
    <span class="now-trigger__aura" aria-hidden="true"></span>
    <span class="now-trigger__ripple now-trigger__ripple--1" aria-hidden="true"></span>
    <span class="now-trigger__ripple now-trigger__ripple--2" aria-hidden="true"></span>
    <span class="now-trigger__rim" aria-hidden="true"></span>
    <span class="now-launcher__badge" aria-hidden="true" data-no-translate>${count}</span>
    <span class="now-trigger__disc">
      <span class="now-trigger__sheen" aria-hidden="true"></span>
      <span class="now-trigger__status" aria-hidden="true"><span class="now-live-dot"></span></span>
      <span class="now-trigger__icon now-launcher__ico-open" aria-hidden="true">${icon("layers")}</span>
      <span class="now-trigger__icon now-launcher__ico-close" aria-hidden="true">${icon("close")}</span>
      <span class="now-trigger__label">الخدمات النشطة</span>
    </span>
  </button>
</div>`
      : "";

  return `<aside class="now-clouds" id="now-clouds" data-now-count="${count}" data-dock-open="false" aria-label="الخدمات الحالية النشطة">
<div class="now-dock-scrim" data-now-dock-close aria-hidden="true"></div>
<div class="now-orbs" id="now-orbs">
${buttons}
</div>
${launcher}
</aside>`;
}

function nowDialogs() {
  return nowItems
    .map((item, i) => {
      const iconName = item.icon || (i === 0 ? "spark" : i === 1 ? "stethoscope" : "brain");
      const tone = nowTone(item, i);
      const meta = (item.meta || [])
        .map(
          (m, idx) =>
            `<li style="--mi:${idx}"><span class="now-dialog__meta-ico" aria-hidden="true">${icon("check")}</span><span>${esc(m)}</span></li>`
        )
        .join("");
      const modules = (item.modules || [])
        .map(
          (mod, idx) => `<div class="now-dialog__module" style="--mi:${idx}">
        <span class="now-dialog__module-num" aria-hidden="true">${String(idx + 1).padStart(2, "0")}</span>
        <div class="now-dialog__module-body">
          <h3 class="now-dialog__module-title">${esc(mod.title)}</h3>
          ${mod.desc ? `<p class="now-dialog__module-desc">${esc(mod.desc)}</p>` : ""}
        </div>
      </div>`
        )
        .join("");
      return `<dialog class="now-dialog" id="now-dialog-${i}" data-now-tone="${esc(tone)}" aria-labelledby="now-dialog-title-${i}">
  <div class="now-dialog__panel">
    <span class="now-dialog__beam" aria-hidden="true"></span>
    <span class="now-dialog__glow" aria-hidden="true"></span>
    <button class="now-dialog__close" type="button" data-now-close aria-label="${esc(now.close)}"></button>
    <div class="now-dialog__head">
      <span class="now-dialog__badge-icon" aria-hidden="true">${icon(iconName)}</span>
      <span class="now-dialog__eyebrow">
        <span class="now-live-dot" aria-hidden="true"></span>
        <span>${esc(now.dialogEyebrow)}</span>
      </span>
    </div>
    <h2 class="now-dialog__title" id="now-dialog-title-${i}">${esc(item.title)}</h2>
    <p class="now-dialog__lead">${esc(item.desc)}</p>
    ${meta ? `<ul class="now-dialog__meta">${meta}</ul>` : ""}
    ${modules ? `<div class="now-dialog__modules">${modules}</div>` : ""}
    <div class="now-dialog__actions">
      <a class="btn btn--lg now-dialog__cta" href="${esc(item.href)}"><span>${esc(item.cta)}</span>${icon("arrowRight", "now-dialog__cta-arrow")}</a>
      <button class="btn btn--ghost now-dialog__dismiss" type="button" data-now-close><span>${esc(now.close)}</span></button>
    </div>
  </div>
</dialog>`;
    })
    .join("\n");
}

/* ---------- head ---------- */
function head(p) {
  const {
    title,
    desc,
    path,
    type = "website",
    ogImage = "/assets/img/og-cover.jpg",
    noIndex = false,
    extraHead = "",
    jsonLd = null,
  } = p;

  const url = site.origin + (path || "/");
  const fullTitle =
    title.includes("tfkir.net") || title.includes(site.shortName)
      ? title
      : `${title} | ${site.shortName} — ${doctor.nameAr}`;
  const img = ogImage.startsWith("http") ? ogImage : site.origin + ogImage;

  return `<!doctype html>
<html lang="${site.lang}" dir="${site.dir}" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="${esc(doctor.nameAr)}">
<meta name="keywords" content="Dr. Yasser Hassan, tfkir.net, tıbbî düşünce, medical thinking, mantık, argümantasyon, dil, تفكير طبي, منطق, حِجاج">
<meta name="theme-color" content="${site.themeColor}">
<meta name="color-scheme" content="dark light">
<link rel="canonical" href="${esc(url)}">
<link rel="alternate" hreflang="ar" href="${esc(url)}">
<link rel="alternate" hreflang="tr" href="${esc(url)}">
<link rel="alternate" hreflang="en" href="${esc(url)}">
<link rel="alternate" hreflang="x-default" href="${esc(url)}">
${noIndex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">'}
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${esc(site.shortName)}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:locale:alternate" content="tr_TR">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(doctor.nameAr)} — ${esc(site.tagline)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(img)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/img/favicon-16.png" sizes="16x16" type="image/png">
<link rel="icon" href="/assets/img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png" sizes="180x180">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="/assets/css/base.css">
<link rel="stylesheet" href="/assets/css/components.css">
<link rel="stylesheet" href="/assets/css/pages.css">
<script>
/* منع وميض السمة (داكن / غسق / فاتح) */
(function(){try{var t=localStorage.getItem('tfkir-theme');var c={dark:'#0b1530',dusk:'#232c40',light:'#f7f3ea'};if(t&&c[t]){document.documentElement.setAttribute('data-theme',t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',c[t]);}}catch(e){}})();
</script>
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd, null, 2)}</script>` : ""}
${extraHead}
</head>`;
}

/* ---------- header ---------- */
export function header(active = "/") {
  const norm = (u) => (u || "/").replace(/\/index\.html$/, "/").replace(/\.html$/, "") || "/";
  const activeNorm = norm(active);
  const links = nav
    .map(
      (n) =>
        `<a class="nav__link" href="${n.href}"${norm(n.href) === activeNorm ? ' aria-current="page"' : ""}>${esc(n.label)}</a>`
    )
    .join("\n          ");

  const drawerLinks = nav
    .map(
      (n, i) =>
        `<a class="drawer__link" style="--i:${i}" href="${n.href}"${norm(n.href) === activeNorm ? ' aria-current="page"' : ""}>${esc(n.label)}</a>`
    )
    .join("\n        ");

  return `<a class="skip-link" href="#main">تخطَّ إلى المحتوى</a>

<header class="site-header" id="site-header">
  <div class="shell site-header__bar">
    <a class="brand" href="/" aria-label="${esc(doctor.nameAr)} — الصفحة الرئيسية">
      ${brandMark()}
      <span class="brand__text">
        <span class="brand__name">${esc(site.shortName)}</span>
        <span class="brand__sub">tfkir.net</span>
      </span>
    </a>

    <nav class="nav" aria-label="التنقل الرئيسي">
          ${links}
    </nav>

    <div class="header-actions">
      <div class="lang-switch" role="group" aria-label="Language" data-lang-switch></div>
      <button class="icon-btn" id="theme-toggle" type="button" aria-label="تبديل السمة" title="تبديل السمة (داكن / غسق / فاتح)">
        ${icon("moon", "i-moon")}${icon("dusk", "i-dusk")}${icon("sun", "i-sun")}
      </button>
      <a class="btn btn--primary btn--sm" href="/contact">${icon("message")}<span>تواصل</span></a>
      <button class="icon-btn nav-toggle" id="nav-toggle" type="button" aria-label="فتح القائمة" aria-expanded="false" aria-controls="drawer" aria-haspopup="dialog">
        ${icon("menu")}
      </button>
    </div>
  </div>
  <span class="scroll-progress" id="scroll-progress" aria-hidden="true"></span>
</header>

<div class="drawer" id="drawer" data-open="false" role="dialog" aria-modal="true" aria-label="قائمة التنقل">
  <div class="drawer__scrim" data-close-drawer></div>
  <nav class="drawer__panel" aria-label="التنقل في الهاتف">
    <div class="drawer__head">
      <span class="brand">${brandMark("brand__mark--sm")}<span class="brand__text"><span class="brand__name">${esc(site.shortName)}</span><span class="brand__sub">tfkir.net</span></span></span>
      <button class="icon-btn" type="button" data-close-drawer aria-label="إغلاق القائمة">${icon("close")}</button>
    </div>
        ${drawerLinks}
    <div class="drawer__foot">
      <div class="lang-switch" role="group" aria-label="Language" style="margin-inline-end:auto" data-lang-switch></div>
      <a class="btn btn--ghost btn--sm" href="/links">${icon("link")}<span>الروابط</span></a>
      <a class="btn btn--primary btn--sm" href="/contact">${icon("message")}<span>تواصل</span></a>
    </div>
  </nav>
</div>`;
}

/* ---------- footer ---------- */
export function siteFooter() {
  const soc = doctor.socialOrder
    .filter((k) => doctor.socials[k])
    .map(
      (k) =>
        `<a class="social" href="${k === "email" ? `mailto:${doctor.socials[k]}` : esc(doctor.socials[k])}" aria-label="${esc(k)}" target="_blank" rel="noopener noreferrer me">${socialIcon(k)}</a>`
    )
    .join("\n        ");

  const cols = footer.cols
    .map(
      (c) => `<div class="footer-col">
            <h2 class="footer-col__title">${esc(c.title)}</h2>
            <ul>
              ${c.links.map((l) => `<li><a href="${l.href}">${esc(l.label)}</a></li>`).join("\n              ")}
            </ul>
          </div>`
    )
    .join("\n          ");

  return `<footer class="site-footer">
  <div class="shell">
    <div class="footer-top">
      <div>
        <a class="brand" href="/" aria-label="الصفحة الرئيسية">
          ${brandMark()}
          <span class="brand__text">
            <span class="brand__name">${esc(site.shortName)}</span>
            <span class="brand__sub">tfkir.net</span>
          </span>
        </a>
        <p class="footer-brand__text">${esc(footer.tagline)}</p>
        <div class="socials">
        ${soc}
        </div>
      </div>
          ${cols}
    </div>

    <div class="footer-bottom">
      <span>© <span class="latin" id="year">${new Date().getFullYear()}</span> ${esc(doctor.nameAr)} — جميع الحقوق محفوظة.</span>
      <span class="footer-bottom__built"><span class="pulse-dot" aria-hidden="true"></span> ${esc(site.domain)}</span>
    </div>
  </div>
</footer>

<button class="to-top" id="to-top" type="button" aria-label="العودة إلى الأعلى">${icon("arrowUp")}</button>
<div class="toast" id="toast" role="status" aria-live="polite">${icon("checkCircle")}<span id="toast-text"></span></div>`;
}

/* ---------- portrait (hero side image) ---------- */
export function portrait() {
  return `<div class="hero__portrait" data-reveal="scale" style="--d:220ms">
            <span class="portrait__ring" aria-hidden="true"></span>
            <div class="portrait__frame">
              <div class="portrait__fallback" data-portrait-fallback aria-hidden="true">
                <span class="mono" data-no-translate>${esc(doctor.initials)}</span>
              </div>
              <img class="portrait__img" src="/${doctor.portrait}"
                   alt="صورة الدكتور ياسر حسن"
                   width="1024" height="1024" decoding="async" fetchpriority="high"
                   data-portrait-img>
              <span class="portrait__wash" aria-hidden="true"></span>
            </div>
          </div>`;
}

/* ---------- pulse svg ---------- */
export const pulseSvg = `<svg class="pulse-line" viewBox="0 0 1200 62" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 40h120l14-1 12-22 10 38 12-30 12 15h120l14-1 12-22 10 38 12-30 12 15h120l14-1 12-22 10 38 12-30 12 15h120l14-1 12-22 10 38 12-30 12 15h120l14-1 12-22 10 38 12-30 12 15h160"/>
</svg>`;

/* ---------- page shell ---------- */
export function layout(p) {
  return `${head(p)}
<body${p.bodyAttrs || ""}>
${header(p.active || p.path)}

<main id="main">
${p.body}
</main>

${siteFooter()}

${nowClouds()}
${nowDialogs()}

${p.scripts || ""}
<script src="/assets/js/cloud.js" defer></script>
<script src="/assets/js/app.js" defer></script>
</body>
</html>`;
}

/* ---------- page hero (interior pages) ---------- */
export function pageHero({ kicker, title, lead, crumbs = [], aside = "", meta = [] }) {
  const c = crumbs
    .map((x, i) => {
      const last = i === crumbs.length - 1;
      return last
        ? `<span aria-current="page">${esc(x.label)}</span>`
        : `<a href="${x.href}">${esc(x.label)}</a><span class="crumbs__sep" aria-hidden="true">/</span>`;
    })
    .join("\n            ");

  return `<section class="phero">
  <div class="shell">
    <nav class="crumbs" aria-label="مسار التصفح">
            ${c}
    </nav>
    <div class="phero__grid">
      <div>
        <span class="kicker" data-reveal>${esc(kicker)}</span>
        <h1 class="phero__title" data-reveal style="--d:80ms">${title}</h1>
        ${lead ? `<p class="lead phero__lead" data-reveal style="--d:160ms">${lead}</p>` : ""}
        ${
          meta.length
            ? `<div class="post-card__meta" style="margin-top:1.5rem" data-reveal>${meta
                .map((m) => `<span>${m}</span>`)
                .join('<span aria-hidden="true">·</span>')}</div>`
            : ""
        }
      </div>
      ${aside ? `<div class="phero__aside" data-reveal="left" style="--d:200ms">${aside}</div>` : ""}
    </div>
  </div>
</section>`;
}

/* ---------- accordion ---------- */
export function accordion(items, idPrefix = "faq") {
  return `<div class="acc">
          ${items
            .map(
              (f, i) => `<div class="acc__item" data-open="${i === 0}">
            <h3>
              <button class="acc__btn" type="button" aria-expanded="${i === 0}" aria-controls="${idPrefix}-${i}">
                <span>${esc(f.q)}</span>
                <span class="acc__sign" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="acc__panel" id="${idPrefix}-${i}">
              <div><div class="acc__body">${esc(f.a)}</div></div>
            </div>
          </div>`
            )
            .join("\n          ")}
        </div>`;
}

/* ---------- CTA band ---------- */
export function ctaBand({
  title = "لديك فكرة تستحق أن تُكتب؟",
  text = "باب الموقع مفتوح للحوارات الفكرية، وطلبات المحاضرات، ومناقشة أي فكرة طبية أو إنسانية تلتقي عندها الممارسة بالتفكير.",
  primary = { href: "/contact", label: "تواصل مع الدكتور" },
  secondary = { href: "/links", label: "كل الروابط" },
} = {}) {
  return `<section class="section section--tight">
  <div class="shell">
    <div class="cta-band" data-reveal="scale">
      <span class="kicker" style="justify-content:center">${icon("spark")} تواصل</span>
      <h2 class="cta-band__title" style="margin-top:.8rem">${esc(title)}</h2>
      <p class="lead cta-band__text">${esc(text)}</p>
      <div class="cta-band__actions">
        <a class="btn btn--primary btn--lg" href="${primary.href}">${icon("send")}<span>${esc(primary.label)}</span></a>
        <a class="btn btn--ghost btn--lg" href="${secondary.href}">${icon("link")}<span>${esc(secondary.label)}</span></a>
      </div>
    </div>
  </div>
</section>`;
}

/* ---------- JSON-LD ---------- */
export function personLd() {
  const sameAs = doctor.socialOrder
    .filter((k) => k !== "email" && doctor.socials[k])
    .map((k) => doctor.socials[k]);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: doctor.nameAr,
    alternateName: doctor.nameEn,
    jobTitle: "طبيب",
    description: doctor.subtitle,
    url: site.origin + "/",
    email: `mailto:${doctor.email}`,
    image: site.origin + "/" + doctor.portrait,
    address: { "@type": "PostalAddress", addressLocality: doctor.city, addressCountry: "SA" },
    knowsAbout: ["التفكير السريري", "الأدلة الطبية", "التعليم الطبي", "الفلسفة"],
    sameAs,
  };
}

