// Runs after `vite build`. Creates one HTML entry page per language
// (dist/fr/index.html, dist/en/index.html, ...) with the right <html lang>,
// title, description, canonical URL and hreflang links, so search engines
// index each language separately. Also writes 404.html for client-side routes.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const SITE = "https://shapemarket.fr";
const languages = JSON.parse(readFileSync("src/lib/languages.json", "utf8"));
const codes = Object.keys(languages);
const template = readFileSync("dist/index.html", "utf8");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const alternates =
  codes.map((c) => `    <link rel="alternate" hreflang="${languages[c].hreflang}" href="${SITE}/${c}/" />`).join("\n") +
  `\n    <link rel="alternate" hreflang="x-default" href="${SITE}/" />`;

const setMeta = (html, attr, key, value) => {
  const re = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`Missing <meta ${attr}="${key}"> in index.html`);
  return html.replace(re, `$1${esc(value)}$2`);
};

const page = (lang) => {
  const m = languages[lang];
  let html = template.replace(/<html lang="[^"]*"/, `<html lang="${m.htmlLang}"`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`);
  html = setMeta(html, "name", "description", m.description);
  html = setMeta(html, "property", "og:title", m.title);
  html = setMeta(html, "property", "og:description", m.description);
  html = setMeta(html, "property", "og:url", `${SITE}/${lang}/`);
  html = setMeta(html, "property", "og:locale", m.ogLocale);
  html = setMeta(html, "name", "twitter:title", m.title);
  html = setMeta(html, "name", "twitter:description", m.description);
  const head = `    <link rel="canonical" href="${SITE}/${lang}/" />\n${alternates}\n  </head>`;
  return html.replace("</head>", head);
};

for (const lang of codes) {
  mkdirSync(`dist/${lang}`, { recursive: true });
  writeFileSync(`dist/${lang}/index.html`, page(lang));
  // Legal notice and privacy policy: real entry pages so they load directly (no 404).
  for (const [slug, key] of [["legal", "legalTitle"], ["privacy", "privacyTitle"]]) {
    const title = `${languages[lang][key]} | Shape Market`;
    let html = page(lang)
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
      .replace(`<link rel="canonical" href="${SITE}/${lang}/" />`, `<link rel="canonical" href="${SITE}/${lang}/${slug}/" />`)
      .replace(alternates, codes.map((c) => `    <link rel="alternate" hreflang="${languages[c].hreflang}" href="${SITE}/${c}/${slug}/" />`).join("\n"));
    html = setMeta(html, "property", "og:url", `${SITE}/${lang}/${slug}/`);
    mkdirSync(`dist/${lang}/${slug}`, { recursive: true });
    writeFileSync(`dist/${lang}/${slug}/index.html`, html);
  }
}
// Root page: language-neutral entry point (redirects in the browser), with hreflang links.
writeFileSync("dist/index.html", template.replace("</head>", `${alternates}\n  </head>`));
writeFileSync("dist/404.html", template);
console.log(`Prerendered language pages: ${codes.join(", ")}`);
