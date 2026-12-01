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
  /* kartu tambahan dari menu lain (dicentang di Pengaturan › Isi Ringkasan) */
  var IC={aset:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',akun:'<rect x="2.5" y="6" width="19" height="13" rx="2.5"/><path d="M2.5 10.5h19M6.5 15h4"/>',hutang:'<path d="M12 3v13M6 11l6 6 6-6M4 21h16"/>',
    record:'<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',tugas:'<path d="m9 11 3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    dreams:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',notes:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    files:'<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',english:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    career:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>'};
  var EXTRA=[["aset","Assets","Aset"],["akun","Accounts","Account"],["hutang","Liabilities","Liabilities"],["record","Records","Record"],["tugas","Tasks","Tugas"],["dreams","Dreams","Impian"],["notes","Notes","Catatan"],["files","Files","Berkas"],["english","English Academy","English Academy"],["career","Career","Karier"]];
  function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function navName(tab,fb){var a=document.querySelector('.nav a[data-tab="'+tab+'"] .ni');return a?a.textContent.trim():fb}
  function kpi(k,v){return '<div class="kpi"><div class="k">'+k+'</div><div class="v">'+v+"</div></div>"}
  function row(t,m,right){return '<div class="ov-row"><div class="grow"><div class="ttl">'+t+'</div>'+(m?'<div class="meta">'+m+"</div>":"")+"</div>"+(right||"")+"</div>"}
  function empty(t){return '<p class="hint">'+t+"</p>"}
  function body(k){var A=window.IMP_OV_API;if(!A)return empty("…");var rp=A.rp,f,list;
    if(k==="aset"){list=A.byKind("fin").filter(function(x){return x.type==="aset"});var tot=list.reduce(function(s,x){return s+(+x.amount||0)},0);
      return '<div class="kpis">'+kpi(T("Total assets","Total aset"),'<span class="pos">'+rp(tot)+"</span>")+kpi(T("Items","Jumlah"),list.length)+"</div>"+list.slice().sort(function(a,b){return (+b.amount||0)-(+a.amount||0)}).slice(0,6).map(function(x){return row(esc(x.name),esc(x.group||""),'<span class="mono pos" style="font-weight:600">'+rp(x.amount)+"</span>")}).join("")}
    if(k==="akun"){list=A.byKind("acct");var bs=list.map(function(a){return [a,A.acctBal(a)]}),t2=bs.reduce(function(s,x){return s+x[1]},0);
      return '<div class="kpis">'+kpi(T("Total balance","Total saldo"),'<span class="'+(t2<0?"neg":"pos")+'">'+rp(t2)+"</span>")+kpi("Account",list.length)+"</div>"+bs.sort(function(a,b){return b[1]-a[1]}).map(function(x){return row(esc(x[0].name),"",'<span class="mono '+(x[1]<0?"neg":"pos")+'" style="font-weight:600">'+rp(x[1])+"</span>")}).join("")||empty(T("No accounts yet.","Belum ada account."))}
    if(k==="hutang"){list=A.byKind("fin").filter(function(x){return x.type==="liabilitas"});var rest=list.reduce(function(s,l){return s+A.liabRest(l)},0);
      return '<div class="kpis">'+kpi(T("Remaining","Sisa hutang"),'<span class="neg">−'+rp(rest)+"</span>")+kpi(T("Items","Jumlah"),list.length)+"</div>"+list.map(function(l){return row(esc(l.name),l.ltype==="recurring"?T("Recurring","Rutin"):"",'<span class="mono neg" style="font-weight:600">'+(l.ltype==="recurring"?rp(l.installment)+"/bln":rp(A.liabRest(l)))+"</span>")}).join("")||empty(T("No liabilities.","Tidak ada hutang."))}
    if(k==="record"){list=A.byKind("fin").filter(A.isTx).sort(function(a,b){return (b.date||"").localeCompare(a.date||"")||(b.created||0)-(a.created||0)}).slice(0,6);
      return list.map(function(x){var inn=A.txDir(x)==="in";return row(esc(x.name||"—"),esc(A.fmtDate(x.date)),'<span class="mono '+(inn?"pos":"neg")+'" style="font-weight:600">'+(inn?"+":"−")+rp(x.amount).replace("Rp ","Rp ")+"</span>")}).join("")||empty(T("No records yet.","Belum ada record."))}
    if(k==="tugas"){list=A.byKind("task").filter(function(x){return !x.done&&(!x.rep||x.rep==="none")}).sort(function(a,b){return (a.due||"9").localeCompare(b.due||"9")});
      return list.slice(0,6).map(function(x){var d=x.due?A.daysLeft(x.due):null;return row(esc(x.title),x.due?esc(A.fmtDate(x.due)):T("No due date","Tanpa tenggat"),d==null?"":'<span class="mono '+(d<0?"neg":d<=2?"t-warn":"")+'" style="font-weight:600;white-space:nowrap">'+(d<0?Math.abs(d)+T("d late"," hr telat"):d===0?T("Today","Hari ini"):d+T("d"," hr"))+"</span>")}).join("")||empty(T("No open tasks.","Tidak ada tugas terbuka."))}
    if(k==="dreams"){list=A.byKind("dream");var ST={dream:T("Dreaming","Diimpikan"),work:T("Working on it","Dikerjakan"),done:T("Achieved","Tercapai")};
      return list.map(function(x){return row(esc(x.title),esc((x.cat||"")+(x.year?" · "+x.year:"")),'<span class="pill p-acc">'+esc(ST[x.status]||x.status||"")+"</span>")}).join("")||empty(T("No dreams yet.","Belum ada impian."))}
    if(k==="notes"){list=A.byKind("note").slice().sort(function(a,b){return (!!b.pinned-!!a.pinned)||(b.updated||0)-(a.updated||0)}).slice(0,6);
      return list.map(function(x){return row((x.pinned?"📌 ":"")+esc(x.title||T("Untitled","Tanpa judul")),esc(String(x.body||"").replace(/\s+/g," ").slice(0,60)))}).join("")||empty(T("No notes yet.","Belum ada catatan."))}
    if(k==="files"){list=A.byKind("file").slice().sort(function(a,b){return (b.created||0)-(a.created||0)});
      return '<div class="kpis">'+kpi(T("Files","Berkas"),list.length)+kpi(T("Folders","Folder"),A.byKind("folder").length)+"</div>"+list.slice(0,5).map(function(x){return row(esc(x.name),"")}).join("")}
    if(k==="english"){var st={};try{st=(JSON.parse(localStorage.getItem("fileBosBasic")||"{}")._st)||{}}catch(_){}var ak=st.soal?Math.round((st.benar||0)/st.soal*100):0;
      return '<div class="kpis">'+kpi(T("Questions","Soal dikerjakan"),st.soal||0)+kpi(T("Accuracy","Akurasi"),(st.soal?ak+"%":"—"))+kpi(T("Active days","Hari aktif"),(st.hari||[]).length)+kpi(T("Level tests","Tes Level"),st.tes||0)+"</div>"}
    if(k==="career"){list=A.byKind("job").filter(function(x){return ["rejected","accepted"].indexOf(x.status)<0});
      return list.map(function(x){return row(esc(x.company||"—"),esc(x.role||""),x.follow?'<span class="mono" style="white-space:nowrap">'+T("Follow up ","Follow up ")+esc(A.fmtDate(x.follow))+"</span>":"")}).join("")||empty(T("No active applications.","Tidak ada lamaran aktif."))}
    return ""}
  function extraCards(g){var on=L.extra||[];g.querySelectorAll(":scope>.ovc[data-x]").forEach(function(c){if(on.indexOf(c.dataset.a)<0)c.remove()});
    on.forEach(function(k){var e=EXTRA.filter(function(x){return x[0]===k})[0];if(!e)return;var c=g.querySelector(':scope>.ovc[data-a="'+k+'"]');
      var html='<div class="ov-h"><h3><svg viewBox="0 0 24 24" aria-hidden="true">'+(IC[k]||"")+"</svg><span>"+esc(navName(k,T(e[1],e[2])))+'</span></h3><a href="#'+k+'">'+T("Open","Buka")+'</a></div><div class="ov-body">'+body(k)+"</div>";
      if(!c){c=document.createElement("article");c.className="ovc";c.dataset.a=k;c.dataset.x="1";g.appendChild(c)}
      if(c.dataset.h!==html){c.dataset.h=html;var hs=[].slice.call(c.querySelectorAll(":scope>.ovl-h"));c.innerHTML=html;hs.forEach(function(h){c.appendChild(h)})}
      if(!L.pos[k])L.pos[k]=freeSlot(k)})}
  /* tempat kosong pertama (kotak 4 kolom × 12 baris) yang tidak menimpa kartu lain */
  function freeSlot(self){var occ=Object.keys(L.pos).filter(function(x){return x!==self&&(DEF[x]?L.hide.indexOf(x)<0:(L.extra||[]).indexOf(x)>=0)}).map(function(x){return L.pos[x]});
    for(var r=1;r<200;r+=12)for(var c=1;c<=9;c+=4){var hit=occ.some(function(p){return c<p.c+p.w&&p.c<c+4&&r<p.r+p.h&&p.r<r+12});if(!hit)return {c:c,w:4,r:r,h:12}}return {c:1,w:4,r:1,h:12}}
  function clone(o){return JSON.parse(JSON.stringify(o))}
  function load(){var a=null,b=null;try{a=JSON.parse(localStorage.getItem(LS)||"null")}catch(_){}try{var c=JSON.parse(localStorage.getItem("imp-cache-v1")||"null");b=c&&c.ovlayout}catch(_){}
    var w=(a&&b)?((+b.t||0)>(+a.t||0)?b:a):(a||b);var o={pos:clone(DEF),hide:[],t:0};if(w){if(w.pos)Object.keys(DEF).forEach(function(k){if(w.pos[k])o.pos[k]=w.pos[k]});o.hide=Array.isArray(w.hide)?w.hide:[];o.extra=Array.isArray(w.extra)?w.extra:[];if(w.pos)Object.keys(w.pos).forEach(function(k){if(!o.pos[k])o.pos[k]=w.pos[k]});o.t=+w.t||0}o.extra=o.extra||[];return o}
  var L=load();
  function persist(){L.t=Date.now();var d={kind:"ovlayout",pos:L.pos,hide:L.hide,extra:L.extra,t:L.t};try{localStorage.setItem(LS,JSON.stringify(d))}catch(_){}if(window.IMP_DOC_SAVE)window.IMP_DOC_SAVE("ovlayout",d)}
  window.IMP_OVL_SYNC=function(doc){if(!doc||(+doc.t||0)<=L.t)return;L=load();var o=load();if(doc.pos)Object.keys(DEF).forEach(function(k){if(doc.pos[k])o.pos[k]=doc.pos[k]});o.hide=doc.hide||[];o.extra=doc.extra||[];if(doc.pos)Object.keys(doc.pos).forEach(function(k){if(!DEF[k])o.pos[k]=doc.pos[k]});o.t=+doc.t;L=o;try{localStorage.setItem(LS,JSON.stringify(doc))}catch(_){}apply();renderCard()};
  var MQ=matchMedia("(min-width:1000px)");
  function ov(){return document.getElementById("ov")}
  function shown(k){return DEF[k]?L.hide.indexOf(k)<0:(L.extra||[]).indexOf(k)>=0}
  function rowsNeeded(){var m=ROWS;Object.keys(L.pos).forEach(function(k){if(shown(k))m=Math.max(m,L.pos[k].r+L.pos[k].h-1)});return m}
  function setI(el,p,v){el.style.setProperty(p,v,"important")}
  var busy=false;
  function apply(){var g=ov();if(!g)return;busy=true;try{extraCards(g)}finally{setTimeout(function(){busy=false},0)}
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
    var xb=document.getElementById("ovl-xopts");if(xb)xb.innerHTML=EXTRA.map(function(x){var on=(L.extra||[]).indexOf(x[0])>=0;return '<label class="ovl-opt"><input type="checkbox" data-ovlx="'+x[0]+'"'+(on?" checked":"")+'><span>'+esc(navName(x[0],T(x[1],x[2])))+"</span></label>"}).join("");
    b.innerHTML=CARDS.map(function(x){var on=L.hide.indexOf(x[0])<0;return '<label class="ovl-opt"><input type="checkbox" data-ovlk="'+x[0]+'"'+(on?" checked":"")+'><span>'+T(x[1],x[2])+"</span></label>"}).join("")}
  function build(){var host=document.getElementById("tab-pengaturan");if(!host||document.getElementById("ovl-card"))return;
    var c=document.createElement("div");c.className="setcard";c.id="ovl-card";
    c.innerHTML='<h3 class="set-h">'+T("Overview content","Isi Ringkasan")+'</h3><p class="hint">'+T("Tick the cards shown on Overview. On a laptop, drag any edge or corner of a card on Overview to resize it.","Centang kartu yang tampil di Ringkasan. Di laptop, seret tepi atau sudut kartu di Ringkasan untuk mengubah ukurannya (atas, bawah, kiri, kanan, sudut).")+'</p>'
      +'<div class="set-lab" style="margin-top:6px">'+T("Built-in cards","Kartu bawaan")+'</div><div class="ovl-opts" id="ovl-opts"></div>'
      +'<div class="set-lab" style="margin-top:10px">'+T("Add from other menus","Tambah dari menu lain")+'</div><div class="ovl-opts" id="ovl-xopts"></div><div class="actions"><button type="button" class="ghost" data-ovl-reset>'+T("Reset layout","Kembalikan tata letak bawaan")+"</button></div>";
    var mc=document.getElementById("menu-card");host.insertBefore(c,mc?mc.nextSibling:host.querySelector("footer"));renderCard();
    c.addEventListener("change",function(e){var y=e.target.closest("[data-ovlx]");if(y){var kk=y.dataset.ovlx;L.extra=(L.extra||[]).filter(function(v){return v!==kk});if(y.checked)L.extra.push(kk);else delete L.pos[kk];persist();apply();return}
      var x=e.target.closest("[data-ovlk]");if(!x)return;var k=x.dataset.ovlk;L.hide=L.hide.filter(function(v){return v!==k});if(!x.checked)L.hide.push(k);
      if(L.hide.length>=CARDS.length&&!(L.extra||[]).length){L.hide=L.hide.filter(function(v){return v!==k});x.checked=true;return}persist();apply()});
    c.addEventListener("click",function(e){if(e.target.closest("[data-ovl-reset]")){var keep={};(L.extra||[]).forEach(function(k){delete L.pos[k]});L.pos=Object.assign(clone(DEF),keep);L.hide=[];persist();apply();renderCard()}})}
  addEventListener("imp-lang",function(){var c=document.getElementById("ovl-card");if(c){c.remove();build()}});
  addEventListener("hashchange",function(){if((location.hash||"")==="#pengaturan")build();setTimeout(apply,30)});
  MQ.addEventListener("change",apply);addEventListener("resize",function(){if(rowsNeeded()>ROWS)apply()});
  /* kartu digambar ulang beruntun (mis. dua kali render cepat) bisa lolos saat busy → posisi hilang & kartu bertumpuk.
     Cek ulang sesudahnya: kalau ada kartu tanpa posisi, pasang lagi. */
  function stale(){var g=ov();if(!g||!MQ.matches)return false;return Array.prototype.some.call(g.querySelectorAll(":scope>.ovc[data-a]"),function(c){return !c.hidden&&L.pos[c.dataset.a]&&!c.style.getPropertyValue("grid-row")})}
  var fixT=0;function recheck(){clearTimeout(fixT);fixT=setTimeout(function(){if(!drag&&stale())apply()},16)}
  function start(){build();var g=ov();if(g)new MutationObserver(function(){if(!drag&&!busy)apply();recheck()}).observe(g,{childList:true});apply();recheck()}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
