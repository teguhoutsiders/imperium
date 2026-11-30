/* ==== Pengaturan › Urutan menu: ganti nama & ikon menu/submenu (Teguh 2026-12-01) ====
   Dimuat SEBELUM js/04 supaya nama & ikon asli (bahasa Inggris, sebelum diterjemahkan) tercatat.
   Disimpan di akun (dokumen "menulabels") + perangkat (imp-menulabels). Nama kustom tidak diterjemahkan
   (kelas .acn), "Kembalikan bawaan" memulihkan nama & ikon asli. Sidebar, menu bawah HP, judul halaman,
   dan header ikut berubah karena semuanya membaca teks .ni dan svg.ic yang sama. */
(function(){
  "use strict";
  var LS="imp-menulabels",ORIG={},map={},T=function(en,id){return document.documentElement.lang==="id"?id:en};
  function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function P(d){return '<path d="'+d+'"/>'}
  /* pustaka ikon garis 24×24 (stroke mengikuti warna menu) */
  var IC={
    home:P("M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"),grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    calendar:'<rect x="3" y="4" width="18" height="17" rx="2"/>'+P("M3 9h18M8 2v4M16 2v4"),check:P("m9 11 3 3 8-8")+P("M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"),
    clock:'<circle cx="12" cy="12" r="9"/>'+P("M12 7v5l3 2"),timer:'<circle cx="12" cy="13" r="8"/>'+P("M12 9v4l2 2M9 2h6"),
    briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/>'+P("M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"),star:P("m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"),
    wallet:P("M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5")+P("M16 14h2"),card:'<rect x="2.5" y="6" width="19" height="13" rx="2.5"/>'+P("M2.5 10.5h19M6.5 15h4"),
    bank:P("M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"),coin:'<circle cx="12" cy="12" r="9"/>'+P("M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5V8M12 16v1.5"),
    pie:P("M21 12A9 9 0 1 1 12 3v9z")+P("M15 3.5A9 9 0 0 1 20.5 9H15z"),chart:P("M3 3v18h18")+P("m7 15 4-4 3 3 5-6"),bars:P("M4 20V10M10 20V4M16 20v-7M22 20H2"),
    list:P("M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"),tag:P("M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z")+'<circle cx="7.5" cy="7.5" r="1.5"/>',
    down:P("M12 3v13M6 11l6 6 6-6M4 21h16"),book:P("M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z")+P("M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"),
    library:P("M4 4h4v16H4zM10 4h4v16h-4z")+P("m16.5 4.6 3.4-.9 3.1 15.3-3.4.9z"),folder:P("M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"),
    file:P("M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z")+P("M14 3v5h5M9 13h6M9 17h6"),pen:P("M12 20h9")+P("M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"),
    table:'<rect x="3" y="4" width="18" height="16" rx="2"/>'+P("M3 10h18M3 15h18M9 4v16"),sheet:'<rect x="3" y="3" width="18" height="18" rx="2"/>'+P("M3 9h18M3 15h18M9 3v18M15 3v18"),
    heart:P("M12 21s-7.5-4.6-9.5-9.3C1 7.9 3.5 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.5 0 6 3.4 4.5 7.2C19.5 16.4 12 21 12 21z"),user:'<circle cx="12" cy="8" r="4"/>'+P("M4 21a8 8 0 0 1 16 0"),
    users:'<circle cx="9" cy="8" r="3.5"/>'+P("M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"),target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    flag:P("M5 21V4M5 4h11l-2 4 2 4H5"),rocket:P("M12 15l-3-3c1-4 4-8 10-9-1 6-5 9-9 10z")+P("M9 12H5l2-4h4M12 15v4l4-2v-4M6 18c-1 1-1.5 2.5-1.5 2.5S6 20 7 19"),
    trophy:P("M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z")+P("M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"),cap:P("M2 9l10-5 10 5-10 5z")+P("M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6"),
    globe:'<circle cx="12" cy="12" r="9"/>'+P("M3 12h18M12 3c2.5 2.5 3.5 6 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-6-3.5-9S9.5 5.5 12 3z"),chat:P("M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-5.5A8 8 0 1 1 21 12z"),
    bell:P("M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"),bookmark:P("M6 3h12v18l-6-4-6 4z"),car:P("M5 17h14M3 13l2-6h14l2 6v5h-3M6 18H3v-5")+'<circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/>',
    store:P("M3 9 5 4h14l2 5M4 9v11h16V9M3 9h18c0 1.7-1.3 3-3 3s-3-1.3-3-3c0 1.7-1.3 3-3 3s-3-1.3-3-3c0 1.7-1.3 3-3 3S3 10.7 3 9zM10 20v-5h4v5"),leaf:P("M5 19c0-9 6-14 15-14 0 9-5 15-14 15M5 19l7-7"),
    fire:P("M12 21c-4 0-7-3-7-7 0-4 4-6 4-10 3 2 4 4 4 6 1-1 1.5-2 1.5-3 2.5 2 4.5 4.5 4.5 7 0 4-3 7-7 7z"),bolt:P("M13 2 4 14h7l-1 8 9-12h-7z"),gear:'<circle cx="12" cy="12" r="3"/>'+P("M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"),
    sliders:P("M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"),info:'<circle cx="12" cy="12" r="9"/>'+P("M12 11v5M12 7.5v.5"),music:P("M9 18V5l12-2v13")+'<circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    camera:P("M3 8a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z")+'<circle cx="12" cy="13" r="3.5"/>',crown:P("M3 7l4 5 5-7 5 7 4-5-2 12H5z"),shield:P("M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"),
    tool:P("M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"),truck:P("M3 6h11v10H3zM14 10h4l3 3v3h-7")+'<circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'
  };
  var EMO=["🏠","📅","✅","⏱️","💼","⭐","💰","💳","🏦","📊","📈","🧾","🏷️","📚","📁","📝","📋","❤️","🎯","🚀","🏆","🎓","🌏","💬","🔔","🚗","🛒","🌱","🔥","⚡","⚙️","👑","🛠️","🚚","💡","🐔"];
  function svgFor(v){if(!v)return null;if(v.indexOf("e:")===0)return '<text x="12" y="17.5" text-anchor="middle" font-size="17" stroke="none" fill="currentColor">'+esc(v.slice(2))+"</text>";return IC[v]||null}
  function el(key){var p=key.split(":"),k=p.slice(1).join(":");
    if(p[0]==="g"){var g=document.querySelector('.nav .ngrp[data-ng="'+k+'"]');return g&&g.querySelector(".ng-btn")}
    return document.querySelector('.nav a[data-tab="'+k+'"]')}
  /* catat nama & ikon asli (bahasa Inggris) sebelum js/04 menerjemahkan */
  document.querySelectorAll(".nav a[data-tab], .nav .ng-btn").forEach(function(e){
    var key=e.classList.contains("ng-btn")?"g:"+e.closest(".ngrp").dataset.ng:"t:"+e.dataset.tab,ni=e.querySelector(".ni"),ic=e.querySelector("svg.ic");
    ORIG[key]={n:ni?ni.textContent:"",s:ni?ni.getAttribute("data-s"):null,ic:ic?ic.innerHTML:""}});
  function apply(){
    Object.keys(ORIG).forEach(function(key){var e=el(key);if(!e)return;var ni=e.querySelector(".ni"),ic=e.querySelector("svg.ic"),m=map[key]||{},o=ORIG[key];
      if(ni){if(m.n){ni.classList.add("acn","ml-c");if(ni.textContent!==m.n)ni.textContent=m.n;if(ni.getAttribute("data-s")!==m.n)ni.setAttribute("data-s",m.n)}
        else if(ni.classList.contains("ml-c")){ni.classList.remove("acn","ml-c");ni.textContent=o.n;if(o.s==null)ni.removeAttribute("data-s");else ni.setAttribute("data-s",o.s)}}
      if(ic){var want=svgFor(m.ic)||o.ic;if(ic.innerHTML!==want)ic.innerHTML=want}});
    var h=(location.hash||"#overview").slice(1),a=document.querySelector('.nav a[data-tab="'+h+'"] .ni'),vt=document.getElementById("view-title");
    if(a&&vt&&h!=="english"&&h!=="ielts"&&vt.textContent!==a.textContent)vt.textContent=a.textContent;
    if(window.IMP_MENU_RENDER)window.IMP_MENU_RENDER()}
  function load(o){map=o&&o.map&&typeof o.map==="object"?o.map:{}}
  try{var a=JSON.parse(localStorage.getItem(LS)||"null"),c=JSON.parse(localStorage.getItem("imp-cache-v1")||"null"),b=c&&c.menulabels,w=(a&&b)?((+b.t||0)>(+a.t||0)?b:a):(a||b);load(w)}catch(_){}
  var lastT=0;
  window.IMP_ML_SYNC=function(doc){if(!doc||(+doc.t||0)<=lastT)return;lastT=+doc.t||0;load(doc);try{localStorage.setItem(LS,JSON.stringify(doc))}catch(_){}apply()};
  function persist(){var o={kind:"menulabels",map:map,t:Date.now()};lastT=o.t;try{localStorage.setItem(LS,JSON.stringify(o))}catch(_){}if(window.IMP_DOC_SAVE)window.IMP_DOC_SAVE("menulabels",o);apply()}
  /* ---------- editor di kartu Urutan menu ---------- */
  var edKey=null,edIc="";
  function name(key){var e=el(key),ni=e&&e.querySelector(".ni");return ni?ni.textContent.trim():""}
  function openEd(key,btn){closeEd();edKey=key;edIc=(map[key]||{}).ic||"";
    var box=document.createElement("div");box.className="ml-ed";box.id="ml-ed";
    box.innerHTML='<div class="ml-h"><b>'+T("Edit menu","Ubah menu")+'</b><button type="button" class="ml-x" data-ml="close" aria-label="'+T("Close","Tutup")+'">×</button></div>'
      +'<label class="ml-lb">'+T("Name","Nama")+'<input id="ml-name" maxlength="28" value="'+esc(name(key))+'" placeholder="'+esc(ORIG[key].n)+'"></label>'
      +'<div class="ml-lb">'+T("Icon","Ikon")+'</div><div class="ml-grid" role="listbox">'
      +'<button type="button" class="ml-i'+(edIc?"":" on")+'" data-mli="" title="'+T("Default","Bawaan")+'"><svg viewBox="0 0 24 24">'+ORIG[key].ic+'</svg></button>'
      +Object.keys(IC).map(function(k){return '<button type="button" class="ml-i'+(edIc===k?" on":"")+'" data-mli="'+k+'" title="'+k+'"><svg viewBox="0 0 24 24">'+IC[k]+"</svg></button>"}).join("")
      +EMO.map(function(e){var v="e:"+e;return '<button type="button" class="ml-i ml-emo'+(edIc===v?" on":"")+'" data-mli="'+esc(v)+'">'+e+"</button>"}).join("")+"</div>"
      +'<div class="ml-act"><button type="button" class="ghost" data-ml="reset">'+T("Restore default","Kembalikan bawaan")+'</button><button type="button" class="primary" data-ml="save">'+T("Save","Simpan")+"</button></div>";
    var row=btn.closest(".mo2-it");(btn.closest(".mo2-chip")?btn.closest(".mo2-sub"):row.querySelector(".mo2-head")).insertAdjacentElement("afterend",box);
    var inp=box.querySelector("#ml-name");inp.focus();inp.select()}
  function closeEd(){var b=document.getElementById("ml-ed");if(b)b.remove();edKey=null}
  document.addEventListener("click",function(e){
    var ed=e.target.closest("[data-mo-edit]");if(ed){e.preventDefault();if(edKey===ed.dataset.moEdit){closeEd();return}openEd(ed.dataset.moEdit,ed);return}
    var box=e.target.closest("#ml-ed");if(!box)return;
    var ic=e.target.closest("[data-mli]");if(ic){edIc=ic.dataset.mli;box.querySelectorAll(".ml-i").forEach(function(b){b.classList.toggle("on",b===ic)});return}
    var a=e.target.closest("[data-ml]");if(!a)return;var k=edKey;
    if(a.dataset.ml==="close"){closeEd();return}
    if(a.dataset.ml==="reset"){delete map[k];closeEd();persist();return}
    if(a.dataset.ml==="save"){var n=box.querySelector("#ml-name").value.trim().slice(0,28),m={};
      if(n&&n!==ORIG[k].n&&!(window.I18N&&I18N.t(ORIG[k].n)===n))m.n=n;if(edIc)m.ic=edIc;
      if(Object.keys(m).length)map[k]=m;else delete map[k];closeEd();persist()}});
  document.addEventListener("keydown",function(e){if(!edKey)return;if(e.key==="Escape")closeEd();else if(e.key==="Enter"&&e.target.id==="ml-name"){e.preventDefault();var s=document.querySelector('#ml-ed [data-ml="save"]');if(s)s.click()}});
  window.IMP_ML_KEYS=function(){return map};
  apply();
})();
