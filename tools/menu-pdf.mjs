// Makes menu.pdf (the "Download this menu as a PDF" link on menu.html) from the till's live menu.
// Run by .github/workflows/menu-pdf.yml every hour: a new PDF is saved only when the menu or prices have changed.
import { jsPDF } from "jspdf";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
const API = "https://uzrkewizkqdnqpovwune.supabase.co/functions/v1/t57-takeway?a=menu";
const COURSE = {"Specials":"Specials","Starters":"Starters","Garlic Pizzas":"Pizza","Pizza":"Pizza","Pasta":"Pasta & Risotto","Risotto":"Pasta & Risotto",
  "Poultry":"Mains","Meat":"Mains","Fish":"Mains","Sides":"Sides & Sauces","Sauces & Extras":"Sides & Sauces","Children":"Children","Desserts":"Desserts"};
const ORDER = ["Specials","Starters","Pizza","Pasta & Risotto","Mains","Sides & Sauces","Children","Desserts"];
const money = (p) => (p === 0 ? "Free" : "£" + p.toFixed(2));
const m = process.env.MENU_FILE ? JSON.parse(readFileSync(process.env.MENU_FILE, "utf8")) : await (await fetch(process.env.MENU_URL || API)).json();
// The restaurant logo (the same one as the website, logo.svg), as a picture for the top of the PDF.
const LOGO = new URL("./menu-logo.png", import.meta.url);
const logo = new Uint8Array(readFileSync(LOGO));
if (!m || !m.ok || !Array.isArray(m.cats) || !m.cats.length) { console.log("No menu from the till; keeping the old PDF"); process.exit(0); }
const out = [];
m.cats.forEach(([cat, list]) => { if (!Array.isArray(list)) return;
  const l = list.filter((d) => d && d.n && +d.p > 0 && !/\(Starter\)$/i.test(d.n)).map((d) => [String(d.n), String(d.en || ""), String(d.d || ""), +d.p]);
  if (!l.length) return; const c = COURSE[cat] || cat; let x = out.find((o) => o[0] === c); if (!x) out.push((x = [c, []])); x[1].push([cat, l]); });
const rank = (c) => { const i = ORDER.indexOf(c); return i < 0 ? ORDER.length : i; }; out.sort((a, b) => rank(a[0]) - rank(b[0]));
const note = (m.web && m.web.menuNote) || "Gluten-free pizza bases are available. Prices include VAT.";
const hash = createHash("sha256").update(JSON.stringify([out, note, "logo2"])).digest("hex").slice(0, 12);
const info = existsSync("menu-pdf.json") ? JSON.parse(readFileSync("menu-pdf.json", "utf8")) : {};
if (info.hash === hash && existsSync("menu.pdf") && !process.env.FORCE) { console.log("Menu unchanged (" + hash + ")"); process.exit(0); }
function menuPdf(FOOD,NOTE){const d=new jsPDF({unit:"mm",format:"a4"}),W=210,M=18,R=W-M,BOT=280;let y=0;
    const clean=t=>String(t||"").replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"').replace(/[\u2013\u2014]/g,"-").replace(/\u00B7/g,"·").replace(/[^\x20-\x7E\u00A0-\u00FF£·]/g,"");
    const wine=[166,69,43],ink=[46,43,31],soft=[93,86,64],rule=[210,195,163];
    const today=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
    const foot=()=>{d.setFont("helvetica","normal");d.setFontSize(8);d.setTextColor(...soft);
      d.text("Trattoria 57 · 55/57 Gisburn Road, Barnoldswick BB18 5HB · 01282 816554 · trattoria57.co.uk",W/2,290,{align:"center"})};
    const page=()=>{if(y){foot();d.addPage()}y=M};
    const need=h=>{if(y+h>BOT)page()};
    page();
    const LW=62,LH=LW*758/1035;d.addImage(logo,"PNG",(W-LW)/2,y-4,LW,LH,"logo","FAST");y+=LH-4;
    d.setFont("times","italic");d.setFontSize(12);d.setTextColor(...wine);d.text("Barnoldswick",W/2,y+5,{align:"center"});
    d.setFont("helvetica","normal");d.setFontSize(9);d.setTextColor(...soft);d.text(clean("Menu and prices as of "+today+". Prices include VAT. Please tell us about any allergies."),W/2,y+11,{align:"center"});
    d.setDrawColor(...rule);d.line(M,y+15,R,y+15);y+=22;
    FOOD.forEach(([course,secs])=>{need(22);d.setFont("times","bold");d.setFontSize(18);d.setTextColor(...wine);d.text(clean(course).toUpperCase(),M,y);y+=3;d.setDrawColor(...wine);d.line(M,y,M+30,y);y+=6;
      secs.forEach(([sec,items])=>{if(secs.length>1){need(14);d.setFont("times","italic");d.setFontSize(13);d.setTextColor(...ink);d.text(clean(sec),M,y);y+=6}
        items.forEach(([it,en,ds,p])=>{const sub=[en,ds&&ds.toLowerCase()!==String(en).toLowerCase()?ds:""].filter(Boolean).map(clean).join(" - ");
          d.setFont("helvetica","normal");d.setFontSize(8.5);const lines=sub?d.splitTextToSize(sub,R-M-24):[];need(6+lines.length*3.8);
          d.setFont("times","bold");d.setFontSize(11.5);d.setTextColor(...ink);d.text(d.splitTextToSize(clean(it),R-M-24)[0],M,y);
          d.setFont("helvetica","bold");d.setFontSize(10);d.setTextColor(...wine);d.text(money(+p),R,y,{align:"right"});y+=4.2;
          if(lines.length){d.setFont("helvetica","normal");d.setFontSize(8.5);d.setTextColor(...soft);d.text(lines,M,y);y+=lines.length*3.8}y+=2.4});y+=2});y+=4});
    need(16);d.setDrawColor(...rule);d.line(M,y,R,y);y+=6;d.setFont("helvetica","normal");d.setFontSize(9);d.setTextColor(...soft);
    d.text(d.splitTextToSize(clean(NOTE)+" Any pasta can be a smaller starter. Book a table at trattoria57.co.uk or call 01282 816554.",R-M),M,y);
    foot();return d}
const d = menuPdf(out, note);
writeFileSync("menu.pdf", Buffer.from(d.output("arraybuffer")));
writeFileSync("menu-pdf.json", JSON.stringify({ hash, made: new Date().toISOString() }) + "\n");
console.log("menu.pdf made (" + hash + ")");
