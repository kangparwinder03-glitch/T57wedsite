// Loyalty card page (card.html): name and phone number → the customer's card, with the same barcode as in the app.
// "Add to Apple Wallet" shows only when the restaurant's Wallet certificate is set up (the menu says wal:true).
// One card per phone number: the order service gives the same card back every time. It's remembered on this phone.
(function(){
"use strict";
const API="https://uzrkewizkqdnqpovwune.supabase.co/functions/v1/t57-takeway",box=document.getElementById("lc");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const KEY="t57card",get=()=>{try{const c=JSON.parse(localStorage.getItem(KEY));return c&&/^[A-Z0-9]{8}$/.test(c.code)?c:null}catch(_){return null}},put=c=>{try{c?localStorage.setItem(KEY,JSON.stringify(c)):localStorage.removeItem(KEY)}catch(_){}};
const post=async b=>{let r;try{r=await(await fetch(API,{method:"POST",body:JSON.stringify(b)})).json()}catch(_){throw new Error("We couldn't reach the restaurant. Please check your internet and try again.")}if(!r.ok)throw new Error(r.msg||"Something went wrong. Please try again.");return r};
// Code 128 (set B), the same as the app's src/lib/code128.ts
const P="212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112".split(" ");
function bars(t){const v=[...t].map(c=>c.charCodeAt(0)-32),sum=v.reduce((a,x,i)=>a+x*(i+1),104);let x=10,o="";
  [104,...v,sum%103,106].flatMap(k=>[...P[k]].map(Number)).forEach((w,i)=>{if(i%2===0)o+=`<rect x="${x}" width="${w}" height="10"/>`;x+=w});
  return `<svg viewBox="0 0 ${x+10} 10" preserveAspectRatio="none" shape-rendering="crispEdges" role="img" aria-label="Barcode">${o}</svg>`}
let M=null,pts=null;
const lower=t=>t.replace(/^Free /,"free "),on=()=>!!(M&&M.pts&&M.pts.on);
// iPhone, iPad and Mac can open a Wallet card; an Android phone or a PC can't
const apple=/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
function form(err){const pct=M.loy||0;
  box.innerHTML=`<p>${on()?`Show your free card when you pay at the restaurant. ${pct?`Your first bill is ${pct}% off, then you`:"You"} collect ${M.pts.per} points for every £1${M.pts.rw[0]?`, and ${M.pts.rw[0].pts} points gets you a ${esc(lower(M.pts.rw[0].t))}`:""}.`:`Get your free card and show it when you pay at the restaurant for ${pct}% off your bill when you eat in.`}</p>
  <form id="cf"><label>Name<input name="name" autocomplete="name" maxlength="40" required></label><label>Phone<input name="phone" type="tel" autocomplete="tel" maxlength="30" required></label>
  <p class="err" role="alert"${err?"":" hidden"}>${esc(err||"")}</p><button class="btn" type="submit">Get my card</button></form>
  <p>Already have a card? Use the same phone number and you'll get it back. How we look after your details: <a href="privacy.html">privacy</a>.</p>`;
  document.getElementById("cf").onsubmit=async e=>{e.preventDefault();const f=e.target,er=f.querySelector(".err"),b=f.querySelector("button"),name=f.elements.name.value.trim(),phone=f.phone.value.trim();
    const say=m=>{er.textContent=m;er.hidden=!m};say("");
    if(name.length<2)return say("Please add your name.");
    if(phone.replace(/\D/g,"").length<10)return say("Please add your phone number.");
    b.disabled=true;b.textContent="One moment…";
    try{const c=(await post({a:"card",name,phone})).card;put({code:c.code,name:c.name});pts=null;card();points()}
    catch(x){say(x.message);b.disabled=false;b.textContent="Get my card"}}}
function card(){const c=get();if(!c)return form();const pct=M.loy||0,first=pts&&!pts.wel&&pts.welPct;
  const big=on()?(first?pts.welPct+"% off":pts?pts.bal.toLocaleString("en-GB"):"…"):pct+"% off",small=on()?(first?"your first visit":"points"):"when you eat in";
  box.innerHTML=`<div class="lcard"><div class="t"><img src="logo.svg" alt="Trattoria 57" width="690" height="505"><div><div class="big">${big}</div>${small}</div></div>
    <div class="n">${esc(c.name)}</div><div class="b">${bars("T57"+c.code)}${c.code.slice(0,4)} ${c.code.slice(4)}</div></div>
  ${M.wal?(apple?`<a class="btn" id="wal" href="${API}?a=pass&amp;code=${c.code}">Add to Apple Wallet</a><p>Your card then stays in Wallet on your iPhone, ready to scan when you pay.</p>`:"<p>Have an iPhone? Open this page on it to add your card to Apple Wallet.</p>"):""}
  <p>Show this when you pay. Turn your screen brightness up if it won't scan.</p>
  <button class="btn ghost" type="button" id="not">Not you? Use another number</button>`;
  document.getElementById("not").onclick=()=>{put(null);pts=null;form()}}
async function points(){const c=get();if(!c||!on())return;try{const r=await post({a:"pts",code:c.code});if(r.on&&get()&&get().code===c.code){pts=r;card()}}catch(e){if(/find your card/.test(e.message)){put(null);form()}}}
fetch(API+"?a=menu").then(r=>r.json()).then(m=>{if(!m||!m.ok)throw 0;M=m;if(!m.loy&&!on()){box.innerHTML="<p>Loyalty cards aren't available right now.</p>";return}card();points()})
  .catch(()=>{box.innerHTML='<p>We couldn\'t load this page. Please refresh, or call us on <a href="tel:+441282816554">01282 816554</a>.</p>'});
})();
