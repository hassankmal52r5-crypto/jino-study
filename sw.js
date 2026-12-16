/* Jino Study service worker - the app opens offline, cold, with no online-first step.

   Why this version exists: the old worker precached a fixed list with addAll(), which is all or
   nothing - one failed file (and there are nine figure files, several of them megabytes) killed
   the whole install, so a flaky connection left the app with no offline copy at all. It also
   precached the figure scripts under their plain names while the page asks for them with a ?v=
   suffix, so those cached bytes never answered a real request. Offline, the lectures then failed
   to arrive and the boot screen showed "المحاضرات مش وصلت" with a Retry button - the "open it
   online first" the user was seeing.

   How it works now:
   - install() caches every file the page will ask for, each on its own, so one miss costs one file
     and never the install.
   - The new worker only takes over once the new cache is filled (skipWaiting), and activate()
     deletes this app's older caches only, and only when the new cache really holds the shell.
   - fetch() is cache first for our own files, with a quiet background refresh, so a cold start
     renders from cache with no connection. A new build still lands: BUILD names the cache, so a
     deploy installs a new worker, which fills a new cache and reloads the page once when it takes
     control.
   - Cache lookups fall back to the same path with the query string ignored, so a file cached
     under one ?v= is still served when the page asks for another.
*/
const BUILD = "2026-12-16T0930";
const CACHE = "jinostudy-" + BUILD;
const PREFIX = "jinostudy-";

/* the page itself and what index.html loads directly */
const CORE = [
  "index.html",
  "./",
  "manifest.webmanifest",
  "figs.js",
  "back.js",
  "three.min.js",
  "icon-192.svg",
  "icon-512.svg",
  "icon-maskable-512.svg",
  "icon-quiz-192.png"
];

/* the extra scripts this worker injects into the served page (V must match TAG below) */
const V = "?v=44";
const INJECTED = [
  "figs2.js", "figs3_np.js", "figs3_photo.js", "figs3_tech.js",
  "extra.js", "jino-more.js", "jino-bio5.js", "jino-ct5.js"
];

/* ---- helpers ---------------------------------------------------------------- */

function keep(cache, url) {
  return fetch(new Request(url, { cache: "reload" })).then(function (r) {
    if (r && r.ok) return cache.put(url, r).catch(function () {});
    return null;
  }).catch(function () { return null; });
}

function pool(items, fn) {
  var i = 0;
  function run() {
    if (i >= items.length) return Promise.resolve();
    var item = items[i++];
    return Promise.resolve(fn(item)).catch(function () {}).then(run);
  }
  var lanes = [];
  for (var n = 0; n < Math.min(6, items.length); n++) lanes.push(run());
  return Promise.all(lanes);
}

async function fill(cache) {
  var urls = CORE.slice();
  for (var k = 0; k < INJECTED.length; k++) urls.push(INJECTED[k] + V);

  /* the shell, fetched past the CDN so a new deploy is what gets cached */
  try {
    var r = await fetch("index.html?b=" + BUILD, { cache: "no-store" });
    if (r && r.ok) {
      var html = await r.text();
      var page = new Response(html, { headers: r.headers });
      await cache.put("index.html", page.clone()).catch(function () {});
      await cache.put("./", page).catch(function () {});
      var re = /<(?:script|link)[^>]*(?:src|href)=["']([^"'#]+)["']/gi, m;
      while ((m = re.exec(html))) {
        var u = m[1];
        if (/^https?:|^\/\//.test(u)) continue;
        urls.push(u);
      }
    }
  } catch (e) {}

  var seen = {}, list = [];
  for (var i = 0; i < urls.length; i++) {
    if (!seen[urls[i]]) { seen[urls[i]] = 1; list.push(urls[i]); }
  }
  await pool(list, function (u) { return keep(cache, u); });
}

/* current cache first, then any other cache of this app */
async function lookup(key) {
  try {
    var cur = await caches.open(CACHE);
    var hit = await cur.match(key);
    if (hit) return hit;
    hit = await cur.match(key, { ignoreSearch: true });
    if (hit) return hit;
  } catch (e) {}
  try {
    var keys = await caches.keys();
    for (var i = 0; i < keys.length; i++) {
      if (keys[i] === CACHE || keys[i].indexOf(PREFIX) !== 0) continue;
      var c = await caches.open(keys[i]);
      var h = await c.match(key);
      if (!h) h = await c.match(key, { ignoreSearch: true });
      if (h) return h;
    }
  } catch (e) {}
  return null;
}

function refresh(req) {
  fetch(req.url, { cache: "no-cache" }).then(function (r) {
    if (!r || !r.ok) return;
    caches.open(CACHE).then(function (c) { c.put(req, r.clone()).catch(function () {}); }).catch(function () {});
  }).catch(function () {});
}

/* ---- lifecycle -------------------------------------------------------------- */

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return fill(c);
  }).catch(function () {}).then(function () {
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (err) {}
    return self.skipWaiting();
  }).catch(function () {}));
});

