/* ==== English Academy (Teguh 2026-11-28, diubah 2026-12-01) ====
   "English Academy" kini menu utama (dulu grup "Hidup"), submenunya Basic English dan IELTS.
   Pindah antara keduanya lewat menu (sidebar laptop / bilah bawah HP), jadi tombol pindah di dalam
   halaman tidak dipakai lagi. Judul halaman mengikuti submenu (Basic English / IELTS), jejaknya "English Academy ›". */
(function(){
  "use strict";
  function sync(){
    document.querySelectorAll(".ea-bar").forEach(function(el){el.remove()});
  }
  addEventListener("hashchange",function(){setTimeout(sync,0)});
  addEventListener("imp-lang",function(){setTimeout(sync,0)});
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",sync);else sync();
})();
