// Trattoria 57 website: shared code for every page. Each part only runs on the page that has it.
const FOOD=[["Starters",[["Starters",[["Antipasto Misto","Mixed Antipasti","Mixed hors d'oeuvres, parmesan & olives",11.9],["Polpette della Casa","House Meatballs","Homemade meatballs, tomato, garlic, white sauce & mozzarella",9],["Cocktail di Gamberetti","Prawn Cocktail","Prawn cocktail",9],["Melone Fresco","Fresh Melon","Fresh melon with seasonal fruit",6.5],["Melone & Prosciutto","Melon & Parma Ham","Melon & Parma ham",9.5],["Pasticcio de Fegato","Chicken Liver Pâté","Chicken liver pâté, cranberry sauce, toast",9.5],["Brie Fritto","Deep Fried Brie","Deep fried brie, cranberry sauce",9.5],["Salmone Affumicato","Smoked Salmon","Smoked salmon with prawns in Marie Rose",10.9],["Costolette di Maiale in Salsa","BBQ Spare Ribs","Barbecue spare ribs",9.9],["Alette di Pollo in Salsa","BBQ Chicken Wings","Chicken wings in barbecue sauce",8.5],["Funghi all'Aglio","Garlic Mushrooms","Mushrooms in creamy white garlic sauce",8.5],["Funghi Andreas","Deep Fried Mushrooms","Deep fried mushrooms, garlic mayo",8.5],["Calamari Fritti","Fried Calamari","Deep fried calamari, tartar sauce",9.5],["Gamberetti alla Diavola (Hot)","Devilled Prawns (Hot)","Prawns, tomato, onion, peppers, chilli, garlic",9.9],["Gamberoni in Tempura","Tempura King Prawns","King prawns in tempura, sweet chilli",10.9],["Sardine Fritte","Fried Sardines","Deep fried sardines, tartar sauce",9.9],["Bruschetta Classica","Classic Bruschetta","Tomato, basil & mozzarella",6.5],["Bruschetta Ezios","Tomato, Garlic & Parmesan Bruschetta","Fresh tomato, olive oil, garlic, basil, parmesan",7.5],["Bruschetta Diavola","Spicy Salami Bruschetta","Tomato, basil, mozzarella & hot salami",7.5]]]]],["Pizza",[["Garlic Pizzas",[["Pizza all'Aglio","Garlic Pizza","Garlic · 12\"",7.5],["Pizza all'Aglio e Pomodoro","Garlic & Tomato Pizza","Garlic & tomato",7.9],["Pizza all'Aglio e Mozzarella","Garlic & Mozzarella Pizza","Garlic & mozzarella",8.5],["Pizza Messicana","Mexican Garlic Pizza","Garlic, tomato, onion & chilli",8.5]]],["Pizza",[["Calzone","Folded Pizza","Tomato, cheese, ham & mushrooms",13.9],["Calzone Kiev","Folded Chicken Kiev Pizza","Cheese, chicken, garlic butter, cottage cheese, mushrooms",14.9],["Pizza Funghi","Mushroom Pizza","Mozzarella, tomato & mushrooms",11.5],["Pizza Prosciutto","Ham Pizza","Mozzarella, tomato & ham",12.5],["Pizza Marinara","Seafood Pizza","Mozzarella, tomato & seafood",14.9],["Pizza Diavola","Hot Salami Pizza","Mozzarella, tomato & hot salami",12.9],["Pizza Garibaldi","Hot Salami, Onion & Pepper Pizza","Hot salami, onion & peppers",13.9],["Pizza Margherita","Margherita Pizza","Mozzarella & tomato",11.5],["Pizza Capricciosa","Ham & Mushroom Pizza","Mushrooms & ham",12.9],["Pizza Hawaiana","Hawaiian Pizza","Ham & pineapple",12.9],["Pizza House Special","House Special Pizza","Peppers, onions, ham, salami, mushrooms, seafood",15.9],["Pizza 4 Formaggi","Four Cheese Pizza","Mozzarella, parmesan, dolce latte, stilton",13.9],["Pizza Vegetariana","Vegetarian Pizza","Courgettes, onion, peppers, olives, sweetcorn, mushrooms",12.9],["Pizza Trastevere","Stilton & Parma Ham Pizza","Stilton & Parma ham",14.9],["Pizza 4 Stagioni","Four Seasons Pizza","Ham, mushrooms, olives & artichokes",14.5],["Pizza Vulcano","Volcano Pizza","Wurstel, bacon & chilli",13.9]]]]],["Pasta & Risotto",[["Pasta",[["Spaghetti Mario's","","Onions, courgettes, prawns, garlic, white wine, tomato",13.9],["Spaghetti Carbonara","Spaghetti with Bacon, Egg & Cream","Bacon, egg, cream & black pepper",12.9],["Spaghetti Bolognese","Spaghetti with Meat Sauce","Bolognese sauce",11.9],["Spaghetti Amatriciana","Spaghetti with Bacon, Onion & Tomato","Bacon, onion & tomato",12.9],["Linguine Marinara","Seafood Linguine","Seafood, white wine, tomato & garlic",14.9],["Tortellini House Special","House Special Tortellini","Ragu, salami, ham, mushrooms, chilli",13.9],["Penne Napoli","Penne Tomato & Basil","Tomato & basil",10.9],["Penne Mascarpone","Penne with Mascarpone & Parma Ham","Mascarpone, Parma ham & chilli",13.5],["Tagliatelle Stilton","Stilton Tagliatelle","Creamy stilton sauce",13.9],["Tagliatelle Mare e Monti","Prawn & Mushroom Tagliatelle","Tomato, prawns, mushrooms, cream",13.9],["Linguine al Salmone","Smoked Salmon Linguine","Smoked salmon, onion, cream",13.9],["Lasagna Vegetariana","Vegetable Lasagne","Vegetarian lasagne",12.9],["Lasagna","","",13.5],["Cannelloni","Baked Filled Pasta Tubes","",13.5],["Cannelloni Contadina","Spinach & Ricotta Cannelloni","Ricotta & spinach",13.5],["Tortellini alla Panna","Creamy Tortellini","Cream, ham & mushrooms",13.9]]],["Risotto",[["Risotto al Salmone","Salmon Risotto","Smoked salmon, prawns, courgettes, cream",14.5],["Risotto Formaggio & Prosciutto","Cheese & Parma Ham Risotto","Parmesan, stilton, crispy Parma ham",14.9],["Risotto alla Panna","Creamy Risotto","Cream, ham & mushrooms",13.9],["Risotto Marinara","Seafood Risotto","Seafood, white wine, tomato & garlic",15.9]]]]],["Mains",[["Poultry",[["Pollo alla Panna","Chicken in Cream Sauce","Onions, mushrooms, wine & cream",18.9],["Pollo alla Cacciatora","Hunter's Chicken","Mushrooms, onions, tomato, wine, herbs",18.9],["Pollo Principessa","Chicken with Asparagus Cream","White wine, cream, asparagus tips",18.9],["Pollo Diavola (Hot)","Devilled Chicken (Hot)","Tomato, onion, pepper, chilli",18.9],["Pollo al Pepe","Peppered Chicken","Black pepper, cream & brandy",18.9],["Pollo Corso","Chicken with Olives & Mushrooms","White wine, tomato, olive, mushroom",18.9],["Pollo alla Strogonoff","Chicken Stroganoff","Paprika, mushrooms, cream, brandy · rice",19.9]]],["Meat",[["Lamb Shank","","Red wine, rosemary & gravy · mash",25.9],["Filetto alla Strogonoff","Beef Fillet Stroganoff","Fillet, paprika, mushrooms, cream · rice",29.9],["Fracosta di Bue","Sirloin Steak","12oz sirloin steak",27.9],["Filetto di Bue Extra Mature","Fillet Steak","10oz fillet steak",29.9]]],["Fish",[["Scampi alla Panna","Scampi in Cream Sauce","Butter, cream, mushrooms, brandy · rice",19.9],["Scampi alla Provinciale","Scampi in Tomato & Garlic","Tomato, garlic, white wine · rice",19.9],["Scampi Pernod","","Cream, mustard & Pernod · rice",19.9],["Scampi Fritti","Breaded Scampi","Breaded scampi, tartar, fries",14.9],["Salmone Aurora","Salmon with Prawns in Pink Sauce","Salmon, prawns, cream, tomato",20.9],["Salmone Navona","Salmon in Asparagus Cream","Salmon, white wine, asparagus cream",20.9]]]]],["Sides & Sauces",[["Sides",[["Italian style courgettes","","",4.5],["2 Veg of the Day & Potatoes","","",3],["Salad","","Mixed, green or tomato",3.9],["Fries","","",3.5],["Bowl of Olives","","",4.5]]],["Sauces & Extras",[["Sauce: Pepe","Sauce: Peppercorn","",3],["Sauce: Pizzaiola","Sauce: Tomato & Oregano","",3],["Sauce: Diana","Sauce: Mushroom & Brandy Cream","",3],["Sauce: Rossini","Sauce: Pâté & Red Wine","",3],["Sauce: All'Aglio","Sauce: Garlic","",3],["Sauce: Stilton","","",3],["Sauce: Panna","Sauce: Cream","",3],["Maionese all'Aglio","Garlic Mayo","Garlic mayo dip",1.5],["Pomodoro dip","Tomato Dip","Tomato dip",1.5]]]]],["Children",[["Children",[["Kids Pizza or Pasta","","Includes ice cream",8.9],["Kids Chicken Nuggets & Fries","","Includes ice cream",8.9],["Kids Fish Fingers & Fries","","Includes ice cream",8.9],["Kids Mozzarella Sticks & Fries","","Includes ice cream",8.9],["Kids Chicken Strips & Fries","","Includes ice cream",8.9]]]]],["Desserts",[["Desserts",[["Tiramisù","Coffee & Mascarpone Dessert","",7.5],["Sticky Toffee Pudding","","",7.5],["Lemon Sorbet","","",6.9],["Coppa","Ice Cream Sundae","",6.9],["Chocolate Cake","","",6.9],["Cheesecake","","",6.9],["Profiteroles","","",6.9],["Ice Cream · 2 scoops","","Add the flavours in a note",3],["Ice Cream · 3 scoops","","Add the flavours in a note",4.5],["Sorbet · 3 scoops","","",5.5],["Affogato","Ice Cream with Espresso","Vanilla ice cream served with a shot of espresso",4.5],["Affogato with a spirit","Ice Cream with Espresso & a Spirit","Add the spirit in a note",6.9]]]]]];
// Opening hours: [day, open, close] in 24h, or null when closed. Booking slots are every 30 min from open until LAST_BOOK minutes before close.
const HOURS=[["16:00", "21:30"], ["16:30", "21:00"], null, null, ["16:30", "21:00"], ["16:00", "21:30"], ["16:00", "21:30"]];
// 📅 Special open & closed days, set on the till (⭐ Manager → Website manager): [{d:"2026-12-24",open:true,from:"12:00",to:"20:00",why:"Christmas Eve"}].
// They arrive with the menu and win over HOURS for their date (hours table, "Open today", booking times).
// Festive days, used unless the till has its own entry for that date. late:true shows "till late"; last = the last online booking time that day (else LAST_BOOK minutes before "to").
const FEST=[{d:"2026-12-26",open:false,why:"Boxing Day"},{d:"2026-12-31",open:true,from:"16:30",to:"21:00",late:true,last:"21:00",why:"New Year's Eve"},
  // closed 1 to 7 January 2027 (the New Year poster), open again Friday 8th. takeaway.html has the same dates.
  ...["01","02","03","04","05","06","07"].map(d=>({d:"2027-01-"+d,open:false,why:"New Year break"}))];
