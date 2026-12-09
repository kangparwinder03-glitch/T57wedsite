// Trattoria 57 website: shared code for every page. Each part only runs on the page that has it.
const FOOD=[["Starters",[["Starters",[["Antipasto Misto","Mixed Antipasti","Mixed hors d'oeuvres, parmesan & olives",11.9],["Polpette della Casa","House Meatballs","Homemade meatballs, tomato, garlic, white sauce & mozzarella",9],["Cocktail di Gamberetti","Prawn Cocktail","Prawn cocktail",9],["Melone Fresco","Fresh Melon","Fresh melon with seasonal fruit",6.5],["Melone & Prosciutto","Melon & Parma Ham","Melon & Parma ham",9.5],["Pasticcio de Fegato","Chicken Liver Pâté","Chicken liver pâté, cranberry sauce, toast",9.5],["Brie Fritto","Deep Fried Brie","Deep fried brie, cranberry sauce",9.5],["Salmone Affumicato","Smoked Salmon","Smoked salmon with prawns in Marie Rose",10.9],["Costolette di Maiale in Salsa","BBQ Spare Ribs","Barbecue spare ribs",9.9],["Alette di Pollo in Salsa","BBQ Chicken Wings","Chicken wings in barbecue sauce",8.5],["Funghi all'Aglio","Garlic Mushrooms","Mushrooms in creamy white garlic sauce",8.5],["Funghi Andreas","Deep Fried Mushrooms","Deep fried mushrooms, garlic mayo",8.5],["Calamari Fritti","Fried Calamari","Deep fried calamari, tartar sauce",9.5],["Gamberetti alla Diavola (Hot)","Devilled Prawns (Hot)","Prawns, tomato, onion, peppers, chilli, garlic",9.9],["Gamberoni in Tempura","Tempura King Prawns","King prawns in tempura, sweet chilli",10.9],["Sardine Fritte","Fried Sardines","Deep fried sardines, tartar sauce",9.9],["Bruschetta Classica","Classic Bruschetta","Tomato, basil & mozzarella",6.5],["Bruschetta Ezios","Tomato, Garlic & Parmesan Bruschetta","Fresh tomato, olive oil, garlic, basil, parmesan",7.5],["Bruschetta Diavola","Spicy Salami Bruschetta","Tomato, basil, mozzarella & hot salami",7.5]]]]],["Pizza",[["Garlic Pizzas",[["Pizza all'Aglio","Garlic Pizza","Garlic · 12\"",7.5],["Pizza all'Aglio e Pomodoro","Garlic & Tomato Pizza","Garlic & tomato",7.9],["Pizza all'Aglio e Mozzarella","Garlic & Mozzarella Pizza","Garlic & mozzarella",8.5],["Pizza Messicana","Mexican Garlic Pizza","Garlic, tomato, onion & chilli",8.5]]],["Pizza",[["Calzone","Folded Pizza","Tomato, cheese, ham & mushrooms",13.9],["Calzone Kiev","Folded Chicken Kiev Pizza","Cheese, chicken, garlic butter, cottage cheese, mushrooms",14.9],["Pizza Funghi","Mushroom Pizza","Mozzarella, tomato & mushrooms",11.5],["Pizza Prosciutto","Ham Pizza","Mozzarella, tomato & ham",12.5],["Pizza Marinara","Seafood Pizza","Mozzarella, tomato & seafood",14.9],["Pizza Diavola","Hot Salami Pizza","Mozzarella, tomato & hot salami",12.9],["Pizza Garibaldi","Hot Salami, Onion & Pepper Pizza","Hot salami, onion & peppers",13.9],["Pizza Margherita","Margherita Pizza","Mozzarella & tomato",11.5],["Pizza Capricciosa","Ham & Mushroom Pizza","Mushrooms & ham",12.9],["Pizza Hawaiana","Hawaiian Pizza","Ham & pineapple",12.9],["Pizza House Special","House Special Pizza","Peppers, onions, ham, salami, mushrooms, seafood",15.9],["Pizza 4 Formaggi","Four Cheese Pizza","Mozzarella, parmesan, dolce latte, stilton",13.9],["Pizza Vegetariana","Vegetarian Pizza","Courgettes, onion, peppers, olives, sweetcorn, mushrooms",12.9],["Pizza Trastevere","Stilton & Parma Ham Pizza","Stilton & Parma ham",14.9],["Pizza 4 Stagioni","Four Seasons Pizza","Ham, mushrooms, olives & artichokes",14.5],["Pizza Vulcano","Volcano Pizza","Wurstel, bacon & chilli",13.9]]]]],["Pasta & Risotto",[["Pasta",[["Spaghetti Mario's","","Onions, courgettes, prawns, garlic, white wine, tomato",13.9],["Spaghetti Carbonara","Spaghetti with Bacon, Egg & Cream","Bacon, egg, cream & black pepper",12.9],["Spaghetti Bolognese","Spaghetti with Meat Sauce","Bolognese sauce",11.9],["Spaghetti Amatriciana","Spaghetti with Bacon, Onion & Tomato","Bacon, onion & tomato",12.9],["Linguine Marinara","Seafood Linguine","Seafood, white wine, tomato & garlic",14.9],["Tortellini House Special","House Special Tortellini","Ragu, salami, ham, mushrooms, chilli",13.9],["Penne Napoli","Penne Tomato & Basil","Tomato & basil",10.9],["Penne Mascarpone","Penne with Mascarpone & Parma Ham","Mascarpone, Parma ham & chilli",13.5],["Tagliatelle Stilton","Stilton Tagliatelle","Creamy stilton sauce",13.9],["Tagliatelle Mare e Monti","Prawn & Mushroom Tagliatelle","Tomato, prawns, mushrooms, cream",13.9],["Linguine al Salmone","Smoked Salmon Linguine","Smoked salmon, onion, cream",13.9],["Lasagna Vegetariana","Vegetable Lasagne","Vegetarian lasagne",12.9],["Lasagna","","",13.5],["Cannelloni","Baked Filled Pasta Tubes","",13.5],["Cannelloni Contadina","Spinach & Ricotta Cannelloni","Ricotta & spinach",13.5],["Tortellini alla Panna","Creamy Tortellini","Cream, ham & mushrooms",13.9]]],["Risotto",[["Risotto al Salmone","Salmon Risotto","Smoked salmon, prawns, courgettes, cream",14.5],["Risotto Formaggio & Prosciutto","Cheese & Parma Ham Risotto","Parmesan, stilton, crispy Parma ham",14.9],["Risotto alla Panna","Creamy Risotto","Cream, ham & mushrooms",13.9],["Risotto Marinara","Seafood Risotto","Seafood, white wine, tomato & garlic",15.9]]]]],["Mains",[["Poultry",[["Pollo alla Panna","Chicken in Cream Sauce","Onions, mushrooms, wine & cream",18.9],["Pollo alla Cacciatora","Hunter's Chicken","Mushrooms, onions, tomato, wine, herbs",18.9],["Pollo Principessa","Chicken with Asparagus Cream","White wine, cream, asparagus tips",18.9],["Pollo Diavola (Hot)","Devilled Chicken (Hot)","Tomato, onion, pepper, chilli",18.9],["Pollo al Pepe","Peppered Chicken","Black pepper, cream & brandy",18.9],["Pollo Corso","Chicken with Olives & Mushrooms","White wine, tomato, olive, mushroom",18.9],["Pollo alla Strogonoff","Chicken Stroganoff","Paprika, mushrooms, cream, brandy · rice",19.9]]],["Meat",[["Lamb Shank","","Red wine, rosemary & gravy · mash",25.9],["Filetto alla Strogonoff","Beef Fillet Stroganoff","Fillet, paprika, mushrooms, cream · rice",29.9],["Fracosta di Bue","Sirloin Steak","12oz sirloin steak",27.9],["Filetto di Bue Extra Mature","Fillet Steak","10oz fillet steak",29.9]]],["Fish",[["Scampi alla Panna","Scampi in Cream Sauce","Butter, cream, mushrooms, brandy · rice",19.9],["Scampi alla Provinciale","Scampi in Tomato & Garlic","Tomato, garlic, white wine · rice",19.9],["Scampi Pernod","","Cream, mustard & Pernod · rice",19.9],["Scampi Fritti","Breaded Scampi","Breaded scampi, tartar, fries",14.9],["Salmone Aurora","Salmon with Prawns in Pink Sauce","Salmon, prawns, cream, tomato",20.9],["Salmone Navona","Salmon in Asparagus Cream","Salmon, white wine, asparagus cream",20.9]]]]],["Sides & Sauces",[["Sides",[["Italian style courgettes","","",4.5],["2 Veg of the Day & Potatoes","","",3],["Salad","","Mixed, green or tomato",3.9],["Fries","","",3.5],["Bowl of Olives","","",4.5]]],["Sauces & Extras",[["Sauce: Pepe","Sauce: Peppercorn","",3],["Sauce: Pizzaiola","Sauce: Tomato & Oregano","",3],["Sauce: Diana","Sauce: Mushroom & Brandy Cream","",3],["Sauce: Rossini","Sauce: Pâté & Red Wine","",3],["Sauce: All'Aglio","Sauce: Garlic","",3],["Sauce: Stilton","","",3],["Sauce: Panna","Sauce: Cream","",3],["Maionese all'Aglio","Garlic Mayo","Garlic mayo dip",1.5],["Pomodoro dip","Tomato Dip","Tomato dip",1.5]]]]],["Children",[["Children",[["Kids Pizza or Pasta","","Includes ice cream",8.9],["Kids Chicken Nuggets & Fries","","Includes ice cream",8.9],["Kids Fish Fingers & Fries","","Includes ice cream",8.9],["Kids Mozzarella Sticks & Fries","","Includes ice cream",8.9],["Kids Chicken Strips & Fries","","Includes ice cream",8.9]]]]],["Desserts",[["Desserts",[["Tiramisù","Coffee & Mascarpone Dessert","",7.5],["Sticky Toffee Pudding","","",7.5],["Lemon Sorbet","","",6.9],["Coppa","Ice Cream Sundae","",6.9],["Chocolate Cake","","",6.9],["Cheesecake","","",6.9],["Profiteroles","","",6.9],["Ice Cream · 2 scoops","","Add the flavours in a note",3],["Ice Cream · 3 scoops","","Add the flavours in a note",4.5],["Sorbet · 3 scoops","","",5.5],["Affogato","Ice Cream with Espresso","Vanilla ice cream served with a shot of espresso",4.5],["Affogato with a spirit","Ice Cream with Espresso & a Spirit","Add the spirit in a note",6.9]]]]]];
// Opening hours: [day, open, close] in 24h, or null when closed. Booking slots are every 30 min from open until LAST_BOOK minutes before close.
const HOURS=[["16:00", "21:30"], ["16:30", "21:00"], null, null, ["16:30", "21:00"], ["16:00", "21:30"], ["16:00", "21:30"]];
const LAST_BOOK=90, MAX_PARTY=6, BOOK_DAYS_AHEAD=90, MAX_ENQUIRY=20;
// Shown before a large party sends an enquiry. Put the restaurant's deposit terms here when they're decided.
const DEPOSIT_POLICY="";
const BOOKING={"url": "https://uzrkewizkqdnqpovwune.supabase.co", "key": "sb_publishable_Hix2EgA_xpjxMYFvmarVIQ_Hj0qx3YM"};   // null in the preview
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const money=p=>p===0?"Free":"£"+p.toFixed(2);
$("yr").textContent=new Date().getFullYear();if($("maxTxt"))$("maxTxt").textContent=MAX_PARTY+1;
// links into the old one-page site (trattoria57.co.uk/#book) go to the new pages
{const P={"#menu":"menu.html","#book":"book.html","#find":"find-us.html","#about":"about.html"}[location.hash];if(P&&!$(location.hash.slice(1)))location.replace(P)}

