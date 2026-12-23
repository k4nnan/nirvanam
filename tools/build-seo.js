/* Copies the Tanjore paintings from shop-items.js into shop.html and sitemap.xml as plain
   HTML and structured data, so search engines and AI crawlers that do not run JavaScript
   can read them. Run after changing paintings:  node tools/build-seo.js */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, ".."), file = f => path.join(root, f), BASE = "https://nirvanamstudio.com/";
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(file("shop-items.js"), "utf8"), ctx);
const items = ctx.window.NIRVANAM_ITEMS.filter(i => i.category === "Tanjore paintings" && i.photos && i.photos[0]);
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const today = new Date().toISOString().slice(0, 10);

const cards = items.map(i => `        <article class="tcard" id="${esc(i.id)}">
          <a class="topen" href="${esc(i.photos[0])}"><span class="pic"><img src="${esc(i.photos[0].replace(/\.jpg$/, "-sm.jpg"))}" alt="${esc(i.title)}, Tanjore painting" loading="lazy" decoding="async" width="600" height="750"></span></a>
          <h3 class="tname">${esc(i.title)}</h3>
          <p class="tmeta">${esc(i.description || "")}</p>
        </article>`).join("\n");

const org = { "@type": "Organization", "@id": BASE + "#organization", name: "Nirvanam Studio", url: BASE };
const ld = { "@context": "https://schema.org", "@graph": [org, {
  "@type": "CollectionPage", "@id": BASE + "shop.html", url: BASE + "shop.html",
  name: "Tanjore Paintings and Chettinad Antiques", inLanguage: "en-GB", dateModified: today,
  description: "Framed Tanjore (Thanjavur) paintings available to order in gold paint or gold leaf, and antiques chosen by hand in Karaikudi, Tamil Nadu.",
  publisher: { "@id": org["@id"] },
  mainEntity: { "@type": "ItemList", name: "Tanjore paintings", numberOfItems: items.length,
    itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, item: {
      "@type": "VisualArtwork", "@id": BASE + "shop.html#" + i.id, url: BASE + "shop.html#" + i.id,
      name: i.title, description: i.description, image: BASE + i.photos[0],
      artform: "Painting", artMedium: "Tanjore (Thanjavur) painting" } })) } }] };

function between(text, name, body) {
  const a = `<!-- seo:${name} -->`, z = `<!-- /seo:${name} -->`, i = text.indexOf(a), j = text.indexOf(z);
  if (i < 0 || j < i) throw new Error("Marker missing: " + name);
  return text.slice(0, i + a.length) + "\n" + body + "\n" + text.slice(j);
}
let html = fs.readFileSync(file("shop.html"), "utf8");
html = between(html, "cards", cards);
html = between(html, "data", '<script type="application/ld+json">\n' + JSON.stringify(ld).replace(/</g, "\\u003c") + "\n</script>");
fs.writeFileSync(file("shop.html"), html);

let map = fs.readFileSync(file("sitemap.xml"), "utf8");
map = map.replace(/<url><loc>https:\/\/nirvanamstudio\.com\/shop\.html<\/loc>[\s\S]*?<\/url>/,
  `<url><loc>${BASE}shop.html</loc><lastmod>${today}</lastmod>\n` +
  items.map(i => `    <image:image><image:loc>${BASE}${esc(i.photos[0])}</image:loc></image:image>`).join("\n") + "\n  </url>");
fs.writeFileSync(file("sitemap.xml"), map);
console.log(items.length + " paintings written");
