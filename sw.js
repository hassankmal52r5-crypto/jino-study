const CACHE = "jinostudy-v43";
const ASSETS = ["./", "index.html", "manifest.webmanifest", "figs.js", "extra.js", "figs2.js", "figs3_np.js", "figs3_photo.js", "figs3_tech.js", "jino-more.js", "icon-192.svg", "icon-512.svg", "icon-maskable-512.svg", "icon-quiz-192.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map(a=>new Request(a,{cache:"reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k.startsWith("jinostudy-")).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// inject the extra.js loader into served HTML (no index.html edit needed)
const CREDIT = '<div id="hk-credit" style="position:fixed;bottom:3px;left:0;right:0;text-align:center;font-size:10px;font-family:system-ui,sans-serif;opacity:.45;pointer-events:none;z-index:99999;direction:ltr;line-height:1.4">Designed by R.t:Hassan kmal</div>';
const TAG = '<script src="figs2.js" defer></' + 'script><script src="figs3_np.js" defer></' + 'script><script src="figs3_photo.js" defer></' + 'script><script src="figs3_tech.js" defer></' + 'script><script src="extra.js" defer></' + 'script><script src="jino-more.js" defer></' + 'script>';
function inject(res, req) {
  if (!res || !res.ok || req.mode !== "navigate") return Promise.resolve(res);
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return Promise.resolve(res);
  const h = res.headers;
  return res.text().then((html) => {
    const out = html.includes("figs2.js") ? html : (html.includes("</body>") ? html.replace("</body>", TAG + "</body>") : html + TAG);
    const out2 = out.includes("hk-credit") ? out : (out.includes("</body>") ? out.replace("</body>", CREDIT + "</body>") : out + CREDIT);
    return new Response(out2, { status: res.status, statusText: res.statusText, headers: h });
  });
}
// network first (fresh content when online), cache fallback (works offline)
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then((res) => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return inject(res, e.request);
  }).catch(() => caches.match(e.request).then((hit) => inject(hit, e.request)).then((r) => r || caches.match("./").then((h) => inject(h, e.request)))));
});