const withFest=a=>a.concat(FEST.filter(f=>!a.some(x=>x.d===f.d))).sort((x,y)=>x.d<y.d?-1:1);
let SP=withFest([]),onSpDays=()=>{};
const hoursOn=k=>{const x=SP.find(y=>y.d===k);return x?(x.open?[x.from,x.to]:null):HOURS[new Date(k+"T12:00:00").getDay()]};
const LAST_BOOK=30, MAX_PARTY=6, BOOK_DAYS_AHEAD=90, MAX_ENQUIRY=20;
// Large parties (Dec 2026): a deposit a head for parties of DEPOSIT_FROM or more (none for smaller), paid by card from the
// link in the "Your table is confirmed" email. Keep the same as the till's ⭐ Manager → Settings "Online deposit". 0 = no deposit.
const DEPOSIT_PP=10, DEPOSIT_FROM=11;   // groups this big also pre-order their food
const depFor=n=>n>=DEPOSIT_FROM?DEPOSIT_PP:0;
const BOOKING={"url": "https://uzrkewizkqdnqpovwune.supabase.co", "key": "sb_publishable_Hix2EgA_xpjxMYFvmarVIQ_Hj0qx3YM"};   // null in the preview
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const money=p=>p===0?"Free":"£"+p.toFixed(2);
$("yr").textContent=new Date().getFullYear();if($("maxTxt"))$("maxTxt").textContent=MAX_PARTY+1;
// links into the old one-page site (trattoria57.co.uk/#book) go to the new pages
{const P={"#menu":"menu.html","#book":"book.html","#find":"find-us.html","#about":"about.html"}[location.hash];if(P&&!$(location.hash.slice(1)))location.replace(P)}

