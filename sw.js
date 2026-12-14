const CACHE = "jinostudy-v45";
const ASSETS = ["./", "index.html", "manifest.webmanifest", "figs.js", "extra.js", "jino-more.js", "jino-bio5.js", "figs2.js", "figs3_np.js", "figs3_photo.js", "figs3_tech.js", "icon-192.svg", "icon-512.svg", "icon-maskable-512.svg", "icon-quiz-192.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map(a=>new Request(a,{cache:"reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k.startsWith("jinostudy-")).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

/* served-page decoration: loading screen, content chunks, credit line */
const CREDIT = '<div id="hk-credit" style="position:fixed;bottom:3px;left:0;right:0;text-align:center;font-size:10px;font-family:system-ui,sans-serif;opacity:.45;pointer-events:none;z-index:99999;direction:ltr;line-height:1.4">Designed by R.t:Hassan kmal</div>';
const V = "?v=44";
const TAG = '<script src="figs2.js' + V + '" defer></' + 'script><script src="figs3_np.js' + V + '" defer></' + 'script><script src="figs3_photo.js' + V + '" defer></' + 'script><script src="figs3_tech.js' + V + '" defer></' + 'script><script src="extra.js' + V + '" defer></' + 'script><script src="jino-more.js' + V + '" defer></' + 'script><script src="jino-bio5.js' + V + '" defer></' + 'script>';
const BOOT_CSS = '<style id="bootcss">#boot{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:16px;background:#f5f3ff;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#4c1d95}#boot .sp{width:38px;height:38px;border-radius:50%;border:4px solid #ddd6fe;border-top-color:#6d28d9;animation:bsp 900ms linear infinite}@keyframes bsp{to{transform:rotate(360deg)}}#boot .t1{font-size:17px;font-weight:800}#boot .t2{font-size:12.5px;color:#6b7280}#boot .btn{margin-top:6px;padding:10px 18px;border-radius:999px;border:0;background:#6d28d9;color:#fff;font-size:14px;font-weight:700}#boot.hide{display:none}</style>';
const BOOT_HTML = '<div id="boot"><div class="sp"></div><div class="t1">بنجهّز المحاضرات…</div><div class="t2">Loading your lectures</div></div>';
const BOOT_JS = '<script>(function(){var el=document.getElementById("boot"),t0=Date.now(),done=false,slow=false;'
  + 'function ready(){try{return typeof SUBJECTS!=="undefined"&&SUBJECTS.ct&&SUBJECTS.ct.titles.length===4&&SUBJECTS.bio&&SUBJECTS.bio.titles.length===4&&!!SUBJECTS.mri&&!!DATA.ct4&&!!DATA.bio4&&!!DATA.mri1}catch(e){return false}}'
  + 'function hide(){if(done)return;done=true;if(el)el.className="hide";try{if(typeof render==="function"&&!cur)render()}catch(e){}}'
  + 'function askRetry(){if(done||slow)return;slow=true;if(!el)return;el.innerHTML=\'<div class="t1">المحاضرات مش وصلت</div><div class="t2">The lectures did not load. Check the connection and try again.</div>\';var b=document.createElement("button");b.className="btn";b.textContent="حاول تاني · Retry";b.onclick=function(){location.reload()};el.appendChild(b)}'
  + 'function tick(){if(done)return;if(ready()){hide();return}if(Date.now()-t0>12000){askRetry();return}setTimeout(tick,50)}'
  + 'tick();window.addEventListener("load",function(){setTimeout(tick,80)});})();</' + 'script>';

function inject(res, req) {
  if (!res || !res.ok || req.mode !== "navigate") return Promise.resolve(res);
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return Promise.resolve(res);
  const h = res.headers;
  return res.text().then((html) => {
    let out = html;
    if (!out.includes("bootcss")) out = out.includes("</head>") ? out.replace("</head>", BOOT_CSS + "</head>") : BOOT_CSS + out;
    if (!out.includes('id="boot"')) {
      const bi = out.indexOf("<body");
      if (bi >= 0) { const gt = out.indexOf(">", bi) + 1; out = out.slice(0, gt) + BOOT_HTML + out.slice(gt); }
    }
    const add = (out.includes("figs2.js") ? "" : TAG) + BOOT_JS;
    out = out.includes("</body>") ? out.replace("</body>", add + "</body>") : out + add;
    if (!out.includes("hk-credit")) out = out.includes("</body>") ? out.replace("</body>", CREDIT + "</body>") : out + CREDIT;
    return new Response(out, { status: res.status, statusText: res.statusText, headers: h });
  });
}
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then((res) => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return inject(res, e.request);
  }).catch(() => caches.match(e.request).then((hit) => inject(hit, e.request)).then((r) => r || caches.match("./").then((h) => inject(h, e.request)))));
});
