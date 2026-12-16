/* ysynko.de — static site builder.
   Usage:  node build.js <output-folder>
   Reads content.js + static/, writes a complete site that can be uploaded to GitHub Pages as-is.
   Every page is plain HTML: search engines see all text, no JavaScript is needed to read it. */

const fs = require("fs");
const path = require("path");
const { shared: S, en, de } = require("./content.js");

const OUT = path.resolve(process.argv[2] || path.join(__dirname, "..", "site"));
const HERE = __dirname;

// ---------------------------------------------------------------- helpers
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// allow only <strong> from content strings
const rich = (s) => esc(s).replace(/&lt;(\/?)strong&gt;/g, "<$1strong>");
const isPlaceholder = (v) => /^\[.*\]$/.test(String(v).trim());
const field = (v) => (isPlaceholder(v) ? `<span class="placeholder">${esc(v)}</span>` : esc(v));
const reverse = (s) => s.split("").reverse().join("");
const write = (rel, data) => {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, data);
};
const copyDir = (src, dst, skip = []) => {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    if (skip.includes(e.name)) continue;
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    e.isDirectory() ? copyDir(s, d, skip) : fs.copyFileSync(s, d);
  }
};

// Content-Security-Policy: everything comes from this domain, nothing else is allowed.
// (GitHub Pages cannot send real security headers, so the policy is set in the page.)
const CSP = [
  "default-src 'none'", "img-src 'self'", "style-src 'self'", "font-src 'self'",
  "script-src 'self'", "connect-src 'none'", "form-action 'none'", "base-uri 'self'",
  "object-src 'none'", "manifest-src 'self'", "upgrade-insecure-requests",
].join("; ");

function head({ L, title, description, canonical, alternates, robots, jsonld }) {
  const alt = (alternates || []).map(([hl, href]) => `<link rel="alternate" hreflang="${hl}" href="${href}">`).join("\n");
  return `<!DOCTYPE html>
<html lang="${L.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${esc(S.name)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${canonical}">
${alt}
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${S.domain}/preview.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${L.meta.ogLocale}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#2F4558">
<link rel="preload" href="/assets/fonts/serif-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/sans-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ""}
<script src="/assets/site.js" defer></script>
</head>`;
}

