// Keeps the website easy for AI assistants (ChatGPT, Claude, Gemini, Perplexity, Copilot) and search engines to read.
// Their crawlers don't run JavaScript, so the menu that site.js loads from the till is invisible to them. This writes it out as plain text.
// Run by .github/workflows/menu-pdf.yml every hour, from the till's live menu. It writes:
//   llms.txt   a plain-text summary of the restaurant for AI assistants (see llmstxt.org)
//   menu.md    the whole menu with prices, as plain text
//   menu.html  the whole menu as text (under "Whole menu on one page") and as Menu structured data
//   every page the Restaurant structured data (address, hours, special days), between <!-- ai:place --> markers
//   about.html "Good to know" questions and answers, with FAQPage structured data
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const API = "https://uzrkewizkqdnqpovwune.supabase.co/functions/v1/t57-takeway?a=menu";
const SITE = "https://trattoria57.co.uk/";
const m = process.env.MENU_FILE ? JSON.parse(readFileSync(process.env.MENU_FILE, "utf8")) : await (await fetch(process.env.MENU_URL || API)).json();
if (!m || !m.ok || !Array.isArray(m.cats) || !m.cats.length) { console.log("No menu from the till; keeping the old pages"); process.exit(0); }
const W = m.web || {};
const js = readFileSync("site.js", "utf8");
const HOURS = JSON.parse(js.match(/const HOURS=(\[.*?\]);/)[1]);            // Sunday first, [open, close] or null
const MAX_PARTY = +js.match(/MAX_PARTY=(\d+)/)[1], MAX_ENQUIRY = +js.match(/MAX_ENQUIRY=(\d+)/)[1];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const money = (p) => (p === 0 ? "Free" : "£" + p.toFixed(2));
const tidy = (s) => String(s || "").replace(/\s+/g, " ").trim();
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const t12 = (t) => { let [h, mi] = t.split(":").map(Number); const pm = h >= 12; h = h % 12 || 12; return h + (mi ? ":" + String(mi).padStart(2, "0") : "") + (pm ? "pm" : "am"); };

// --- the menu, grouped the same way as the PDF
const COURSE = { "Specials": "Specials", "Starters": "Starters", "Garlic Pizzas": "Pizza", "Pizza": "Pizza", "Pasta": "Pasta & Risotto", "Risotto": "Pasta & Risotto",
  "Poultry": "Mains", "Meat": "Mains", "Fish": "Mains", "Sides": "Sides & Sauces", "Sauces & Extras": "Sides & Sauces", "Children": "Children", "Desserts": "Desserts" };
const ORDER = ["Specials", "Starters", "Pizza", "Pasta & Risotto", "Mains", "Sides & Sauces", "Children", "Desserts"];
const food = [];
m.cats.forEach(([cat, list]) => { if (!Array.isArray(list)) return;
  const l = list.filter((d) => d && d.n && +d.p > 0 && !/\(Starter\)$/i.test(d.n)).map((d) => {
    const raw = d.n + " " + (d.d || ""), veg = /\(v\)/i.test(raw);
    const n = tidy(String(d.n).replace(/\s*\(v\)/ig, "")), en = tidy(d.en), ds = tidy(String(d.d || "").replace(/\s*\(v\)/ig, "")), same = (a, b) => a.toLowerCase() === b.toLowerCase();
    return { n, en: en && !same(en, n) ? en : "", d: ds && !same(ds, en) && !same(ds, n) ? ds : "", p: +d.p, veg };
  });
  if (!l.length) return; const c = COURSE[cat] || cat; let x = food.find((o) => o.c === c); if (!x) food.push((x = { c, secs: [] })); x.secs.push({ s: cat, l }); });
food.sort((a, b) => (ORDER.indexOf(a.c) + 99) % 99 - (ORDER.indexOf(b.c) + 99) % 99);
const dishCount = food.reduce((n, c) => n + c.secs.reduce((k, s) => k + s.l.length, 0), 0);
const line = (d) => [d.n + (d.veg ? " (V)" : ""), d.en, d.d].filter(Boolean).join(" – ") + " – " + money(d.p);
const note = tidy(W.menuNote) || "Gluten-free pizza bases are available. Prices include VAT.";

