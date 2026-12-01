/* ==== Tombol Back HP menutup jendela yang sedang terbuka (Teguh 2026-12-01) ====
   Berlaku untuk semua jendela pop-up (pratinjau berkas, foto bukti, pencarian, pemilih, dll.):
   saat jendela terbuka, satu langkah riwayat ditambahkan; tombol Back HP/browser menutup jendela itu
   dan tetap berada di menu yang sama, alih-alih pindah halaman. */
(function(){
  "use strict";
  var SEL='[role="dialog"]:not([hidden]),dialog[open],#ra-pop';
  var pushed=0,closing=false;
  function openOnes(){return [].filter.call(document.querySelectorAll(SEL),function(d){return d.offsetParent!==null||getComputedStyle(d).position==="fixed"})}
  function closeOne(d){
    if(d.id==="ra-pop"){document.body.click();return}
    var b=d.querySelector('[id$="-close"],.close,[data-close],[aria-label="Close"],[aria-label="Tutup"]');
    if(b){b.click();return}
    if(d.tagName==="DIALOG"&&d.close){d.close();return}
    d.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}));document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}));
    if(!d.hidden&&openOnes().indexOf(d)>=0)d.hidden=true}
  function sync(){if(closing)return;var n=openOnes().length;
    while(pushed<n){history.pushState({impModal:pushed+1},"",location.href);pushed++}
    if(pushed>n){var k=pushed-n;pushed=n;closing=true;history.go(-k);setTimeout(function(){closing=false},250)}}
  addEventListener("popstate",function(){if(closing)return;var o=openOnes();if(o.length&&pushed>0){pushed--;closing=true;closeOne(o[o.length-1]);setTimeout(function(){closing=false},120)}});
  var q=false;new MutationObserver(function(){if(q)return;q=true;requestAnimationFrame(function(){q=false;sync()})})
    .observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["hidden","open"]});
})();
