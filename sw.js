/* Imperium service worker v130: bisa dibuka OFFLINE.
   - Saat dipasang: semua file aplikasi (index, js/, css/, ikon) + pustaka CDN + font disimpan di perangkat.
   - Same-origin: jaringan dulu (maks 4 dtk), jika gagal/offline pakai salinan tersimpan.
   - CDN dan font: salinan tersimpan dulu, jaringan hanya bila belum ada.
   - Data catatan TIDAK disimpan di sini (ada di penyimpanan perangkat + Supabase via imp-shim.js). */
const C="imperium-shell-v130";
const LOCAL=["./","index.html","imp-shim.js","manifest.webmanifest","favicon-v2.png","icon-180-v2.png","icon-192-v2.png","icon-512-v2.png","icon-512-maskable-v2.png"];
const CDN=[
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2",
  "https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js",
  "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"
];
const FONTCSS=[
  "https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@500;700;800&display=swap",
  "https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&display=swap"
];
const CDN_HOSTS=["cdn.jsdelivr.net","cdnjs.cloudflare.com","fonts.googleapis.com","fonts.gstatic.com"];

/* Pustaka CDN disimpan sebagai respons CORS (bukan opaque): imp-shim.js memuat Supabase dengan crossorigin="anonymous",
   dan respons opaque ditolak untuk permintaan semacam itu ("Pustaka Supabase tidak termuat"). */
async function simpan(c,url,opt){
  for(const o of (opt?[undefined,opt]:[undefined])){
    try{const r=await fetch(new Request(url,o));if(r&&(r.ok||r.type==="opaque")){await c.put(url,r.clone());return r}}catch(_){}
  }
  return null}

self.addEventListener("install",e=>{e.waitUntil((async()=>{
  const c=await caches.open(C);
  /* daftar js/css diambil dari index.html supaya selalu sama dengan yang dipakai halaman */
  let aset=[];
  try{const t=await (await fetch("index.html",{cache:"no-cache"})).text();
    aset=[...t.matchAll(/(?:src|href)="((?:js|css)\/[^"]+)"/g)].map(m=>m[1])}catch(_){}
  await Promise.all([...LOCAL,...aset].map(u=>simpan(c,u)));
  await Promise.all(CDN.map(u=>simpan(c,u,{mode:"no-cors"})));
  /* font: simpan CSS-nya lalu berkas font (woff2) yang disebut di dalamnya */
  await Promise.all(FONTCSS.map(async u=>{
    const r=await simpan(c,u);if(!r)return;
    try{const css=await r.clone().text();
      const fs=[...new Set([...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com[^)]+)\)/g)].map(m=>m[1]))];
      await Promise.all(fs.map(f=>simpan(c,f,{mode:"no-cors"})))}catch(_){}
  }));
  await self.skipWaiting();
})())});

self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("imperium-shell-")&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});

function jaringanLalu(req,ms){
  return new Promise((ok,gagal)=>{
    const t=setTimeout(()=>gagal(new Error("timeout")),ms);
    fetch(req).then(r=>{clearTimeout(t);ok(r)},e=>{clearTimeout(t);gagal(e)});
  });
}

self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  const u=new URL(req.url);
  if(u.origin===location.origin){
    e.respondWith((async()=>{
      const c=await caches.open(C);
      try{
        const r=await jaringanLalu(req,navigator.onLine===false?1:4000);
        if(r.ok){c.put(req,r.clone())}
        return r;
      }catch(_){
        const hit=await c.match(req)||await c.match(req,{ignoreSearch:true});
        if(hit)return hit;
        if(req.mode==="navigate"){const idx=await c.match("index.html")||await c.match("./");if(idx)return idx}
        return Response.error();
      }
    })());
    return;
  }
  if(CDN_HOSTS.includes(u.hostname)){
    e.respondWith((async()=>{
      const c=await caches.open(C);
      const hit=await c.match(req);
      if(hit&&!(hit.type==="opaque"&&req.mode==="cors"))return hit;
      try{const r=await fetch(req);if(r&&(r.ok||r.type==="opaque"))c.put(req,r.clone());return r}
      catch(err){if(hit&&hit.type!=="opaque")return hit}
      try{return await fetch(req)}
      catch(err){return Response.error()}
    })());
  }
});