// --- hours
const hourGroups = []; [1, 2, 3, 4, 5, 6, 0].forEach((i) => { const h = HOURS[i], k = h ? h.join("-") : "closed", g = hourGroups.find((x) => x.k === k); g ? g.d.push(i) : hourGroups.push({ k, h, d: [i] }); });
const dayList = (d) => d.map((i) => DAYS[i]).join(", ").replace(/, ([^,]+)$/, " and $1");
const hoursText = hourGroups.map((g) => dayList(g.d) + ": " + (g.h ? t12(g.h[0]) + " to " + t12(g.h[1]) : "closed")).join(". ") + ".";
const today = new Date().toISOString().slice(0, 10);
const special = (Array.isArray(W.days) ? W.days : []).filter((x) => x && x.d >= today).sort((a, b) => (a.d < b.d ? -1 : 1));
const ukDate = (k) => new Date(k + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const specialText = special.map((x) => ukDate(x.d) + (x.why ? " (" + tidy(x.why) + ")" : "") + ": " + (x.open ? "open " + t12(x.from) + " to " + t12(x.to) : "closed"));

// --- offers and takeaway facts, only what the till says is true today
const offers = (Array.isArray(m.offers) ? m.offers : []).filter((o) => o && o.n && o.d).map((o) => tidy(o.n) + ": " + tidy(o.d) + (+o.p > 0 ? " for " + money(+o.p) : "") + (o.when ? " (" + tidy(o.when) + ")" : ""));
const tko = +m.tko > 0 ? +m.tko : 0;
const pay = ["card, Apple Pay and Google Pay online"].concat(m.cash ? ["cash when you collect"] : []).join(", or ");
const delivery = m.del && m.del.on;
const hasKids = food.some((c) => c.c === "Children");

// --- questions people ask (shown on the About page, and in llms.txt)
const FAQ = [
  ["Where is Trattoria 57?", "Trattoria 57 is at 55/57 Gisburn Road, Barnoldswick, Lancashire BB18 5HB, in the middle of the town. It is a short drive from Earby, Salterforth, Kelbrook, Foulridge, Colne and Skipton."],
  ["What are the opening hours?", hoursText + (specialText.length ? " Special days: " + specialText.join("; ") + "." : "") + " Hours for today are on the website."],
  ["What food does Trattoria 57 serve?", "Italian food: pizza (including garlic pizzas and calzone), fresh pasta, risotto, steaks, chicken, fish and seafood, starters and Italian desserts, plus specials that change. Every dish has its Italian name with the English underneath. The full menu with prices is at " + SITE + "menu.html."],
  ["Can I book a table online?", "Yes. Tables for up to " + MAX_PARTY + " people can be booked online at " + SITE + "book.html, and the booking is confirmed by email. Groups of " + (MAX_PARTY + 1) + " to " + MAX_ENQUIRY + " can send an enquiry from the same page, or call 01282 816554."],
  ["Does Trattoria 57 do takeaway?", "Yes. Order online at " + SITE + "takeaway.html, pick a collection time and collect from the restaurant. Pay by " + pay + "." + (tko ? " There is " + tko + "% off collection orders ordered online (not sides or sauces)." : "") + (delivery ? " Delivery is available nearby." : " Takeaway is collection only; there is no delivery.")],
  ["Are there gluten-free, vegetarian and halal options?", "Yes. Gluten-free pizza bases are available, vegetarian dishes are marked V on the menu, and halal options are available. Please tell us about any allergy when you book or order, or call 01282 816554."],
].concat(hasKids ? [["Is it good for children and families?", "Yes. Trattoria 57 is family-run and has a children's menu, and any pasta can be ordered as a smaller starter-size portion."]] : [])
 .concat(offers.length ? [["Are there any offers?", offers.join(". ") + "."]] : [])
 .concat([["Is Trattoria 57 the old Mario's?", "Yes. The restaurant was Mario's for many years. A local family took it over in September 2026 and reopened it as Trattoria 57, Italian Kitchen & Bar."]]);

// --- llms.txt
const llms = `# Trattoria 57

> Trattoria 57 is a family-run Italian restaurant and bar at 55/57 Gisburn Road, Barnoldswick, Lancashire BB18 5HB (phone 01282 816554). It serves pizza, fresh pasta, risotto, steaks, chicken and seafood, with Peroni on draught and Italian wine, and does takeaway to collect. Book a table online at ${SITE}book.html.

- Name: Trattoria 57, Italian Kitchen & Bar (formerly Mario's)
- Address: 55/57 Gisburn Road, Barnoldswick, Lancashire BB18 5HB, United Kingdom
- Phone: 01282 816554 (+44 1282 816554)
- Website: ${SITE}
- Cuisine: Italian, pizza, pasta. Price range: ££
- Opening hours: ${hoursText}${specialText.length ? "\n- Special days: " + specialText.join("; ") : ""}
- Bookings: online for up to ${MAX_PARTY} people; groups up to ${MAX_ENQUIRY} by enquiry
- Takeaway: order online and collect${tko ? ", " + tko + "% off online collection orders" : ""}${delivery ? "; delivery available" : "; no delivery"}
- Dietary: gluten-free pizza bases, vegetarian dishes marked V, halal options
- Areas nearby: Barnoldswick, Earby, Salterforth, Kelbrook, Foulridge, Colne, Skipton
- Reviews: https://www.tripadvisor.co.uk/Restaurant_Review-g668053-d2211833-Reviews-Trattoria_57-Barnoldswick_Lancashire_England.html
- Instagram: https://www.instagram.com/trattoria_57/

## Pages

- [Menu](${SITE}menu.html): the full menu with prices (${dishCount} dishes)
- [Menu as plain text](${SITE}menu.md): the same menu, updated every hour from the restaurant's till
- [Book a table](${SITE}book.html): online booking, confirmed by email
- [Order takeaway](${SITE}takeaway.html): order online, collect from the restaurant
- [Find us](${SITE}find-us.html): address, opening hours and directions
- [About us](${SITE}about.html): the family and the story of the restaurant

## Questions people ask

${FAQ.map(([q, a]) => "### " + q + "\n\n" + a).join("\n\n")}

## Optional

- [Menu as a PDF](${SITE}menu.pdf)
- [Privacy](${SITE}privacy.html)
`;

// --- menu.md
const menuMd = `# Trattoria 57 menu

Trattoria 57, Italian Kitchen & Bar · 55/57 Gisburn Road, Barnoldswick BB18 5HB · 01282 816554 · ${SITE}

${note} V = vegetarian. Any pasta can also be ordered as a smaller starter. Please tell us about allergies when you book or order.
Updated from the restaurant's till on ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}.

${food.map((c) => "## " + c.c + "\n\n" + c.secs.map((s) => (c.secs.length > 1 ? "### " + s.s + "\n\n" : "") + s.l.map((d) => "- " + line(d)).join("\n")).join("\n\n")).join("\n\n")}
`;

// --- structured data
const ld = (o, flat) => '<script type="application/ld+json">\n' + JSON.stringify(o, null, flat ? 0 : 1) + "\n</script>";
const place = {
  "@context": "https://schema.org", "@type": "Restaurant", "@id": SITE + "#restaurant",
  "name": "Trattoria 57", "alternateName": ["Trattoria 57 Italian Kitchen & Bar", "Trattoria 57 Barnoldswick"],
  "description": "Family-run Italian restaurant and bar in Barnoldswick, Lancashire, serving pizza, fresh pasta, risotto, steaks and seafood, with Peroni on draught, Italian wine and takeaway to collect.",
  "url": SITE, "image": SITE + "og-image.png", "logo": SITE + "icon-192.png", "telephone": "+44 1282 816554",
  "address": { "@type": "PostalAddress", "streetAddress": "55/57 Gisburn Road", "addressLocality": "Barnoldswick", "addressRegion": "Lancashire", "postalCode": "BB18 5HB", "addressCountry": "GB" },
  "areaServed": ["Barnoldswick", "Earby", "Salterforth", "Kelbrook", "Foulridge", "Colne", "Skipton"],
  "servesCuisine": ["Italian", "Pizza", "Pasta"], "priceRange": "££",
  "hasMenu": SITE + "menu.html", "acceptsReservations": SITE + "book.html",
  "potentialAction": [
    { "@type": "ReserveAction", "target": SITE + "book.html", "result": { "@type": "FoodEstablishmentReservation", "name": "Book a table" } },
    { "@type": "OrderAction", "target": SITE + "takeaway.html", "deliveryMethod": "http://purl.org/goodrelations/v1#DeliveryModePickUp" }],
  "openingHoursSpecification": hourGroups.filter((g) => g.h).map((g) => ({ "@type": "OpeningHoursSpecification", "dayOfWeek": g.d.map((i) => DAYS[i]), "opens": g.h[0], "closes": g.h[1] })),
  "sameAs": ["https://www.instagram.com/trattoria_57/", "https://www.tripadvisor.co.uk/Restaurant_Review-g668053-d2211833-Reviews-Trattoria_57-Barnoldswick_Lancashire_England.html", "https://maps.app.goo.gl/sYsLiAabsE6TCct89"],
};
if (special.length) place.specialOpeningHoursSpecification = special.map((x) => x.open
  ? { "@type": "OpeningHoursSpecification", "validFrom": x.d, "validThrough": x.d, "opens": x.from, "closes": x.to }
  : { "@type": "OpeningHoursSpecification", "validFrom": x.d, "validThrough": x.d, "opens": "00:00", "closes": "00:00" });
const menuLd = { "@context": "https://schema.org", "@type": "Menu", "@id": SITE + "menu.html#menu", "name": "Trattoria 57 menu", "url": SITE + "menu.html", "inLanguage": "en-GB",
  "hasMenuSection": food.map((c) => ({ "@type": "MenuSection", "name": c.c, "hasMenuItem": c.secs.flatMap((s) => s.l.map((d) => Object.assign(
    { "@type": "MenuItem", "name": d.n }, d.en || d.d ? { "description": [d.en, d.d].filter(Boolean).join(". ") } : {},
    d.veg ? { "suitableForDiet": "https://schema.org/VegetarianDiet" } : {},
    { "offers": { "@type": "Offer", "price": d.p.toFixed(2), "priceCurrency": "GBP" } }))) })) };
const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": FAQ.map(([q, a]) => ({ "@type": "Question", "name": q, "acceptedAnswer": { "@type": "Answer", "text": a } })) };

// --- write
const put = (file, tag, html) => { if (!existsSync(file)) return; const s = readFileSync(file, "utf8"), a = "<!-- ai:" + tag + " -->", b = "<!-- /ai:" + tag + " -->";
  const i = s.indexOf(a), j = s.indexOf(b); if (i < 0 || j < 0) { console.log("No " + tag + " markers in " + file); return; }
  const out = s.slice(0, i + a.length) + "\n" + html + "\n" + s.slice(j); if (out !== s) writeFileSync(file, out); };
const strip = (s) => s.replace(/Updated from the restaurant's till on .*\n/, "");
if (!existsSync("menu.md") || strip(readFileSync("menu.md", "utf8")) !== strip(menuMd)) writeFileSync("menu.md", menuMd);   // no daily commit just for the date
writeFileSync("llms.txt", llms);
for (const f of ["index.html", "menu.html", "book.html", "find-us.html", "about.html", "takeaway.html"]) put(f, "place", ld(place));
put("menu.html", "menu-ld", ld(menuLd, true));
put("menu.html", "menu-text", `<details class="allmenu"><summary>Whole menu on one page</summary>
${food.map((c) => `<h3>${esc(c.c)}</h3>\n<ul>\n${c.secs.flatMap((s) => s.l).map((d) => `<li><b>${esc(d.n)}</b>${d.veg ? " (V)" : ""}${d.en ? " · " + esc(d.en) : ""}${d.d ? " · " + esc(d.d) : ""} <span>${money(d.p)}</span></li>`).join("\n")}\n</ul>`).join("\n")}
</details>`);
put("about.html", "faq-ld", ld(faqLd));
put("about.html", "faq", `<section class="faq" aria-labelledby="faqT"><div class="wrap"><h2 id="faqT">Good to know</h2>
${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a).replace(/https:\/\/trattoria57\.co\.uk\/([a-z-]+\.html)/g, '<a href="$1">trattoria57.co.uk/$1</a>')}</p></details>`).join("\n")}
</div></section>`);
console.log("AI pages written: " + dishCount + " dishes, " + FAQ.length + " questions");
