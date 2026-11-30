/* ==== Ringkasan: kartu bisa diubah ukurannya + pilih isi (Teguh 2026-12-01) ====
   Laptop (≥1000px): Ringkasan jadi papan 12 kolom × 24 baris yang mengisi layar. Arahkan mouse ke tepi atau sudut
   kartu lalu seret (atas, bawah, kiri, kanan, dan 4 sudut), seperti mengubah ukuran gambar di Excel; ukuran
   mengunci ke kotak papan. Pengaturan › Isi Ringkasan: centang kartu yang ditampilkan + kembalikan tata letak bawaan.
   Disimpan di akun (dokumen "ovlayout") + perangkat. */
(function(){
  "use strict";
  var LS="imp-ovlayout",COLS=12,ROWS=24,GAP=12,T=function(en,id){return document.documentElement.lang==="id"?id:en};
  var CARDS=[["today","Today","Hari ini"],["proj","Projects","Proyek"],["fin","Finance","Keuangan"],["ren","Lead time","Lead time"],["links","Links","Tautan"]];
  var DEF={today:{c:1,w:4,r:1,h:12},proj:{c:5,w:4,r:1,h:12},links:{c:9,w:4,r:1,h:24},fin:{c:1,w:4,r:13,h:12},ren:{c:5,w:4,r:13,h:12}};
  function clone(o){return JSON.parse(JSON.stringify(o))}
  function load(){var a=null,b=null;try{a=JSON.parse(localStorage.getItem(LS)||"null")}catch(_){}try{var c=JSON.parse(localStorage.getItem("imp-cache-v1")||"null");b=c&&c.ovlayout}catch(_){}
    var w=(a&&b)?((+b.t||0)>(+a.t||0)?b:a):(a||b);var o={pos:clone(DEF),hide:[],t:0};if(w){if(w.pos)Object.keys(DEF).forEach(function(k){if(w.pos[k])o.pos[k]=w.pos[k]});o.hide=Array.isArray(w.hide)?w.hide:[];o.t=+w.t||0}return o}
  var L=load();
  function persist(){L.t=Date.now();var d={kind:"ovlayout",pos:L.pos,hide:L.hide,t:L.t};try{localStorage.setItem(LS,JSON.stringify(d))}catch(_){}if(window.IMP_DOC_SAVE)window.IMP_DOC_SAVE("ovlayout",d)}
  window.IMP_OVL_SYNC=function(doc){if(!doc||(+doc.t||0)<=L.t)return;L=load();var o=load();if(doc.pos)Object.keys(DEF).forEach(function(k){if(doc.pos[k])o.pos[k]=doc.pos[k]});o.hide=doc.hide||[];o.t=+doc.t;L=o;try{localStorage.setItem(LS,JSON.stringify(doc))}catch(_){}apply();renderCard()};
  var MQ=matchMedia("(min-width:1000px)");
  function ov(){return document.getElementById("ov")}
  function rowsNeeded(){var m=ROWS;Object.keys(L.pos).forEach(function(k){if(L.hide.indexOf(k)<0)m=Math.max(m,L.pos[k].r+L.pos[k].h-1)});return m}
  function setI(el,p,v){el.style.setProperty(p,v,"important")}
  function apply(){var g=ov();if(!g)return;
    g.querySelectorAll(":scope>.ovc[data-a]").forEach(function(c){var k=c.dataset.a,hid=L.hide.indexOf(k)>=0;c.hidden=hid;c.classList.toggle("ovl-hidden",hid)});
    if(!MQ.matches){["grid-template-columns","grid-template-rows","grid-template-areas","height"].forEach(function(p){g.style.removeProperty(p)});
      g.querySelectorAll(":scope>.ovc").forEach(function(c){["grid-column","grid-row","height","min-height","max-height"].forEach(function(p){c.style.removeProperty(p)})});g.classList.remove("ovl-free");return}
    g.classList.add("ovl-free");var rows=rowsNeeded();
    setI(g,"grid-template-columns","repeat("+COLS+",minmax(0,1fr))");setI(g,"grid-template-areas","none");setI(g,"gap",GAP+"px");
    setI(g,"grid-template-rows","repeat("+rows+",minmax(0,1fr))");
    if(rows>ROWS){var base=g.parentElement.getBoundingClientRect().height||600;setI(g,"height",Math.round(base*rows/ROWS)+"px")}else g.style.removeProperty("height");
    g.querySelectorAll(":scope>.ovc[data-a]").forEach(function(c){var p=L.pos[c.dataset.a];if(!p)return;
      setI(c,"grid-column",p.c+" / span "+p.w);setI(c,"grid-row",p.r+" / span "+p.h);setI(c,"height","auto");setI(c,"min-height","0");setI(c,"max-height","none");setI(c,"order","0");
      if(!c.querySelector(":scope>.ovl-h")){["n","s","e","w","ne","nw","se","sw"].forEach(function(d){var h=document.createElement("span");h.className="ovl-h ovl-"+d;h.dataset.ovlh=d;h.setAttribute("aria-hidden","true");c.appendChild(h)})}})}
  /* ---------- seret tepi/sudut ---------- */
  var drag=null;
  function cell(g){var r=g.getBoundingClientRect(),rows=rowsNeeded();return {r:r,cw:(r.width-GAP*(COLS-1))/COLS,rh:(r.height-GAP*(rows-1))/rows}}
  document.addEventListener("pointerdown",function(e){var h=e.target.closest&&e.target.closest("[data-ovlh]");if(!h||e.button>0)return;var c=h.closest(".ovc[data-a]"),g=ov();if(!c||!g)return;
    e.preventDefault();e.stopPropagation();drag={k:c.dataset.a,d:h.dataset.ovlh,p0:clone(L.pos[c.dataset.a]),x0:e.clientX,y0:e.clientY,m:cell(g),c:c,id:e.pointerId};
    try{h.setPointerCapture(e.pointerId)}catch(_){}document.documentElement.classList.add("ovl-drag");c.classList.add("ovl-act")},true);
  document.addEventListener("pointermove",function(e){if(!drag||e.pointerId!==drag.id)return;var d=drag.d,p=clone(drag.p0),m=drag.m,dc=Math.round((e.clientX-drag.x0)/(m.cw+GAP)),dr=Math.round((e.clientY-drag.y0)/(m.rh+GAP));
    if(d.indexOf("e")>=0)p.w=Math.max(2,Math.min(COLS-p.c+1,drag.p0.w+dc));
    if(d.indexOf("w")>=0){var nc=Math.max(1,Math.min(drag.p0.c+drag.p0.w-2,drag.p0.c+dc));p.w=drag.p0.w+(drag.p0.c-nc);p.c=nc}
    if(d.indexOf("s")>=0)p.h=Math.max(3,Math.min(60,drag.p0.h+dr));
    if(d.indexOf("n")>=0){var nr=Math.max(1,Math.min(drag.p0.r+drag.p0.h-3,drag.p0.r+dr));p.h=drag.p0.h+(drag.p0.r-nr);p.r=nr}
    var cur=L.pos[drag.k];if(cur.c!==p.c||cur.w!==p.w||cur.r!==p.r||cur.h!==p.h){L.pos[drag.k]=p;apply()}
    drag.c.setAttribute("data-ovl-size",p.w+" × "+p.h)});
  function end(e){if(!drag||(e&&e.pointerId!==drag.id))return;var d=drag;drag=null;document.documentElement.classList.remove("ovl-drag");d.c.classList.remove("ovl-act");d.c.removeAttribute("data-ovl-size");
    if(JSON.stringify(d.p0)!==JSON.stringify(L.pos[d.k]))persist()}
  document.addEventListener("pointerup",end,true);document.addEventListener("pointercancel",end,true);
  /* ---------- Pengaturan › Isi Ringkasan ---------- */
  function renderCard(){var b=document.getElementById("ovl-opts");if(!b)return;
    b.innerHTML=CARDS.map(function(x){var on=L.hide.indexOf(x[0])<0;return '<label class="ovl-opt"><input type="checkbox" data-ovlk="'+x[0]+'"'+(on?" checked":"")+'><span>'+T(x[1],x[2])+"</span></label>"}).join("")}
  function build(){var host=document.getElementById("tab-pengaturan");if(!host||document.getElementById("ovl-card"))return;
    var c=document.createElement("div");c.className="setcard";c.id="ovl-card";
    c.innerHTML='<h3 class="set-h">'+T("Overview content","Isi Ringkasan")+'</h3><p class="hint">'+T("Tick the cards shown on Overview. On a laptop, drag any edge or corner of a card on Overview to resize it.","Centang kartu yang tampil di Ringkasan. Di laptop, seret tepi atau sudut kartu di Ringkasan untuk mengubah ukurannya (atas, bawah, kiri, kanan, sudut).")+'</p>'
      +'<div class="ovl-opts" id="ovl-opts"></div><div class="actions"><button type="button" class="ghost" data-ovl-reset>'+T("Reset layout","Kembalikan tata letak bawaan")+"</button></div>";
    var mc=document.getElementById("menu-card");host.insertBefore(c,mc?mc.nextSibling:host.querySelector("footer"));renderCard();
    c.addEventListener("change",function(e){var x=e.target.closest("[data-ovlk]");if(!x)return;var k=x.dataset.ovlk;L.hide=L.hide.filter(function(v){return v!==k});if(!x.checked)L.hide.push(k);
      if(L.hide.length>=CARDS.length){L.hide=L.hide.filter(function(v){return v!==k});x.checked=true;return}persist();apply()});
    c.addEventListener("click",function(e){if(e.target.closest("[data-ovl-reset]")){L.pos=clone(DEF);L.hide=[];persist();apply();renderCard()}})}
  addEventListener("imp-lang",function(){var c=document.getElementById("ovl-card");if(c){c.remove();build()}});
  addEventListener("hashchange",function(){if((location.hash||"")==="#pengaturan")build();setTimeout(apply,30)});
  MQ.addEventListener("change",apply);addEventListener("resize",function(){if(rowsNeeded()>ROWS)apply()});
  function start(){build();var g=ov();if(g)new MutationObserver(function(){if(!drag)apply()}).observe(g,{childList:true});apply()}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