// menu (the copy below is shown first; the live menu from the till replaces it as soon as it arrives)
let FOOD_NOW=0,FOOD_PICKED=false;
function showCourse(i){FOOD_NOW=i;
  [...$("tabs").children].forEach((b,k)=>b.setAttribute("aria-selected",k===i));
  $("course").innerHTML=FOOD[i][1].map(([sec,items])=>(FOOD[i][1].length>1?`<h3>${esc(sec)}</h3>`:"")+
    items.map(([it,en,d,p])=>{const v=/\(v\)/i.test(it+" "+d);it=it.replace(/\s*\(v\)/ig,"");d=d.replace(/\s*\(v\)/ig,"");return `<div class="dish"><div class="top"><span class="it">${esc(it)}${v?'<span class="veg" title="Vegetarian" aria-label="vegetarian">V</span>':""}</span><span class="p">${money(p)}</span></div>${en?`<div class="en">${esc(en)}</div>`:""}${d&&d.toLowerCase()!==en.toLowerCase()?`<div class="d">${esc(d)}</div>`:""}</div>`}).join("")).join("");
}
if($("tabs")){$("tabs").innerHTML=FOOD.map((c,i)=>`<button role="tab" type="button" data-i="${i}">${esc(c[0])}</button>`).join("");
$("tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b){FOOD_PICKED=true;showCourse(+b.dataset.i)}});
showCourse(0)}

// seasonal look: Christmas (snow, Santa, Buon Natale) 1 Dec to 3 Jan, Valentine's (falling hearts) 7 to 14 Feb, by the UK date.
// The till's App manager can pick another: its choice (app.theme) arrives with the menu and replaces this.
function setTheme(t){const r=document.documentElement;r.classList.toggle("xmas",t==="christmas");r.classList.toggle("vday",t==="valentine");if(!$("snow"))return;
  $("snow").innerHTML=t==="christmas"?Array.from({length:32},(_,i)=>{const z=3+(i*7)%5;return `<i style="left:${(i*37)%100}%;width:${z}px;height:${z}px;animation-duration:${8+(i*911)%7}s;animation-delay:-${(i*530)%9}s"></i>`}).join("")
    :t==="valentine"?Array.from({length:22},(_,i)=>`<i style="left:${(i*37)%100}%;font-size:${11+(i*7)%9}px;animation-duration:${9+(i*911)%7}s;animation-delay:-${(i*530)%9}s">❤</i>`).join(""):""}
{const md=new Date().toLocaleDateString("en-CA",{timeZone:"Europe/London"}).slice(5);
 setTheme(md>="12-01"||md<="01-03"?"christmas":md>="02-07"&&md<="02-14"?"valentine":"")}

// The till is the hub: dishes, prices, specials, the takeaway discount and Deals & offers all come live from it.
// A dish or price changed on the till shows here on the next page load. If the till can't be reached, the copy above stays.
const COURSE={"Specials":"Specials","Starters":"Starters","Garlic Pizzas":"Pizza","Pizza":"Pizza","Pasta":"Pasta & Risotto","Risotto":"Pasta & Risotto",
  "Poultry":"Mains","Meat":"Mains","Fish":"Mains","Sides":"Sides & Sauces","Sauces & Extras":"Sides & Sauces","Children":"Children","Desserts":"Desserts"};
function liveMenu(m){if(!$("tabs"))return;
  if(!Array.isArray(m.cats)||!m.cats.length)return;
  const out=[],order=["Specials",...FOOD.map(c=>c[0])],starter=[];
  m.cats.forEach(([cat,list])=>{if(!Array.isArray(list))return;
    const l=list.filter(d=>d&&d.n&&+d.p>0&&!(/\(Starter\)$/i.test(d.n)&&starter.push(+d.p))).map(d=>[String(d.n),String(d.en||""),String(d.d||""),+d.p]);   // starter-size pastas: one line in the intro
    if(!l.length)return;const c=COURSE[cat]||cat;let x=out.find(o=>o[0]===c);if(!x)out.push(x=[c,[]]);x[1].push([cat,l])});
  if(!out.length)return;
  const rank=c=>{const i=order.indexOf(c);return i<0?order.length:i};out.sort((a,b)=>rank(a[0])-rank(b[0]));
  const was=FOOD[FOOD_NOW]&&FOOD[FOOD_NOW][0];FOOD.length=0;out.forEach(c=>FOOD.push(c));
  $("tabs").innerHTML=FOOD.map((c,i)=>`<button role="tab" type="button" data-i="${i}">${esc(c[0])}</button>`).join("");
  showCourse(FOOD_PICKED?Math.max(0,FOOD.findIndex(c=>c[0]===was)):0);   // today's specials first, unless a tab was already picked
  if(starter.length)$("pastaStarter").textContent=money(Math.min(...starter));
}
function liveOffers(m){
  const L=Array.isArray(m.offers)?m.offers.filter(o=>o&&o.n):[],el=$("offers");if(!el)return;
  const B=m.app&&m.app.banner&&m.app.banner.on?m.app.banner:null;   // the App manager's banner (news, events, an offer)
  const until=d=>new Date(d+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"});
  el.innerHTML=(B?`<div class="ofr"><div class="top"><b>${esc(B.title||"")}</b></div>${B.text?`<div class="d">${esc(B.text)}</div>`:""}${B.until?`<div class="w">Until ${esc(until(B.until))}</div>`:""}</div>`:"")+L.map(o=>`<div class="ofr"><div class="top"><b>${esc(o.n)}</b>${+o.p>0?`<span class="p">${money(+o.p)}</span>`:""}</div>${o.d?`<div class="d">${esc(o.d)}</div>`:""}<div class="w">${esc(o.when||"Every day")} · in the restaurant</div></div>`).join("");
  el.hidden=!L.length&&!B;
}
// The till's Website manager (⭐ Manager → Website manager): the notice bar and the words on this page.
// A blank box keeps the wording written above; text only (never HTML), so nothing typed on the till can break the page.
function liveWeb(w){if(!w||typeof w!=="object")return;const txt=(id,v)=>{if(typeof v==="string"&&v.trim()&&$(id))$(id).textContent=v.trim()};
  const note=(id,v)=>{const el=$(id),t=typeof v==="string"?v.trim():"";if(!el)return;el.textContent=t;el.hidden=!t};
  txt("wTag",w.tagline);txt("wIntro",w.intro);txt("wOffLine",w.offerLine);txt("wOffFine",w.offerFine);txt("wMenuNote",w.menuNote);
  txt("wAboutT",w.aboutTitle);
  if(typeof w.about==="string"&&w.about.trim()&&$("wAbout")){const el=$("wAbout");el.textContent="";w.about.trim().split(/\n\s*\n|\n/).forEach(t=>{if(!t.trim())return;const p=document.createElement("p");p.textContent=t.trim();el.append(p)})}note("wHoursNote",w.hoursNote);note("wBookNote",w.bookNote);
  if(Array.isArray(w.tiles)&&$("wTiles"))[...$("wTiles").children].forEach((li,i)=>{const t=w.tiles[i]||{};
    if(typeof t.t==="string"&&t.t.trim())li.querySelector("h3").textContent=t.t.trim();if(typeof t.p==="string"&&t.p.trim())li.querySelector("p").textContent=t.p.trim()});
  const L=w.links||{},ok=u=>typeof u==="string"&&/^https:\/\//i.test(u);
  [["maps","lkMaps"],["ig","lkIg"],["ta","lkTa"],["fb","lkFb"]].forEach(([k,c])=>{if(ok(L[k]))document.querySelectorAll("."+c).forEach(a=>{a.href=L[k];a.hidden=false})})
  try{showPop(w.pop)}catch(e){}
  const N=w.notice;if(N&&N.on&&N.text){const go={book:["book.html","Book a table"],menu:["menu.html","See the menu"],find:["find-us.html","Find us"],tel:["tel:+441282816554","Call 01282 816554"]}[N.link];
    const el=document.createElement(go?"a":"div");el.className="notice";el.id="notice";el.setAttribute("role","status");el.textContent=N.text;
    if(go){el.href=go[0];const s=document.createElement("span");s.className="go";s.textContent=go[1]+" ›";el.append(" ",s)}
    $("notice").replaceWith(el)}}
// 🎁 the till's pop-up offer: shown when the page opens (once per visit, once a day or every time, as set on the till)
function showPop(P){if(!P||!P.on||!P.title)return;const key="t57pop:"+P.v+":"+P.title,day=new Date().toLocaleDateString("en-CA");
  try{if(P.freq==="visit"&&sessionStorage.getItem(key))return;if(P.freq==="day"&&localStorage.getItem(key)===day)return}catch(e){}
  $("popT").textContent=P.title;$("popP").textContent=P.price||"";$("popP").hidden=!P.price;$("popD").textContent=P.text||"";$("popD").hidden=!P.text;
  if(P.v>0){$("popImg").src="https://uzrkewizkqdnqpovwune.supabase.co/functions/v1/t57-takeway?a=pic&v="+encodeURIComponent(P.v);$("popImg").alt=P.title;$("popImg").hidden=false;$("popImg").onerror=()=>{$("popImg").hidden=true}}
  const go={book:["book.html","Book a table"],menu:["menu.html","See the menu"],find:["find-us.html","Find us"],tel:["tel:+441282816554","Call 01282 816554"]}[P.link];
  if(go){$("popGo").href=go[0];$("popGo").textContent=P.btn||go[1];$("popGo").hidden=false}
  const last=document.activeElement,close=()=>{$("pop").hidden=true;document.removeEventListener("keydown",esc_);try{last&&last.focus&&last.focus()}catch(e){}};
  const esc_=e=>{if(e.key==="Escape")close()};
  $("popX").onclick=close;$("pop").onclick=e=>{if(e.target.id==="pop")close()};$("popGo").onclick=close;document.addEventListener("keydown",esc_);
  setTimeout(()=>{$("pop").hidden=false;$("popX").focus();try{if(P.freq==="visit")sessionStorage.setItem(key,"1");if(P.freq==="day")localStorage.setItem(key,day)}catch(e){}},700)}
fetch("https://uzrkewizkqdnqpovwune.supabase.co/functions/v1/t57-takeway?a=menu").then(r=>r.json()).then(m=>{if(!m||!m.ok)return;
  if(m.tko>0&&$("tkoPct"))$("tkoPct").textContent=m.tko;   // the offer card says 15% until this answers
  try{liveMenu(m)}catch(e){}try{liveOffers(m)}catch(e){}try{liveWeb(m.web)}catch(e){}if(m.app&&typeof m.app.theme==="string")try{setTheme(m.app.theme)}catch(e){}}).catch(()=>{});

// hours
const DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const t12=t=>{let[h,m]=t.split(":").map(Number);const ap=h>=12?"pm":"am";h=h%12||12;return h+(m?":"+String(m).padStart(2,"0"):"")+ap};
const today=new Date().getDay();
if($("hrs"))$("hrs").innerHTML=[1,2,3,4,5,6,0].map(d=>{const h=HOURS[d];return `<tr class="${d===today?"today":""}"><td>${DAYS[d]}</td><td>${h?t12(h[0])+" – "+t12(h[1]):"Closed"}</td></tr>`}).join("");
// the same words as the app: "Open now until 9pm", "Open today from 4:30pm", "Closed today · open Thursday from 4:30pm"
{const uk=new Date(new Date().toLocaleString("en-US",{timeZone:"Europe/London"})),dow=uk.getDay(),mins=uk.getHours()*60+uk.getMinutes();
 const toMin=t=>{const[a,b]=t.split(":").map(Number);return a*60+b},h=HOURS[dow];let line="";
 if(h&&mins<toMin(h[1]))line=mins>=toMin(h[0])?`Open now until ${t12(h[1])}`:`Open today from ${t12(h[0])}`;
 else for(let i=1;i<=7;i++){const d=(dow+i)%7;if(HOURS[d]){line=`${h?"Closed now":"Closed today"} · open ${i===1?"tomorrow":DAYS[d]} from ${t12(HOURS[d][0])}`;break}}
 document.querySelectorAll(".qOpen").forEach(el=>el.textContent=line)}

// booking form
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
if($("bk")){
let size=2;
$("bSize").innerHTML=Array.from({length:MAX_PARTY},(_,i)=>`<button type="button" data-n="${i+1}" aria-pressed="${i+1===size}">${i+1}</button>`).join("")
  +`<button type="button" data-n="big" aria-pressed="false" style="width:auto;padding:0 12px">${MAX_PARTY+1}+</button>`;
$("bBig").innerHTML=Array.from({length:MAX_ENQUIRY-MAX_PARTY},(_,i)=>`<option>${i+MAX_PARTY+1}</option>`).join("");
$("bigNote").textContent="For "+(MAX_PARTY+1)+" or more this is an enquiry, not a booking yet: we'll call you to confirm the table"
  +(DEPOSIT_POLICY?". Deposit: "+DEPOSIT_POLICY:" and talk you through any deposit before anything is agreed.");
const big=()=>size>MAX_PARTY;
const setGo=()=>{$("bGo").textContent=big()?"Send enquiry":"Send booking"};
$("bSize").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  size=b.dataset.n==="big"?+$("bBig").value:+b.dataset.n;$("bigBox").hidden=b.dataset.n!=="big";
  [...$("bSize").children].forEach(x=>x.setAttribute("aria-pressed",x===b));setGo()});
$("bBig").addEventListener("change",()=>{size=+$("bBig").value;setGo()});
function slots(){
  const v=$("bDate").value;if(!v){$("bTime").innerHTML="";return}
  const d=new Date(v+"T12:00"),h=HOURS[d.getDay()];
  if(!h){$("bTime").innerHTML=`<option value="">Closed that day</option>`;return}
  const toM=t=>{const[a,b]=t.split(":").map(Number);return a*60+b};let s=toM(h[0]),e=toM(h[1])-LAST_BOOK;if(e<s)e=s;
  const now=new Date(),isToday=v===ymd(now),nowM=now.getHours()*60+now.getMinutes()+60;
  const out=[];for(let m=s;m<=e;m+=30){if(isToday&&m<nowM)continue;out.push(pad(Math.floor(m/60))+":"+pad(m%60))}
  const keep=$("bTime").value;
  $("bTime").innerHTML=out.length?out.map(t=>`<option value="${t}">${t12(t)}</option>`).join(""):`<option value="">No times left today</option>`;
  if(out.includes(keep))$("bTime").value=keep;else if(out.includes("19:00"))$("bTime").value="19:00";
}
{const t=new Date(),mx=new Date();mx.setDate(mx.getDate()+BOOK_DAYS_AHEAD);$("bDate").min=ymd(t);$("bDate").max=ymd(mx);
 let d=new Date();for(let i=0;i<8&&!HOURS[d.getDay()];i++)d.setDate(d.getDate()+1);$("bDate").value=ymd(d);slots()}
$("bDate").addEventListener("change",slots);
const longDate=v=>new Date(v+"T12:00").toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
$("bk").addEventListener("submit",async e=>{
  e.preventDefault();const err=m=>{$("bErr").textContent=m};err("");
  const r={date:$("bDate").value,time:$("bTime").value,size,name:$("bName").value.trim(),phone:$("bPhone").value.trim(),email:$("bEmail").value.trim(),notes:$("bNotes").value.trim()};
  if(!r.date||r.date<$("bDate").min)return err("Please pick a date from today onwards.");
  if(!r.time)return err("We're closed then. Please pick another day.");
  if(!r.name)return err("Please add your name."),$("bName").focus();
  if(r.phone.replace(/\D/g,"").length<10)return err("Please add a phone number we can reach you on."),$("bPhone").focus();
  if(r.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email))return err("That email doesn't look right."),$("bEmail").focus();
  if($("bHp").value)return;
  $("bGo").disabled=true;$("bGo").textContent="Sending…";
  try{
    if(BOOKING){
      const res=await fetch(BOOKING.url+"/rest/v1/rpc/"+(big()?"t57_web_enquiry":"t57_web_book"),{method:"POST",headers:{"Content-Type":"application/json",apikey:BOOKING.key,Authorization:"Bearer "+BOOKING.key},body:JSON.stringify({r})});
      const ans=res.ok?await res.json():false;   // true = on a table, null = no table free then, false = refused
      if(ans===null){$("bGo").disabled=false;setGo();
        return err(`Sorry, we're fully booked for ${r.size} at ${t12(r.time)} that day. Please try another time, or call us on 01282 816554.`)}
      if(ans!==true)throw new Error("refused");
    }
    if(big()){$("bookArea").innerHTML=`<div class="done" role="status"><h3>Grazie, ${esc(r.name.split(" ")[0])}!</h3>
      <p>We've received your enquiry for <b>${r.size} guests</b> on <b>${esc(longDate(r.date))} at ${esc(t12(r.time))}</b>.</p>
      <p class="small">It isn't a booking yet. We'll call you to confirm, usually within a day. ${BOOKING?"":'<span class="flag">preview: nothing was sent</span>'}</p></div>`;return}
    $("bookArea").innerHTML=`<div class="done" role="status"><h3>Grazie, ${esc(r.name.split(" ")[0])}!</h3>
      <p>We've received your booking for <b>${r.size} ${r.size===1?"guest":"guests"}</b> on <b>${esc(longDate(r.date))} at ${esc(t12(r.time))}</b>.</p>
      <p class="small">It isn't confirmed until we get back to you, usually within a few hours. ${BOOKING?"":'<span class="flag">preview: nothing was sent</span>'}</p></div>`;
  }catch(x){
    $("bGo").disabled=false;setGo();
    err("Sorry, that didn't go through. Please try again, or call us on 01282 816554.");
  }
});
}