function header(L, other, { nav = true } = {}) {
  const langSwitch = L.lang === "en"
    ? `<span aria-current="true">EN</span><a href="${other.path}" hreflang="de" lang="de">DE</a>`
    : `<a href="${other.path}" hreflang="en" lang="en">EN</a><span aria-current="true">DE</span>`;
  return `<a class="skip" href="#main">${esc(L.ui.skip)}</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="${L.path}"><span class="node" aria-hidden="true"></span>${esc(S.name)}</a>
    ${nav ? `<nav class="nav" aria-label="Main">${L.nav.map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`).join("")}</nav>` : ""}
    <div class="lang" role="group" aria-label="${esc(L.ui.langLabel)}">${langSwitch}</div>
  </div>
</header>`;
}

function footer(L) {
  return `<footer class="site-footer">
  <div class="wrap footer-inner">
    <span>${esc(L.footer)}</span>
    <div class="footer-links">
      <a href="/impressum.html" hreflang="de">${esc(L.ui.impressum)}</a>
      <a href="/datenschutz.html" hreflang="de">${esc(L.ui.privacy)}</a>
      <a href="${S.linkedin}" rel="noopener noreferrer" target="_blank">LinkedIn</a>
    </div>
  </div>
</footer>
</body>
</html>
`;
}

const sectionHead = (label, title, intro, id) => `
    <div class="section-head${intro ? "" : " single"}">
      <div><div class="label"><span class="node" aria-hidden="true"></span>${esc(label)}</div><h2 id="${id}-h">${esc(title)}</h2></div>
      ${intro ? `<p>${rich(intro)}</p>` : ""}
    </div>`;

// ---------------------------------------------------------------- main page
function mainPage(L, other) {
  const url = S.domain + L.path;
  const jsonld = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "url": url,
    "inLanguage": L.lang,
    "mainEntity": {
      "@type": "Person",
      "name": S.name,
      "url": S.domain + "/",
      "image": S.domain + "/assets/img/portrait.jpg",
      "jobTitle": "SAP Transformation & Portfolio Governance Executive",
      "description": L.meta.description,
      "address": { "@type": "PostalAddress", "addressCountry": "DE" },
      "sameAs": [S.linkedin],
      "knowsLanguage": ["en", "de", "uk", "ru"],
      "knowsAbout": ["SAP S/4HANA", "SAP Cloud ALM", "SAP Activate", "Strategic Portfolio Management", "Programme Management", "PMO", "Centre of Excellence", "IT Governance", "Business Readiness", "Cutover"],
      "hasCredential": [
        "PfMP — Portfolio Management Professional (PMI)", "PMP — Project Management Professional (PMI)",
        "PMI-ACP — Agile Certified Practitioner (PMI)", "SAP Certified Associate — SAP Activate Project Manager",
      ].map((n) => ({ "@type": "EducationalOccupationalCredential", "name": n })),
    },
  };

  const h = L.hero;
  const body = `
<main id="main">
<section class="hero" aria-labelledby="name">
  <div class="wrap hero-grid">
    <div>
      <div class="label"><span class="node" aria-hidden="true"></span>${esc(h.label)}</div>
      <h1 id="name">${esc(S.name)}</h1>
      <p class="claim">${esc(h.claim)}</p>
      <p class="thesis">${rich(h.thesis)}</p>
      <p class="intro">${rich(h.intro)}</p>
      <div class="cta">
        <a class="btn btn-primary" href="#experience">${esc(h.ctaPrimary)}</a>
        <a class="btn btn-ghost" href="#contact">${esc(h.ctaSecondary)}</a>
      </div>
    </div>
    <figure class="portrait">
      <img src="/assets/img/portrait.jpg" width="720" height="900" alt="${esc(h.photoAlt)}" fetchpriority="high">
      <span class="node n1" aria-hidden="true"></span><span class="node n2" aria-hidden="true"></span>
    </figure>
  </div>
</section>

<div class="proof">
  <div class="wrap">
    <dl class="proof-panel">
      ${L.proof.map(([v, l]) => `<div class="proof-item"><dt class="proof-val">${esc(v)}</dt><dd class="proof-lbl">${esc(l)}</dd></div>`).join("\n      ")}
    </dl>
  </div>
</div>

<section class="section" id="about" aria-labelledby="about-h">
  <div class="wrap">
    <div class="section-head">
      <div><div class="label"><span class="node" aria-hidden="true"></span>${esc(L.about.label)}</div><h2 id="about-h">${esc(L.about.title)}</h2></div>
      <div class="about-text">${L.about.paragraphs.map((p) => `<p>${rich(p)}</p>`).join("")}</div>
    </div>
  </div>
</section>

<section class="section alt" id="model" aria-labelledby="model-h">
  <div class="wrap">
    ${sectionHead(L.model.label, L.model.title, L.model.intro, "model")}
    <ol class="chain">
      ${L.model.items.map(([t, r, d, e]) => `<li class="chain-item">
        <span class="node" aria-hidden="true"></span>
        <div><h3 class="chain-title">${esc(t)}</h3><div class="chain-role">${esc(r)}</div></div>
        <div class="chain-body"><p class="chain-desc">${rich(d)}</p><span class="pill">${esc(e)}</span></div>
      </li>`).join("\n      ")}
    </ol>
  </div>
</section>

<section class="section" id="experience" aria-labelledby="experience-h">
  <div class="wrap">
    ${sectionHead(L.experience.label, L.experience.title, "", "experience")}
    <ol class="timeline">
      ${L.experience.roles.map((r) => `<li class="role">
        <div class="role-period"><span class="node" aria-hidden="true"></span>${esc(r.period)}</div>
        <div>
          <div class="role-head"><h3 class="role-company">${esc(r.company)}</h3><span class="role-meta">${esc(r.meta)}</span></div>
          <div class="role-title">${esc(r.role)}</div>
          <ul>${r.bullets.map((b) => `<li>${rich(b)}</li>`).join("")}</ul>
          <div class="tags">${r.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        </div>
      </li>`).join("\n      ")}
    </ol>
    <p class="earlier">${rich(L.experience.earlier)}</p>
  </div>
</section>

<section class="section alt" id="recognition" aria-labelledby="recognition-h">
  <div class="wrap">
    ${sectionHead(L.recognition.label, L.recognition.title, "", "recognition")}
    <div class="recog">
      <figure class="quote">
        <blockquote>${esc(L.recognition.quote)}</blockquote>
        <figcaption><div class="who">${esc(L.recognition.who)}</div><div class="who-role">${esc(L.recognition.whoRole)}</div></figcaption>
      </figure>
      <ul class="awards">
        ${L.recognition.awards.map(([y, t]) => `<li><span class="yr">${esc(y)}</span><span class="txt">${esc(t)}</span></li>`).join("\n        ")}
      </ul>
    </div>
  </div>
</section>

<section class="section" id="competencies" aria-labelledby="competencies-h">
  <div class="wrap">
    ${sectionHead(L.competencies.label, L.competencies.title, "", "competencies")}
    <div class="comp-grid">
      ${L.competencies.groups.map(([g, items]) => `<div class="card"><h3><span class="node" aria-hidden="true"></span>${esc(g)}</h3><ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("\n      ")}
    </div>
    <div class="langs"><div><strong>${esc(L.competencies.languagesLabel)}:</strong></div>${L.competencies.languages.map(([n, l]) => `<div><strong>${esc(n)}</strong>${esc(l)}</div>`).join("")}</div>
  </div>
</section>

<section class="section alt" id="education" aria-labelledby="education-h">
  <div class="wrap">
    ${sectionHead(L.education.label, L.education.title, "", "education")}
    <div class="edu-grid">
      ${L.education.items.map(([n, o, w]) => `<div class="edu-item"><div><div class="edu-name">${esc(n)}</div><div class="edu-org">${esc(o)}</div></div>${w ? `<div class="edu-when">${esc(w)}</div>` : ""}</div>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="section" id="mandate" aria-labelledby="mandate-h">
  <div class="wrap">
    ${sectionHead(L.mandate.label, L.mandate.title, L.mandate.intro, "mandate")}
    <div class="mandate-grid">
      ${L.mandate.roles.map(([t, d]) => `<div class="mandate-card"><h3><span class="node" aria-hidden="true"></span>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("\n      ")}
    </div>
    <dl class="terms">
      ${L.mandate.terms.map(([k, v]) => `<div class="term"><dt class="term-k">${esc(k)}</dt><dd class="term-v">${esc(v)}</dd></div>`).join("\n      ")}
    </dl>
  </div>
</section>

<section class="contact" id="contact" aria-labelledby="contact-h">
  <div class="wrap contact-grid">
    <div>
      <div class="label"><span class="node" aria-hidden="true"></span>${esc(L.contact.label)}</div>
      <h2 id="contact-h">${esc(L.contact.title)}</h2>
      <p>${rich(L.contact.text)}</p>
      <ul class="contact-facts">${L.contact.facts.map((f) => `<li><span class="node" aria-hidden="true"></span>${esc(f)}</li>`).join("")}</ul>
    </div>
    <div class="contact-actions">
      <button class="btn btn-primary" type="button" data-reveal="${esc(reverse(S.emailWeb))}" aria-controls="email-out">${esc(L.contact.revealBtn)}</button>
      <p class="email-out" id="email-out" hidden aria-live="polite"></p>
      <a class="btn btn-ghost" href="${S.linkedin}" rel="noopener noreferrer" target="_blank">${esc(L.contact.linkedinBtn)}</a>
    </div>
  </div>
</section>
</main>`;

  return head({
    L, title: L.meta.title, description: L.meta.description, canonical: url,
    alternates: [["en", S.domain + "/"], ["de", S.domain + "/de/"], ["x-default", S.domain + "/"]],
    robots: "index, follow, max-image-preview:large, noai, noimageai",
    jsonld,
  }) + "\n<body>\n" + header(L, other) + body + "\n" + footer(L);
}

// ---------------------------------------------------------------- legal pages (German, as required)
const G = S.legal;
const addressBlock = `<address>${esc(S.name)}<br>${field(G.street)}<br>${field(G.city)}<br>${esc(G.country)}</address>`;

function legalPage(file, title, inner) {
  const L = de;
  return head({
    L, title: `${title} | ${S.name}`, description: `${title} – ${S.name}`,
    canonical: `${S.domain}/${file}`, robots: "noindex, follow",
  }) + `\n<body>\n` + header(L, en, { nav: false }) + `
<main id="main" class="legal">
  <div class="wrap">
    <a class="back" href="/de/">← ${esc(L.ui.backHome)}</a>
    <div class="label"><span class="node" aria-hidden="true"></span>${esc(S.name)}</div>
    <h1>${esc(title)}</h1>
${inner}
  </div>
</main>
` + footer(L);
}

const impressum = legalPage("impressum.html", "Impressum", `
    <h2>Angaben gemäß § 5 DDG</h2>
    ${addressBlock}

    <h2>Kontakt</h2>
    <p>E-Mail: <a href="mailto:${S.emailLegal}">${S.emailLegal}</a>${G.phone ? `<br>Telefon: ${field(G.phone)}` : ""}</p>
    ${G.vatId ? `<h2>Umsatzsteuer-Identifikationsnummer</h2><p>gemäß § 27a Umsatzsteuergesetz: ${field(G.vatId)}</p>` : ""}

    <h2>Hinweis zur Website</h2>
    <p>Diese Website dient der beruflichen Selbstdarstellung. Sie verwendet keine Cookies, keine Analyse- oder Tracking-Werkzeuge und lädt keine Inhalte von Drittanbietern. Einzelheiten finden Sie in der <a href="/datenschutz.html">Datenschutzerklärung</a>.</p>

    <h2>Widerspruch gegen Werbung</h2>
    <p>Die hier veröffentlichten Kontaktdaten dürfen nicht für unverlangt zugesandte Werbung, Angebote oder Informationsmaterial genutzt werden. Einer solchen Verwendung wird ausdrücklich widersprochen; rechtliche Schritte, etwa bei unerwünschten Werbe-E-Mails, bleiben vorbehalten.</p>

    <h2>Haftung für Links</h2>
    <p>Diese Website enthält Links zu externen Angeboten (z. B. LinkedIn), auf deren Inhalte ich keinen Einfluss habe. Für diese Inhalte ist der jeweilige Anbieter verantwortlich. Bei Bekanntwerden von Rechtsverletzungen werden entsprechende Links umgehend entfernt.</p>
`);

const datenschutz = legalPage("datenschutz.html", "Datenschutzerklärung", `
    <p class="note">Kurz gesagt: Diese Website setzt keine Cookies, nutzt keine Analyse- oder Tracking-Dienste und bindet keine externen Inhalte ein. Schriften und Bilder werden vom eigenen Server geladen. Personenbezogene Daten fallen nur beim technischen Betrieb durch den Hoster und bei einer Kontaktaufnahme per E-Mail an.</p>

    <h2>1. Verantwortlicher</h2>
    ${addressBlock}
    <p>E-Mail: <a href="mailto:${S.emailLegal}">${S.emailLegal}</a></p>

    <h2>2. Hosting über GitHub Pages</h2>
    <p>Diese Website wird über GitHub Pages bereitgestellt, einen Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf der Seiten verarbeitet GitHub technisch notwendige Daten, insbesondere Ihre IP-Adresse, Datum und Uhrzeit des Zugriffs, die aufgerufene Seite sowie Angaben zu Browser und Betriebssystem. GitHub protokolliert IP-Adressen nach eigenen Angaben zu Sicherheitszwecken.</p>
    <p>Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse liegt in der sicheren und zuverlässigen Bereitstellung der Website. Ich selbst erhalte von GitHub keine Zugriffsprotokolle und werte keine Besucherdaten aus.</p>
    <p>Dabei können Daten in die USA übermittelt werden. GitHub ist nach dem EU-U.S. Data Privacy Framework zertifiziert; die Übermittlung stützt sich auf den Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO). Weitere Informationen: <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener noreferrer" target="_blank">Datenschutzerklärung von GitHub</a>.</p>

    <h2>3. Keine Cookies, kein Tracking, lokale Schriften</h2>
    <p>Es werden keine Cookies gesetzt und keine Inhalte auf Ihrem Endgerät gespeichert. Es kommen keine Analyse-, Werbe- oder Social-Media-Dienste zum Einsatz. Schriftarten (Source Serif 4, Source Sans 3) und Bilder liegen auf demselben Server wie die Website; beim Aufruf werden dafür keine Daten an Dritte wie Google übertragen.</p>

    <h2>4. Kontakt per E-Mail</h2>
    <p>Wenn Sie mir eine E-Mail schreiben, verarbeite ich Ihre Angaben (z. B. Name, E-Mail-Adresse, Inhalt der Nachricht), um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit die Anfrage auf eine Zusammenarbeit oder ein Beschäftigungsverhältnis gerichtet ist, im Übrigen Art. 6 Abs. 1 lit. f DSGVO. Die Daten werden gelöscht, sobald sie für diesen Zweck nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</p>
    <p>Die E-Mail-Postfächer werden von der IONOS SE, Elgendorfer Straße 57, 56410 Montabaur, als Auftragsverarbeiter betrieben.</p>
    <p>Die E-Mail-Adresse auf der Startseite wird erst nach einem Klick angezeigt. Dies dient allein dem Schutz vor automatisiertem Adress-Sammeln; dabei werden keine Daten erhoben oder übertragen.</p>

    <h2>5. Link zu LinkedIn</h2>
    <p>Die Website enthält einen einfachen Link zu meinem LinkedIn-Profil, aber keine eingebetteten LinkedIn-Inhalte. Daten werden erst übertragen, wenn Sie den Link anklicken und damit die Website der LinkedIn Ireland Unlimited Company, Wilton Place, Dublin 2, Irland, aufrufen. Dort gilt die <a href="https://de.linkedin.com/legal/privacy-policy" rel="noopener noreferrer" target="_blank">Datenschutzrichtlinie von LinkedIn</a>.</p>

    <h2>6. Ihre Rechte</h2>
    <p>Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Soweit eine Verarbeitung auf Art. 6 Abs. 1 lit. f DSGVO beruht, können Sie ihr nach Art. 21 DSGVO aus Gründen, die sich aus Ihrer besonderen Situation ergeben, widersprechen.</p>
    <p>Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO), insbesondere in dem Bundesland Ihres Wohnorts oder Arbeitsplatzes.</p>

    <h2>7. Stand</h2>
    <p>${esc(G.stand)}</p>
`);

// ---------------------------------------------------------------- 404, robots, sitemap, favicon
const notFound = head({
  L: en, title: `Page not found | ${S.name}`, description: "Page not found", canonical: S.domain + "/404.html", robots: "noindex",
}) + `\n<body>\n` + header(en, de, { nav: false }) + `
<main id="main" class="legal"><div class="wrap">
  <div class="label"><span class="node" aria-hidden="true"></span>404</div>
  <h1>This page does not exist.</h1>
  <p><a class="back" href="/">← Back to the main page</a> · <a class="back" href="/de/">← Zur Startseite (DE)</a></p>
</div></main>
` + footer(en);

// Search engines and user-initiated assistants are welcome; bulk AI-training and
// data-harvesting crawlers are asked to stay away. Note: only well-behaved bots obey robots.txt.
const blocked = [
  "GPTBot", "ClaudeBot", "anthropic-ai", "CCBot", "Google-Extended", "Applebot-Extended",
  "Bytespider", "Meta-ExternalAgent", "meta-externalagent", "FacebookBot", "Amazonbot",
  "cohere-ai", "cohere-training-data-crawler", "Diffbot", "ImagesiftBot", "Omgilibot", "Omgili",
  "Timpibot", "AI2Bot", "Ai2Bot-Dolma", "PanguBot", "Kangaroo Bot", "img2dataset", "Scrapy",
  "magpie-crawler", "DataForSeoBot", "PetalBot", "SemrushBot", "AhrefsBot", "MJ12bot", "DotBot",
];
const robots = `# ysynko.de — crawler policy
# Search engines are welcome. AI-training and bulk data-harvesting crawlers are not.
${blocked.map((b) => `User-agent: ${b}`).join("\n")}
Disallow: /

User-agent: *
Allow: /
Disallow: /_source/

Sitemap: ${S.domain}/sitemap.xml
`;

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[["/", "en"], ["/de/", "de"]].map(([p]) => `  <url>
    <loc>${S.domain}${p}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${S.domain}/"/>
    <xhtml:link rel="alternate" hreflang="de" href="${S.domain}/de/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${S.domain}/"/>
  </url>`).join("\n")}
</urlset>
`;

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#2F4558"/><rect x="22" y="22" width="20" height="20" fill="#D2B27A"/></svg>`;

// ---------------------------------------------------------------- write everything
fs.rmSync(OUT, { recursive: true, force: true });
copyDir(path.join(HERE, "static"), OUT);
write("index.html", mainPage(en, de));
write("de/index.html", mainPage(de, en));
write("impressum.html", impressum);
write("datenschutz.html", datenschutz);
write("404.html", notFound);
write("robots.txt", robots);
write("sitemap.xml", sitemap);
write("favicon.svg", favicon);
write("CNAME", "ysynko.de\n");
// Keep the editable source inside the repository (folders starting with "_" are not published by GitHub Pages).
copyDir(HERE, path.join(OUT, "_source"), ["node_modules"]);

// Inline style attributes would violate the CSP — fail loudly if one sneaks in.
for (const f of ["index.html", "de/index.html", "impressum.html", "datenschutz.html", "404.html"]) {
  const html = fs.readFileSync(path.join(OUT, f), "utf8");
  if (/\sstyle="/.test(html)) throw new Error("Inline style found in " + f + " (blocked by CSP)");
}
const todo = [G.street, G.city].filter(isPlaceholder);
console.log("Built ->", OUT);
if (todo.length) console.log("WARNING: Impressum still contains placeholders:", todo.join(", "));
