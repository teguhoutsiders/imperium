/* ==== Perapian HP (Teguh 2026-12-01) ====
   Tombol aksi di tiap baris daftar (Ubah, Hapus, Lihat record, ★ Ringkasan, Harga, …) dilipat di balik
   satu tombol "⋯" di HP. Ketuk "⋯" → menu kecil melayang di lapisan paling atas halaman (tidak bisa terpotong
   kartu mana pun). Tombol di menu itu menekan tombol aslinya, jadi semua fungsi (termasuk konfirmasi Hapus) tetap sama. */
(function(){
  "use strict";
  var MQ=matchMedia("(max-width:760px)"),pop=null,cur=null;
  function T(en,id){return document.documentElement.lang==="id"?id:en}
  function prep(root){
    if(!MQ.matches)return;
    (root||document).querySelectorAll(".row-actions").forEach(function(ra){
      if(ra.dataset.fold||ra.closest("#tab-tugas,.ptbl-wrap,#ra-pop,.lt-det"))return;var host=ra.parentNode,px=host.querySelector(":scope>button.inv-px");
      var n=ra.querySelectorAll("button").length+(px?1:0);if(n<2)return;
      ra.dataset.fold="1";host.classList.add("ra-host");
      var t=document.createElement("button");t.type="button";t.className="ra-tg";t.setAttribute("aria-label",T("More actions","Aksi lainnya"));t.setAttribute("aria-haspopup","menu");t.setAttribute("aria-expanded","false");t.textContent="⋯";
      host.insertBefore(t,ra)});
  }
  function close(){if(!pop)return;pop.remove();pop=null;if(cur){cur.classList.remove("ra-open");var b=cur.querySelector(":scope>.ra-tg");if(b)b.setAttribute("aria-expanded","false")}cur=null}
  function originals(h){var ra=h.querySelector(":scope>.row-actions"),px=h.querySelector(":scope>button.inv-px"),list=[];if(px)list.push(px);if(ra)ra.querySelectorAll("button").forEach(function(b){list.push(b)});return list}
  function fill(h){var list=originals(h);pop.innerHTML="";list.forEach(function(o,i){var b=document.createElement("button");b.type="button";b.className=o.className+" ra-item";b.textContent=o.textContent.trim();b.dataset.i=i;if(o.disabled)b.disabled=true;pop.appendChild(b)})}
  function place(t){var r=t.getBoundingClientRect(),nav=document.getElementById("mnav"),limit=nav&&document.documentElement.classList.contains("mnav-on")?nav.getBoundingClientRect().top-8:innerHeight-8,w=pop.offsetWidth,hh=pop.offsetHeight;
    var left=Math.min(Math.max(8,r.right-w),innerWidth-w-8),top=r.bottom+6;if(top+hh>limit)top=Math.max(8,r.top-hh-6);pop.style.left=left+"px";pop.style.top=top+"px"}
  function open(h,t){close();cur=h;h.classList.add("ra-open");t.setAttribute("aria-expanded","true");
    pop=document.createElement("div");pop.id="ra-pop";pop.className="ra-pop";pop.setAttribute("role","menu");document.body.appendChild(pop);fill(h);place(t)}
  document.addEventListener("click",function(e){
    var it=e.target.closest&&e.target.closest("#ra-pop .ra-item");
    if(it){e.preventDefault();e.stopPropagation();var h=cur,o=originals(h)[+it.dataset.i];if(!o){close();return}var before=o.textContent;o.click();
      /* tombol yang minta konfirmasi (mis. Hapus → "Yakin?") tetap membuka menu dengan label barunya */
      setTimeout(function(){if(o.isConnected&&o.textContent!==before&&pop&&cur===h){fill(h);var t=h.querySelector(":scope>.ra-tg");if(t)place(t)}else close()},30);return}
    var t=e.target.closest&&e.target.closest(".ra-tg");if(t){e.preventDefault();e.stopPropagation();var h2=t.parentNode;if(cur===h2)close();else open(h2,t);return}
    if(pop&&!e.target.closest("#ra-pop"))close()},true);
  addEventListener("scroll",close,true);addEventListener("resize",close);addEventListener("hashchange",close);
  document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
  var q=false;new MutationObserver(function(){if(q)return;q=true;requestAnimationFrame(function(){q=false;prep();if(cur&&!cur.isConnected)close()})}).observe(document.body,{childList:true,subtree:true});
  MQ.addEventListener("change",function(){close();prep()});
  prep();
})();
