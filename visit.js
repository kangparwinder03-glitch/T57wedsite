// How many different people visit each day, which pages they look at and how they found us (the site they came from,
// by name only, or ?utm_source= on a link, e.g. trattoria57.co.uk/?utm_source=instagram). Shown on the till:
// ⭐ Manager → 🌐 Website manager → 👥 Visitors.
// No cookies and nothing saved on the visitor's device: the order service counts one per internet connection and browser
// per day, scrambled and never stored (see privacy.html). Opening trattoria57.co.uk/?notme once on the owner's own
// phone or computer stops that device being counted (?countme undoes it). Previews and robots aren't counted.
(()=>{try{if(!/(^|\.)trattoria57\.co\.uk$/.test(location.hostname)||navigator.webdriver)return;
  let ref="";try{ref=document.referrer?new URL(document.referrer).hostname:""}catch(e){}
  const q=location.search,send=me=>fetch("https://uzrkewizkqdnqpovwune.supabase.co/functions/v1/t57-takeway",{method:"POST",body:JSON.stringify(me?{a:"hit",me:1}:{a:"hit",p:location.pathname,r:ref,u:(new URLSearchParams(q).get("utm_source")||"").slice(0,40)}),keepalive:true}).catch(()=>{});
  const note=t=>{const d=document.createElement("div");d.textContent=t;d.setAttribute("role","status");
    d.style.cssText="position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99;background:#1A3327;color:#F3EAD8;padding:12px 18px;border-radius:12px;font:15px/1.4 Inter,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25);max-width:90vw;text-align:center";
    document.body.appendChild(d);setTimeout(()=>d.remove(),6000)};
  if(/[?&]countme\b/.test(q)){localStorage.removeItem("t57-notme");note("This device is counted in the visitor numbers again.");return}
  if(/[?&]notme\b/.test(q)){localStorage.setItem("t57-notme","1");send(true);note("✓ Your visits on this device won't be counted in the visitor numbers.");return}
  if(localStorage.getItem("t57-notme"))return;
  send(false)}catch(e){}})();