self.addEventListener("activate", function (e) {
  e.waitUntil((async function () {
    try {
      var c = await caches.open(CACHE);
      var shell = await c.match("index.html");
      /* never drop the last good cache for an empty one */
      if (shell) {
        var keys = await caches.keys();
        var mine = keys.filter(function (k) { return k !== CACHE && k.indexOf(PREFIX) === 0; });
        await Promise.all(mine.map(function (k) { return caches.delete(k); }));
      }
    } catch (err) {}
    try { await self.clients.claim(); } catch (err) {}
  })());
});

/* ---- fetch ------------------------------------------------------------------ */

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    e.respondWith((async function () {
      var hit = await lookup("index.html");
      if (hit) {
        fetch("index.html?b=" + BUILD, { cache: "no-store" }).then(function (r) {
          if (!r || !r.ok) return;
          caches.open(CACHE).then(function (c) {
            var copy = r.clone();
            c.put("index.html", copy).catch(function () {});
            c.put("./", r).catch(function () {});
          }).catch(function () {});
        }).catch(function () {});
        return inject(hit, req);
      }
      try {
        var res = await fetch(req);
        if (res && res.ok) {
          var c = await caches.open(CACHE);
          c.put("index.html", res.clone()).catch(function () {});
        }
        return inject(res, req);
      } catch (err) {
        var shell = await lookup("./");
        return shell ? inject(shell, req) : Response.error();
      }
    })());
    return;
  }

  e.respondWith((async function () {
    var hit = await lookup(req);
    if (hit) {
      if (/\.(?:js|css|json|webmanifest)$/i.test(url.pathname)) refresh(req);
      return hit;
    }
    try {
      var res = await fetch(req);
      if (res && res.ok) {
        var c = await caches.open(CACHE);
        c.put(req, res.clone()).catch(function () {});
      }
      return res;
    } catch (err) {
      var shell = await lookup("index.html");
      return shell || Response.error();
    }
  })());
});

/* ---- served-page decoration: loading screen, content chunks, credit line ------ */

const CREDIT = '<div id="hk-credit" style="position:fixed;bottom:3px;left:0;right:0;text-align:center;font-size:10px;font-family:system-ui,sans-serif;opacity:.45;pointer-events:none;z-index:99999;direction:ltr;line-height:1.4">Designed by R.t:Hassan kmal</div>';
const TAG = '<script src="figs2.js' + V + '" defer></' + 'script><script src="figs3_np.js' + V + '" defer></' + 'script><script src="figs3_photo.js' + V + '" defer></' + 'script><script src="figs3_tech.js' + V + '" defer></' + 'script><script src="extra.js' + V + '" defer></' + 'script><script src="jino-more.js' + V + '" defer></' + 'script><script src="jino-bio5.js' + V + '" defer></' + 'script><script src="jino-ct5.js' + V + '" defer></' + 'script>';
const BOOT_CSS = '<style id="bootcss">#boot{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:16px;background:#f5f3ff;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#4c1d95}#boot .sp{width:38px;height:38px;border-radius:50%;border:4px solid #ddd6fe;border-top-color:#6d28d9;animation:bsp 900ms linear infinite}@keyframes bsp{to{transform:rotate(360deg)}}#boot .t1{font-size:17px;font-weight:800}#boot .t2{font-size:12.5px;color:#6b7280}#boot .btn{margin-top:6px;padding:10px 18px;border-radius:999px;border:0;background:#6d28d9;color:#fff;font-size:14px;font-weight:700}#boot.hide{display:none}</style>';
const BOOT_HTML = '<div id="boot"><div class="sp"></div><div class="t1">بنجهّز المحاضرات…</div><div class="t2">Loading your lectures</div></div>';
const BOOT_JS = '<script>(function(){var el=document.getElementById("boot"),t0=Date.now(),done=false,slow=false;'
  + 'function ready(){try{return typeof SUBJECTS!=="undefined"&&SUBJECTS.ct&&SUBJECTS.ct.titles.length>=5&&SUBJECTS.bio&&SUBJECTS.bio.titles.length>=4&&!!SUBJECTS.mri&&!!DATA.ct4&&!!DATA.bio4&&!!DATA.mri1}catch(e){return false}}'
  + 'function hide(){if(done)return;done=true;if(el)el.className="hide";try{if(typeof render==="function"&&!cur)render()}catch(e){}}'
  + 'function askRetry(){if(done||slow)return;slow=true;if(!el)return;el.innerHTML=\'<div class="t1">المحاضرات مش وصلت</div><div class="t2">The lectures did not load. Check the connection and try again.</div>\';var b=document.createElement("button");b.className="btn";b.textContent="حاول تاني · Retry";b.onclick=function(){location.reload()};el.appendChild(b)}'
  + 'function tick(){if(done)return;if(ready()){hide();return}if(Date.now()-t0>20000){askRetry();return}setTimeout(tick,50)}'
  + 'tick();window.addEventListener("load",function(){setTimeout(tick,80)});'
  /* the lectures live in the cache, so a cold offline open must never be told to go online */
  + 'if("caches" in window){caches.keys().then(function(ks){if(!ks.length)return;'
  + 'var t2=el&&el.querySelector?el.querySelector(".t2"):null;if(t2&&!done)t2.textContent="Loading your lectures from the offline copy";}).catch(function(){})}'
  + '})();</' + 'script>';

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