// ⬇ Download PDF menu (Menu page): made on the phone or computer from the menu on screen, which comes live from the till,
// so the PDF always has today's dishes, specials and prices.
// The PDF maker (lib-jspdf.min.js) loads quietly after the page, so pressing the link makes the PDF straight away.
// iPhones and iPads open the PDF in the browser (Share → Save to Files / Print); other devices download it.
let pdfLib=null;const loadPdfLib=()=>pdfLib||(pdfLib=new Promise((ok,no)=>{if(window.jspdf)return ok();const s=document.createElement("script");s.src="lib-jspdf.min.js?v=1";s.onload=ok;s.onerror=()=>{pdfLib=null;no()};document.head.append(s)}));
function menuPdf(){const {jsPDF}=window.jspdf,d=new jsPDF({unit:"mm",format:"a4"}),W=210,M=18,R=W-M,BOT=280;let y=0;
    const clean=t=>String(t||"").replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"').replace(/[\u2013\u2014]/g,"-").replace(/\u00B7/g,"·").replace(/[^\x20-\x7E\u00A0-\u00FF£·]/g,"");
    const wine=[166,69,43],ink=[46,43,31],soft=[93,86,64],rule=[210,195,163];
    const today=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
    const foot=()=>{d.setFont("helvetica","normal");d.setFontSize(8);d.setTextColor(...soft);
      d.text("Trattoria 57 · 55/57 Gisburn Road, Barnoldswick BB18 5HB · 01282 816554 · trattoria57.co.uk",W/2,290,{align:"center"})};
    const page=()=>{if(y){foot();d.addPage()}y=M};
    const need=h=>{if(y+h>BOT)page()};
    page();
    d.setFont("times","bold");d.setFontSize(30);d.setTextColor(...ink);d.text("TRATTORIA 57",W/2,y+10,{align:"center"});
    d.setFont("times","italic");d.setFontSize(13);d.setTextColor(...wine);d.text("Italian Kitchen & Bar · Barnoldswick",W/2,y+17,{align:"center"});
    d.setFont("helvetica","normal");d.setFontSize(9);d.setTextColor(...soft);d.text(clean("Menu and prices as of "+today+". Prices include VAT. Please tell us about any allergies."),W/2,y+23,{align:"center"});
    d.setDrawColor(...rule);d.line(M,y+27,R,y+27);y+=34;
    FOOD.forEach(([course,secs])=>{need(22);d.setFont("times","bold");d.setFontSize(18);d.setTextColor(...wine);d.text(clean(course).toUpperCase(),M,y);y+=3;d.setDrawColor(...wine);d.line(M,y,M+30,y);y+=6;
      secs.forEach(([sec,items])=>{if(secs.length>1){need(14);d.setFont("times","italic");d.setFontSize(13);d.setTextColor(...ink);d.text(clean(sec),M,y);y+=6}
        items.forEach(([it,en,ds,p])=>{const sub=[en,ds&&ds.toLowerCase()!==String(en).toLowerCase()?ds:""].filter(Boolean).map(clean).join(" - ");
          d.setFont("helvetica","normal");d.setFontSize(8.5);const lines=sub?d.splitTextToSize(sub,R-M-24):[];need(6+lines.length*3.8);
          d.setFont("times","bold");d.setFontSize(11.5);d.setTextColor(...ink);d.text(d.splitTextToSize(clean(it),R-M-24)[0],M,y);
          d.setFont("helvetica","bold");d.setFontSize(10);d.setTextColor(...wine);d.text(money(+p),R,y,{align:"right"});y+=4.2;
          if(lines.length){d.setFont("helvetica","normal");d.setFontSize(8.5);d.setTextColor(...soft);d.text(lines,M,y);y+=lines.length*3.8}y+=2.4});y+=2});y+=4});
    need(16);d.setDrawColor(...rule);d.line(M,y,R,y);y+=6;d.setFont("helvetica","normal");d.setFontSize(9);d.setTextColor(...soft);
    d.text(d.splitTextToSize(clean(($("wMenuNote")||{}).textContent||"")+" Any pasta can be a smaller starter. Book a table at trattoria57.co.uk or call 01282 816554.",R-M),M,y);
    foot();return d}
function givePdf(){const d=menuPdf(),name="Trattoria-57-menu.pdf",url=URL.createObjectURL(d.output("blob"));
  const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  if(ios){location.href=url;return}
  const a=document.createElement("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}
if($("pdfBtn")){addEventListener("load",()=>setTimeout(()=>loadPdfLib().catch(()=>{}),800));
  $("pdfBtn").addEventListener("click",e=>{e.preventDefault();const b=$("pdfBtn"),was=b.textContent;
    const fail=()=>{b.textContent="Sorry, the PDF didn't work. Please try again";setTimeout(()=>{b.textContent=was},4000)};
    if(window.jspdf){try{givePdf()}catch(x){fail()}return}
    b.textContent="Making the PDF…";loadPdfLib().then(()=>{b.textContent=was;givePdf()}).catch(fail)})}
