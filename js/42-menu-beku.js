/* Menu Basic English / IELTS ikut beku di bawah header: ukur tinggi header yang sudah beku (laptop).
   Dipakai css sebagai --tb-h. Tidak mengubah data apa pun. */
(function(){
  var m=document.querySelector(".main");if(!m)return;
  function ukur(){var t=m.querySelector(".topbar");if(!t)return;var h=Math.max(0,t.offsetHeight-20);m.style.setProperty("--tb-h",h+"px")}
  ukur();window.addEventListener("resize",ukur);
  if(window.ResizeObserver){var t=m.querySelector(".topbar");if(t)new ResizeObserver(ukur).observe(t)}
  new MutationObserver(function(){setTimeout(ukur,60)}).observe(document.documentElement,{attributes:true,attributeFilter:["data-ui","data-bg","data-mode","data-theme"]});
  window.addEventListener("hashchange",function(){setTimeout(ukur,120)});
})();