// menu (the copy below is shown first; the live menu from the till replaces it as soon as it arrives)
const dishLines=(en,d)=>{en=String(en||"");d=String(d||"");const w=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/&/g," and ").replace(/[^a-z0-9]+/g," ").trim(),a=w(en),b=w(d);if(!a||!b)return[en,d];const A=new Set(a.split(" ").concat(["and","with","in","a","the"]));if(b.split(" ").every(x=>A.has(x)))return[en,""];if(b.startsWith(a+" "))return["",d];return[en,d]};   // no line that only repeats the English name: drop the description when it adds nothing, or the English line when the description starts with it
let FOOD_NOW=0,FOOD_PICKED=false;
function showCourse(i){FOOD_NOW=i;
  [...$("tabs").children].forEach((b,k)=>b.setAttribute("aria-selected",k===i));
  $("course").innerHTML=FOOD[i][1].map(([sec,items])=>(FOOD[i][1].length>1?`<h3>${esc(sec)}</h3>`:"")+
    items.map(([it,en,d,p])=>{const v=/\(v\)/i.test(it+" "+d);it=it.replace(/\s*\(v\)/ig,"");d=d.replace(/\s*\(v\)/ig,"");[en,d]=dishLines(en,d);return `<div class="dish"><div class="top"><span class="it">${esc(it)}${v?'<span class="veg" title="Vegetarian" aria-label="vegetarian">V</span>':""}</span><span class="p">${money(p)}</span></div>${en?`<div class="en">${esc(en)}</div>`:""}${d?`<div class="d">${esc(d)}</div>`:""}</div>`}).join("")).join("");
}
if($("tabs")){$("tabs").innerHTML=FOOD.map((c,i)=>`<button role="tab" type="button" data-i="${i}">${esc(c[0])}</button>`).join("");
$("tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b){FOOD_PICKED=true;showCourse(+b.dataset.i)}});
showCourse(0)}

// seasonal look: Valentine's (falling hearts) 7 to 14 Feb, by the UK date. Christmas (Buon Natale, Santa on the offer) shows only when it's picked on the till.
// The till's App manager can pick another: its choice (app.theme) arrives with the menu and replaces this.
function setTheme(t){const r=document.documentElement;r.classList.toggle("xmas",t==="christmas");r.classList.toggle("vday",t==="valentine");if(!$("snow"))return;
  $("snow").innerHTML=t==="christmas"?Array.from({length:18},(_,i)=>{const z=2+(i*7)%3;return `<i style="left:${(i*37+11)%96+2}%;top:${(i*53+7)%88+4}%;width:${z}px;height:${z}px;animation-duration:${5+(i*911)%5}s;animation-delay:-${(i*530)%7}s"></i>`}).join("")
    :t==="valentine"?Array.from({length:22},(_,i)=>`<i style="left:${(i*37)%100}%;font-size:${11+(i*7)%9}px;animation-duration:${9+(i*911)%7}s;animation-delay:-${(i*530)%9}s">❤</i>`).join(""):""}
{const md=new Date().toLocaleDateString("en-CA",{timeZone:"Europe/London"}).slice(5);
 setTheme(md>="02-07"&&md<="02-14"?"valentine":"")}

// The till is the hub: dishes, prices, specials, the takeaway discount and Deals & offers all come live from it.
// A dish or price changed on the till shows here on the next page load. If the till can't be reached, the copy above stays.
const COURSE={"Specials":"Specials","Starters":"Starters","Garlic Pizzas":"Pizza","Pizza":"Pizza","Pasta":"Pasta & Risotto","Risotto":"Pasta & Risotto",
  "Poultry":"Mains","Meat":"Mains","Fish":"Mains","Sides":"Sides & Sauces","Sauces & Extras":"Sides & Sauces","Children":"Children","Desserts":"Desserts"};
// home page: the few dishes shown there follow the till's names, prices and descriptions; one that's off the menu is hidden
function homeMenu(){const all=FOOD.flatMap(c=>c[1].flatMap(s=>s[1]));
  document.querySelectorAll("#homeMenu .dish").forEach(el=>{const x=all.find(d=>d[0].toLowerCase()===el.dataset.n.toLowerCase());el.hidden=!x;if(!x)return;
    el.querySelector(".p").textContent=money(x[3]);const t=x[2]||x[1];if(t)el.querySelector(".en").textContent=t});
  document.querySelectorAll("#homeMenu .col").forEach(c=>c.hidden=!c.querySelector(".dish:not([hidden])"))}
let LIVE_KEY="";
function liveMenu(m){if(!$("tabs")&&!$("homeMenu"))return;
  if(!Array.isArray(m.cats)||!m.cats.length)return;
  const out=[],order=["Specials",...FOOD.map(c=>c[0])],starter=[];
  m.cats.forEach(([cat,list])=>{if(!Array.isArray(list))return;
    const l=list.filter(d=>d&&d.n&&+d.p>0&&!(/\(Starter\)$/i.test(d.n)&&starter.push(+d.p))).map(d=>[String(d.n),String(d.en||""),String(d.d||""),+d.p]);   // starter-size pastas: one line in the intro
    if(!l.length)return;const c=COURSE[cat]||cat;let x=out.find(o=>o[0]===c);if(!x)out.push(x=[c,[]]);x[1].push([cat,l])});
  if(!out.length)return;
  const was0=JSON.stringify([out,starter,m.lim]);if(was0===LIVE_KEY)return;LIVE_KEY=was0;   // the same menu as the saved copy: nothing to redraw
  const rank=c=>{const i=order.indexOf(c);return i<0?order.length:i};out.sort((a,b)=>rank(a[0])-rank(b[0]));
  // the limited menu (8 to 11 January 2027; the service sends its dates and dishes): its own tab, next to Specials, first on those days, gone afterwards
  const L=m.lim,ukD=new Date().toLocaleDateString("en-CA",{timeZone:"Europe/London"});if($("limNote"))$("limNote").hidden=true;
  if($("tabs")&&L&&Array.isArray(L.names)&&ukD<=L.to){
    const x=["8–11 Jan menu",m.cats.map(([cat,list])=>[cat,list.filter(d=>L.names.includes(d.n)&&+d.p>0&&!/\(Starter\)$/i.test(d.n)).map(d=>[String(d.n),String(d.en||""),String(d.d||""),+d.p])]).filter(s=>s[1].length)],on=ukD>=L.from;
    if(x[1].length){out.splice(on?0:out.findIndex(c=>c[0]==="Specials")+1,0,x);$("limNote").hidden=false;
      $("limNote").textContent=(on?"Until Monday 11 January":"From Friday 8 to Monday 11 January")+" we're serving a reduced menu: all our starters, pizzas, sides and children's meals, and a selection of pasta. It's under “8–11 Jan menu” below. The full menu is back on Thursday 14 January."}}
  const was=FOOD[FOOD_NOW]&&FOOD[FOOD_NOW][0];FOOD.length=0;out.forEach(c=>FOOD.push(c));
  if($("homeMenu"))return homeMenu();
  $("tabs").innerHTML=FOOD.map((c,i)=>`<button role="tab" type="button" data-i="${i}">${esc(c[0])}</button>`).join("");
  const jan=()=>{const i=FOOD.findIndex(c=>/^8–11 Jan/.test(c[0]));if(location.hash!=="#january"||i<0)return false;FOOD_PICKED=true;showCourse(i);$("tabs").scrollIntoView({block:"center"});return true};   // the pop-up's button
  addEventListener("hashchange",jan);
  if(!jan())showCourse(FOOD_PICKED?Math.max(0,FOOD.findIndex(c=>c[0]===was)):0);   // today's specials first, unless a tab was already picked
  if(starter.length)$("pastaStarter").textContent=money(Math.min(...starter));
}
function liveOffers(m){
  // a New Year deal only goes on the bill on 31 December (the till does that by its name), so say so, and stop showing it afterwards
  const md=new Date().toLocaleDateString("en-CA",{timeZone:"Europe/London"}).slice(5),ny=o=>/new\s*year/i.test(o.n);
  const L=Array.isArray(m.offers)?m.offers.filter(o=>o&&o.n&&!(ny(o)&&md<"12-01")).map(o=>ny(o)?{...o,when:"31 December"}:o):[],el=$("offers");if(!el)return;
  const B=m.app&&m.app.banner&&m.app.banner.on?m.app.banner:null;   // the App manager's banner (news, events, an offer)
  const until=d=>new Date(d+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"});
  el.innerHTML=(B?`<div class="ofr"><div class="top"><b>${esc(B.title||"")}</b></div>${B.text?`<div class="d">${esc(B.text)}</div>`:""}${B.until?`<div class="w">Until ${esc(until(B.until))}</div>`:""}</div>`:"")+L.map(o=>`<div class="ofr"><div class="top"><b>${esc(o.n)}</b>${+o.p>0?`<span class="p">${money(+o.p)}</span>`:""}</div>${o.d?`<div class="d">${esc(o.d)}</div>`:""}<div class="w">${esc(o.when||"Every day")} · Dine in</div></div>`).join("");
  el.hidden=!L.length&&!B;
}
// The till's Website manager (⭐ Manager → Website manager): the notice bar and the words on this page.
// A blank box keeps the wording written above; text only (never HTML), so nothing typed on the till can break the page.
function liveWeb(w){if(!w||typeof w!=="object")return;const txt=(id,v)=>{if(typeof v==="string"&&v.trim()&&$(id))$(id).textContent=v.trim()};
  const note=(id,v)=>{const el=$(id),t=typeof v==="string"?v.trim():"";if(!el)return;el.textContent=t;el.hidden=!t};
  txt("wTag",w.tagline);txt("wIntro",w.intro);txt("wOffLine",w.offerLine);txt("wOffFine",w.offerFine);txt("wMenuNote",w.menuNote);
  txt("wAboutT",w.aboutTitle);
  if(typeof w.about==="string"&&w.about.trim()&&$("wAbout")){const el=$("wAbout");el.textContent="";w.about.trim().split(/\n\s*\n|\n/).forEach(t=>{if(!t.trim())return;const p=document.createElement("p");p.textContent=t.trim();el.append(p)})}note("wHoursNote",w.hoursNote);
  if(Array.isArray(w.days)){SP=withFest(w.days.filter(x=>x&&typeof x.d==="string"&&/^\d{4}-\d\d-\d\d$/.test(x.d)&&(!x.open||/^\d\d:\d\d$/.test(x.from)&&/^\d\d:\d\d$/.test(x.to))));try{drawHours()}catch(e){}try{onSpDays()}catch(e){}}note("wBookNote",w.bookNote);
  if(Array.isArray(w.tiles)&&$("wTiles"))[...$("wTiles").children].forEach((li,i)=>{const t=w.tiles[i]||{};
    if(typeof t.t==="string"&&t.t.trim())li.querySelector("h3").textContent=t.t.trim();if(typeof t.p==="string"&&t.p.trim())li.querySelector("p").textContent=t.p.trim()});
  const L=w.links||{},ok=u=>typeof u==="string"&&/^https:\/\//i.test(u);
  [["maps","lkMaps"],["ig","lkIg"],["ta","lkTa"],["fb","lkFb"]].forEach(([k,c])=>{if(ok(L[k]))document.querySelectorAll("."+c).forEach(a=>{a.href=L[k];a.hidden=false})})
  try{showPop(w.pop)}catch(e){}
  const N=w.notice;if(N&&N.on&&N.text){const go={book:["book.html","Book a table"],menu:["menu.html","See the à la carte menu"],find:["find-us.html","Find us"],about:["about.html","About us"],tel:["tel:+441282816554","Call 01282 816554"]}[N.link];
    const el=document.createElement(go?"a":"div");el.className="notice";el.id="notice";el.setAttribute("role","status");el.textContent=N.text;
    if(go){el.href=go[0];const s=document.createElement("span");s.className="go";s.textContent=go[1]+" ›";el.append(" ",s)}
    $("notice").replaceWith(el)}
  else if($("notice"))$("notice").hidden=true}
// the reduced menu (8 to 11 January 2027) in a pop-up, once per visit until it ends. A pop-up switched on at the till shows instead.
function limPop(m){const L=m.lim,t=new Date().toLocaleDateString("en-CA",{timeZone:"Europe/London"}),P=(m.web||{}).pop;if(!L||!Array.isArray(L.names)||t>L.to||P&&P.on&&P.title)return;
  const pasta=(m.cats.find(c=>c[0]==="Pasta")||[0,[]])[1].filter(d=>L.names.includes(d.n));
  showPop({on:true,v:0,freq:"visit",tag:"8 to 11 January",title:"Our reduced menu",link:"jan",
    text:`${t<L.from?"From 8 to 11 January":"Until Monday 11 January"} we're serving all our starters, pizzas, sides and children's meals${pasta.length?", plus these pastas:\n\n"+pasta.map(d=>d.n).join(", "):""}.\n\n${t<L.from?"We're closed from 1 to 7 January. ":""}The full menu is back on Thursday 14 January.`})}
// 🎁 the till's pop-up offer: shown when the page opens (once per visit, once a day or every time, as set on the till)
function showPop(P){if(!P||!P.on||!P.title)return;const key="t57pop:"+P.v+":"+P.title,day=new Date().toLocaleDateString("en-CA");
  try{if(P.freq==="visit"&&sessionStorage.getItem(key))return;if(P.freq==="day"&&localStorage.getItem(key)===day)return}catch(e){}
  if(P.tag)document.querySelector("#pop .caps").textContent=P.tag;
  $("popT").textContent=P.title;$("popP").textContent=P.price||"";$("popP").hidden=!P.price;$("popD").textContent=P.text||"";$("popD").hidden=!P.text;
  $("popImg").style.display=P.v>0?"":"none";   // no picture: no empty box (the stylesheet shows it even when hidden)
  if(P.v>0){$("popImg").src="https://uzrkewizkqdnqpovwune.supabase.co/functions/v1/t57-takeway?a=pic&v="+encodeURIComponent(P.v);$("popImg").alt=P.title;$("popImg").hidden=false;$("popImg").onerror=()=>{$("popImg").style.display="none"}}
  const go={book:["book.html","Book a table"],menu:["menu.html","See the à la carte menu"],find:["find-us.html","Find us"],about:["about.html","About us"],tel:["tel:+441282816554","Call 01282 816554"],jan:["menu.html#january","See the reduced menu"]}[P.link];
  if(go){$("popGo").href=go[0];$("popGo").textContent=P.btn||go[1];$("popGo").hidden=false}
  const last=document.activeElement,close=()=>{$("pop").hidden=true;document.removeEventListener("keydown",esc_);try{last&&last.focus&&last.focus()}catch(e){}};
  const esc_=e=>{if(e.key==="Escape")close()};
  $("popX").onclick=close;$("pop").onclick=e=>{if(e.target.id==="pop")close()};$("popGo").onclick=close;document.addEventListener("keydown",esc_);
  setTimeout(()=>{$("pop").hidden=false;$("popX").focus();try{if(P.freq==="visit")sessionStorage.setItem(key,"1");if(P.freq==="day")localStorage.setItem(key,day)}catch(e){}},700)}
function fromTill(m){
  if(m.tko>0&&$("tkoPct"))$("tkoPct").textContent=m.tko;   // the offer card says 15% until this answers
  // loyalty card page (card.html): linked only once the card can go in Apple Wallet
  if(m.wal){if($("homeCard"))$("homeCard").hidden=false;const n=document.querySelector(".fnav");if(n&&!n.querySelector('[href="card.html"]'))n.querySelector('[href="find-us.html"]').insertAdjacentHTML("beforebegin",'<a href="card.html">Loyalty card</a>')}
  try{liveMenu(m)}catch(e){}try{liveOffers(m)}catch(e){}try{liveWeb(m.web)}catch(e){}if(!m.snap)try{limPop(m)}catch(e){}if(m.app&&typeof m.app.theme==="string")try{setTheme(m.app.theme)}catch(e){}}
// till.js is the till's menu, offers and notice from the last hour (tools/ai-pages.mjs). They go in first, so the page doesn't jump when the live copy lands.
if(window.T57_TILL)fromTill(window.T57_TILL);
fetch("https://uzrkewizkqdnqpovwune.supabase.co/functions/v1/t57-takeway?a=menu").then(r=>r.json()).then(m=>{if(m&&m.ok)fromTill(m)}).catch(()=>{});

// hours
const DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const t12=t=>{let[h,m]=t.split(":").map(Number);const ap=h>=12?"pm":"am";h=h%12||12;return h+(m?":"+String(m).padStart(2,"0"):"")+ap};
const today=new Date().getDay();
// the normal week, then any special days in the next 8 weeks (closed on a normally open day, or open on a closed one)
function drawHours(){const ukT=new Date().toLocaleDateString("en-CA",{timeZone:"Europe/London"}),soon=new Date(ukT+"T12:00:00");soon.setDate(soon.getDate()+56);
  const end=soon.toLocaleDateString("en-CA"),sp=[];
  // closed days in a row for the same reason are one line: "Fri 1 Jan – Thu 7 Jan"
  SP.filter(x=>x.d>=ukT&&x.d<=end).forEach(x=>{const l=sp[sp.length-1],n=new Date((l?l.to2||l.d:x.d)+"T12:00:00");n.setDate(n.getDate()+1);
    if(l&&!l.open&&!x.open&&l.why&&l.why===x.why&&n.toLocaleDateString("en-CA")===x.d)l.to2=x.d;else sp.push({...x})});sp.splice(8);
  const dShort=d=>new Date(d+"T12:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});
  if($("hrs"))$("hrs").innerHTML=[1,2,3,4,5,6,0].map(d=>{const h=HOURS[d];return `<tr class="${d===today&&!sp.some(x=>x.d<=ukT&&(x.to2||x.d)>=ukT)?"today":""}"><td>${DAYS[d]}</td><td>${h?t12(h[0])+" – "+t12(h[1]):"Closed"}</td></tr>`}).join("")+
    (sp.length?`<tr><td colspan="2" style="padding-top:12px;text-align:left"><b>Special days</b></td></tr>`+sp.map(x=>`<tr class="${x.d<=ukT&&(x.to2||x.d)>=ukT?"today":""}"><td>${esc(dShort(x.d)+(x.to2?" – "+dShort(x.to2):""))}${x.why?`<br><small>${esc(x.why)}</small>`:""}</td><td>${x.open?t12(x.from)+(x.late?" till late":" – "+t12(x.to)):"Closed"}</td></tr>`).join(""):"");
  // the same words as the app: "Open now until 9pm", "Open today from 4:30pm", "Closed today · open Thursday from 4:30pm"
  const uk=new Date(new Date().toLocaleString("en-US",{timeZone:"Europe/London"})),mins=uk.getHours()*60+uk.getMinutes();
  const toMin=t=>{const[a,b]=t.split(":").map(Number);return a*60+b},h=hoursOn(ukT),late=!!(SP.find(x=>x.d===ukT)||{}).late;let line="";
  if(h&&(late||mins<toMin(h[1])))line=mins>=toMin(h[0])?(late?"Open now till late":`Open now until ${t12(h[1])}`):`Open today from ${t12(h[0])}${late?" till late":""}`;
  else for(let i=1;i<=14;i++){const n=new Date(ukT+"T12:00:00");n.setDate(n.getDate()+i);const k=n.toLocaleDateString("en-CA"),o=hoursOn(k);
    if(o){line=`${h?"Closed now":"Closed today"} · open ${i===1?"tomorrow":i<7?DAYS[n.getDay()]:n.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"short"})} from ${t12(o[0])}`;break}}
  document.querySelectorAll(".qOpen").forEach(el=>el.textContent=line)}
drawHours();

// booking form
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
// A phone can hand back a saved older copy of a page (GitHub lets browsers keep one for 10 minutes, and a tab left open keeps
// it for longer). When the page opens, or is come back to, ask for the real one; if its site.js is newer, open that instead.
// Never while someone has started typing, and only once per version, so it can't go round in circles.
if(/^https?:$/.test(location.protocol)){
  const form=!!$("bk");
  const ver=t=>+((/site\.js\?v=(\d+)/.exec(t)||[])[1]||0),tag=document.querySelector('script[src*="site.js"]'),mineV=tag?ver(tag.getAttribute("src")):0;let last=0;
  const typed=()=>form&&(["bName","bPhone","bEmail","bNotes"].some(i=>$(i)&&$(i).value)||!$("bk"));
  const check=async()=>{if(!mineV||Date.now()-last<60000||typed())return;last=Date.now();
    try{const r=await fetch(location.pathname,{cache:"no-store"});if(!r.ok)return;const n=ver(await r.text()),u=new URL(location.href);
      if(n>mineV&&u.searchParams.get("v")!==String(n)&&!typed()){u.searchParams.set("v",n);location.replace(u)}}catch(e){}};
  check();addEventListener("pageshow",e=>{if(e.persisted)check()});document.addEventListener("visibilitychange",()=>{if(!document.hidden)check()});
}
if($("bk")){
let size=2;
$("bSize").innerHTML=Array.from({length:MAX_PARTY},(_,i)=>`<button type="button" data-n="${i+1}" aria-pressed="${i+1===size}">${i+1}</button>`).join("")
  +`<button type="button" data-n="big" aria-pressed="false" style="width:auto;padding:0 12px">${MAX_PARTY+1}+</button>`;
$("bBig").innerHTML=Array.from({length:MAX_ENQUIRY-MAX_PARTY},(_,i)=>`<option>${i+MAX_PARTY+1}</option>`).join("");
const bigNote=()=>{const n=+$("bBig").value||MAX_PARTY+1;$("bigNote").innerHTML="For "+(MAX_PARTY+1)+" or more this is an enquiry, not a booking yet."
  +(depFor(n)?` <b>A deposit of £${DEPOSIT_PP} per person is required for ${DEPOSIT_FROM} or more</b> (£${DEPOSIT_PP*n} for ${n} guests). It's taken off your bill at the end of your meal, and refundable if you cancel at least 48 hours before. <b>A pre-order of your food is also required.</b>`:"")+" We'll get in contact with you."};
bigNote();
const big=()=>size>MAX_PARTY;
const setGo=()=>{$("bGo").textContent=big()?"Send enquiry":"Send booking"};
$("bSize").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  size=b.dataset.n==="big"?+$("bBig").value:+b.dataset.n;$("bigBox").hidden=b.dataset.n!=="big";
  [...$("bSize").children].forEach(x=>x.setAttribute("aria-pressed",x===b));setGo();slots()});
$("bBig").addEventListener("change",()=>{size=+$("bBig").value;bigNote();setGo();slots()});
// 📅 days the till has switched online booking off for, or whose online bookings are used up (⭐ Manager → Website manager):
// [{d:"2026-12-24",full:true}] (every party size) or [{d:"2026-12-24",sizes:[1,2,3,4]}] (only those sizes, e.g. the 2- and
// 4-seaters are gone but 6-seaters are left). They show as "please call us". The booking itself is checked again when it's sent.
let BKD=[];
const bkFull=(v,n)=>{const x=BKD.find(y=>y.d===v);return !!x&&(x.full!==false&&!Array.isArray(x.sizes)||Array.isArray(x.sizes)&&x.sizes.includes(n))};
// ⏱ only the times that still have a table for this date and party size (the database's t57_free_times, the same rules as the
// booking itself). While it's asking, the times say "Checking…"; no answer in 5 seconds (or an error) = every time shows, as
// before, and the booking is still checked when it's sent.
let FREE={},freeAt=0;const fKey=(v,n)=>v+"|"+n;
async function askFree(v,n,ts){
  const k=fKey(v,n),mine=++freeAt,stop=new AbortController(),tm=setTimeout(()=>stop.abort(),5000);let a=null;
  try{const x=await fetch(BOOKING.url+"/rest/v1/rpc/t57_free_times",{method:"POST",signal:stop.signal,headers:{"Content-Type":"application/json",apikey:BOOKING.key,Authorization:"Bearer "+BOOKING.key},body:JSON.stringify({d:v,n,ts})});
    if(x.ok)a=await x.json()}catch(e){}
  clearTimeout(tm);FREE[k]={at:Date.now(),free:Array.isArray(a)?a:null};
  if(mine===freeAt&&$("bDate")&&$("bDate").value===v&&size===n)slots();
}
const mins=t=>{const[a,b]=t.split(":").map(Number);return a*60+b};
const near=(list,t,k)=>list.slice().sort((a,b)=>Math.abs(mins(a)-mins(t))-Math.abs(mins(b)-mins(t))||mins(a)-mins(b)).slice(0,k).sort();
// the nearest free time before and the nearest after (just one when only one side has any)
const sides=(list,t)=>[list.filter(x=>x<t).sort().pop(),list.filter(x=>x>t).sort()[0]].filter(Boolean);
const orList=a=>a.map(t12).join(" or ");
// today switched off or full: say so while the form is showing the next day instead, so nobody books the wrong day by mistake
const tNote=m=>{if(!m&&!datePicked&&$("bDate").value>ymd(new Date())&&bkFull(ymd(new Date()),size))m="Sorry, we're fully booked today. The next day you can book is shown.";
  $("bTimeNote").textContent=m||"";$("bTimeNote").hidden=!m};
let wanted="";   // the time they picked (or the usual 7pm), kept while the list is checked again
function slots(){
  tNote("");
  const v=$("bDate").value;if(!v){$("bTime").innerHTML="";return}
  if(bkFull(v,size)){const x=BKD.find(y=>y.d===v),part=Array.isArray(x.sizes)&&!x.full;
    $("bTime").innerHTML=`<option value="">${part?"Full for "+size+" that day online: please call us":"Fully booked"}</option>`;return}
  const h=hoursOn(v);
  if(!h){const x=SP.find(y=>y.d===v);$("bTime").innerHTML=`<option value="">Closed that day${x&&x.why?" ("+esc(x.why)+")":""}</option>`;return}
  const toM=t=>{const[a,b]=t.split(":").map(Number);return a*60+b};let s=toM(h[0]),last=(SP.find(y=>y.d===v)||{}).last,e=last?toM(last):toM(h[1])-LAST_BOOK;if(e<s)e=s;
  const now=new Date(),isToday=v===ymd(now),nowM=now.getHours()*60+now.getMinutes()+60;
  const shut=(BKD.find(y=>y.d===v)||{}).times,no=Array.isArray(shut)?shut:[];   // times the till closed online that day
  const out=[];for(let m=s;m<=e;m+=30){if(isToday&&m<nowM)continue;const t=pad(Math.floor(m/60))+":"+pad(m%60);if(!no.includes(t))out.push(t)}
  if(!out.length){$("bTime").innerHTML=`<option value="">${no.length?"No online times left that day: please call us":"No times left today"}</option>`;return}
  let list=out;
  if(BOOKING&&!big()){const F=FREE[fKey(v,size)];
    if(!F||Date.now()-F.at>60000){$("bTime").innerHTML=`<option value="">Checking which times are free…</option>`;askFree(v,size,out);return}
    if(F.free)list=out.filter(t=>F.free.includes(t));
    if(!list.length){$("bTime").innerHTML=`<option value="">Fully booked online for ${size} that day</option>`;tNote(`Sorry, we're fully booked online for ${size} that day. Please pick another day, or call us on 01282 816554.`);return}}
  $("bTime").innerHTML=list.map(t=>`<option value="${t}">${t12(t)}</option>`).join("");
  const w=out.includes(wanted)?wanted:out.includes("19:00")?"19:00":out[0];
  if(list.includes(w))$("bTime").value=w;
  else{const n2=sides(list,w);$("bTime").value=near(list,w,1)[0];
    tNote(`${t12(w)} is full for ${size} that day. The nearest free ${n2.length>1?"times are":"time is"} ${n2.map(t12).join(" and ")}.`)}
  if(list.length<out.length&&$("bTimeNote").hidden)tNote(`Only times with a free table for ${size} are shown.`);
}
$("bTime").addEventListener("change",()=>{wanted=$("bTime").value;tNote("")});
let datePicked=false;
const firstOpen=()=>{let d=new Date();for(let i=0;i<21&&(!hoursOn(ymd(d))||bkFull(ymd(d),size));i++)d.setDate(d.getDate()+1);$("bDate").value=ymd(d);slots()};
{const t=new Date(),mx=new Date();mx.setDate(mx.getDate()+BOOK_DAYS_AHEAD);$("bDate").min=ymd(t);$("bDate").max=ymd(mx);firstOpen()}
// special days arrived: move the suggested day if nobody has picked one yet, and redo the times
onSpDays=()=>{if(!datePicked)firstOpen();else slots()};
$("bDate").addEventListener("change",()=>{datePicked=true;slots()});
if(BOOKING)fetch(BOOKING.url+"/rest/v1/rpc/t57_book_days",{method:"POST",headers:{"Content-Type":"application/json",apikey:BOOKING.key,Authorization:"Bearer "+BOOKING.key},body:"{}"})
  .then(r=>r.ok?r.json():[]).then(a=>{if(!Array.isArray(a))return;BKD=a.filter(x=>x&&typeof x.d==="string"&&/^\d{4}-\d\d-\d\d$/.test(x.d));if(BKD.length)onSpDays()}).catch(()=>{});
const longDate=v=>new Date(v+"T12:00").toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
$("bk").addEventListener("submit",async e=>{
  e.preventDefault();const err=m=>{$("bErr").textContent=m};err("");
  const r={date:$("bDate").value,time:$("bTime").value,size,name:$("bName").value.trim(),phone:$("bPhone").value.trim(),email:$("bEmail").value.trim(),notes:$("bNotes").value.trim()};
  if(!r.date||r.date<$("bDate").min)return err("Please pick a date from today onwards.");
  if(bkFull(r.date,r.size))return err((BKD.find(y=>y.d===r.date)||{}).full?"Sorry, we're fully booked that day. Please pick another day.":`Sorry, online booking is full for ${r.size} that day. Please call us on 01282 816554, or pick another day.`);
  if(!r.time)return err(/Checking/.test($("bTime").textContent)?"One moment, we're checking which times are free.":/booked|call us|full/i.test($("bTime").textContent)?`Sorry, there are no online times left for ${r.size} that day. Please pick another day, or call us on 01282 816554.`:"We're closed then. Please pick another day.");
  if(!r.name)return err("Please add your name."),$("bName").focus();
  if(r.phone.replace(/\D/g,"").length<10)return err("Please add a phone number we can reach you on."),$("bPhone").focus();
  if(r.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email))return err("That email doesn't look right."),$("bEmail").focus();
  const offers=$("bOffers").checked;   // optional, never ticked for them
  if(offers&&!r.email)return err("Please add your email so we can send you offers, or untick the offers box."),$("bEmail").focus();
  if($("bHp").value)return;
  $("bGo").disabled=true;$("bGo").textContent="Sending…";
  let ref="";
  try{
    if(BOOKING){
      // bookings answer {r:"ok",ref:"KX4P"} (on a table; ref = the booking reference), {r:"full"} or {r:"no"};
      // enquiries (and the database before booking references) answer true / null / false
      const call=fn=>fetch(BOOKING.url+"/rest/v1/rpc/"+fn,{method:"POST",headers:{"Content-Type":"application/json",apikey:BOOKING.key,Authorization:"Bearer "+BOOKING.key},body:JSON.stringify({r})});
      let res=await call(big()?"t57_web_enquiry":"t57_web_book2");
      if(!big()&&res.status===404)res=await call("t57_web_book");
      let ans=res.ok?await res.json():false;
      if(ans&&typeof ans==="object"){if(ans.r==="full"&&ans.time&&!ans.day){const x=BKD.find(y=>y.d===r.date);if(x){x.times=(x.times||[]).concat(ans.time)}else BKD.push({d:r.date,sizes:[],times:[ans.time]});
          slots();$("bGo").disabled=false;setGo();
          return err(`Sorry, ${t12(r.time)} is full online that day. Please pick another time, or call us on 01282 816554.`)}
        if(ans.r==="full"&&ans.day){const x=BKD.find(y=>y.d===r.date);const g=r.size<=6?[r.size-(r.size+1)%2,r.size+r.size%2]:[r.size];   // that table size: 1-2, 3-4 or 5-6
          if(ans.day==="off"||!x)BKD.push({d:r.date,full:ans.day==="off",sizes:ans.day==="off"?undefined:g});else if(Array.isArray(x.sizes))x.sizes.push(...g);
          slots();$("bGo").disabled=false;setGo();
          return err(`Sorry, online booking is now full for ${r.size} that day. Please call us on 01282 816554, or pick another day.`)}
        ref=ans.r==="ok"?String(ans.ref||""):"";ans=ans.r==="ok"?true:ans.r==="full"?null:false}
      if(ans===null){   // someone took the last table while they were typing: check the times again and suggest the nearest
        wanted=r.time;delete FREE[fKey(r.date,r.size)];slots();for(let i=0;i<55&&!FREE[fKey(r.date,r.size)];i++)await new Promise(z=>setTimeout(z,100));
        $("bGo").disabled=false;setGo();tNote("");
        const F=FREE[fKey(r.date,r.size)],left=F&&F.free?sides(F.free,r.time):[];
        return err(left.length?`Sorry, ${t12(r.time)} has just been taken for ${r.size}. We still have ${orList(left)} that day. We've changed the time to ${t12($("bTime").value)}: press Send booking again, or pick another.`
          :`Sorry, we're fully booked for ${r.size} at ${t12(r.time)} that day. Please try another ${F&&F.free?"day":"time"}, or call us on 01282 816554.`)}
      if(ans!==true)throw new Error("refused");
      // 💌 the booking is safely in: now add them to the offers list. Not waited for, so it can never hold up or break a booking.
      if(offers)fetch(BOOKING.url+"/rest/v1/rpc/t57_offers_join",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json",apikey:BOOKING.key,Authorization:"Bearer "+BOOKING.key},
        body:JSON.stringify({r:{email:r.email,name:r.name,src:big()?"enquiry":"booking"}})}).catch(()=>{});
    }
    if(big()){$("bookArea").innerHTML=`<div class="done" role="status"><h3>Grazie, ${esc(r.name.split(" ")[0])}!</h3>
      <p>We've received your enquiry for <b>${r.size} guests</b> on <b>${esc(longDate(r.date))} at ${esc(t12(r.time))}</b>.</p>
      <p class="small">It isn't a booking yet.${depFor(r.size)?` A £${DEPOSIT_PP*r.size} deposit and a pre-order of your food are required (£${DEPOSIT_PP} per person).`:""} We'll get in contact with you. ${BOOKING?"":'<span class="flag">preview: nothing was sent</span>'}</p></div>`;return}
    $("bookArea").innerHTML=`<div class="done" role="status"><h3>Grazie, ${esc(r.name.split(" ")[0])}!</h3>
      <p><b>Your booking has been confirmed</b>: <b>${r.size} ${r.size===1?"guest":"guests"}</b> on <b>${esc(longDate(r.date))} at ${esc(t12(r.time))}</b>. See you then!</p>
      <p class="small">${r.email?"We've emailed you the details. ":""}If your plans change, please call us on 01282 816554. ${BOOKING?"":'<span class="flag">preview: nothing was sent</span>'}</p>
      ${ref?`<div class="preApp"><p class="small" style="margin:14px 0 2px">Your booking reference</p><div class="preRef">${esc(ref)}</div>
      <p><b>Pre-order your food</b> and it'll be ready to go when you arrive. You pay at the table as usual. You can do it now, or any time up to an hour before with this reference.</p>
      <p><a class="btn" href="preorder.html?ref=${encodeURIComponent(ref)}">Pre-order food</a></p></div>`:""}</div>`;   // pre-ordering on the website: preorder.html
  }catch(x){
    $("bGo").disabled=false;setGo();
    err("Sorry, that didn't go through. Please try again, or call us on 01282 816554.");
  }
});
}

// ⬇ "Download this menu as a PDF" (Menu page) is a plain link to menu.pdf, which GitHub remakes every hour from the
// till's live menu (tools/menu-pdf.mjs). Here it only gets a fresh ?v= so no browser hands back an old copy.
if($("pdfBtn"))$("pdfBtn").href="menu.pdf?v="+Math.floor(Date.now()/36e5);

