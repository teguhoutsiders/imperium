/* ==== Perapian HP (Teguh 2026-12-01) ====
   Tombol aksi di tiap baris daftar (Ubah, Hapus, Lihat record, ★ Ringkasan, Harga, …) dilipat di balik
   satu tombol "⋯" di HP supaya nominal uang tidak bertabrakan dengan tombol. Ketuk "⋯" untuk membuka/menutup.
   Berlaku untuk semua daftar yang memakai .row-actions (Account, Aset, Liabilities, Record, Tugas, Proyek, dll). */
(function(){
  "use strict";
  var MQ=matchMedia("(max-width:760px)");
  function T(en,id){return document.documentElement.lang==="id"?id:en}
  function prep(root){
    if(!MQ.matches)return;
    (root||document).querySelectorAll(".row-actions").forEach(function(ra){
      if(ra.dataset.fold||getComputedStyle(ra).display==="none"||ra.closest("#tab-tugas,.ptbl-wrap"))return;var n=ra.querySelectorAll("button").length+(ra.parentNode.querySelector(":scope>button.inv-px")?1:0);if(n<2)return;
      ra.dataset.fold="1";var host=ra.parentNode;host.classList.add("ra-host");
      var t=document.createElement("button");t.type="button";t.className="ra-tg";t.setAttribute("aria-label",T("More actions","Aksi lainnya"));t.setAttribute("aria-expanded","false");t.textContent="⋯";
      host.insertBefore(t,ra)});
  }
  document.addEventListener("click",function(e){var t=e.target.closest(".ra-tg");if(t){e.preventDefault();e.stopPropagation();var h=t.parentNode,open=!h.classList.contains("ra-open");
      document.querySelectorAll(".ra-host.ra-open").forEach(function(x){if(x!==h){x.classList.remove("ra-open");var b=x.querySelector(".ra-tg");if(b)b.setAttribute("aria-expanded","false")}});
      h.classList.toggle("ra-open",open);t.setAttribute("aria-expanded",String(open));
      /* menu kecil muncul tepat di bawah tombol ⋯, rata kanan dengan tombolnya; baris lain tidak bergeser */
      var ra=h.querySelector(":scope>.row-actions");if(open&&ra){var px=h.querySelector(":scope>.inv-px");if(px&&!ra.contains(px))ra.insertBefore(px,ra.firstChild);
        var r=t.getBoundingClientRect(),nav=document.getElementById("mnav"),limit=nav?nav.getBoundingClientRect().top-8:innerHeight-8;
        /* posisi relatif terhadap baris (tidak "fixed", karena kartu berefek kaca membuat fixed ikut bergeser) */
        var hr=h.getBoundingClientRect();ra.style.right=Math.max(6,hr.right-r.right)+"px";ra.style.top=(r.bottom-hr.top+6)+"px";
        var hh=ra.offsetHeight;if(r.bottom+6+hh>limit)ra.style.top=(r.top-hr.top-hh-6)+"px"}
      return}
    if(!e.target.closest(".ra-host"))document.querySelectorAll(".ra-host.ra-open").forEach(function(x){x.classList.remove("ra-open")})},true);
  /* menu kecil ditutup saat halaman digulir (posisinya menempel layar) */
  addEventListener("scroll",function(){document.querySelectorAll(".ra-host.ra-open").forEach(function(x){x.classList.remove("ra-open");var b=x.querySelector(".ra-tg");if(b)b.setAttribute("aria-expanded","false")})},true);
  var q=false;new MutationObserver(function(){if(q)return;q=true;requestAnimationFrame(function(){q=false;prep()})}).observe(document.body,{childList:true,subtree:true});
  MQ.addEventListener("change",function(){prep()});
  prep();
})();
