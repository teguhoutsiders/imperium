/* ==== Pengaturan › Tema spesial (Teguh 2026-12-01) ====
   Satu klik memasang paket tampilan lengkap "Los Santos (ala GTA V)": gaya tampilan, warna latar, aksen, motif,
   animasi loading Imperial. Pilihan lama disimpan dulu (imp-theme-backup) supaya bisa dikembalikan satu klik.
   Memakai tombol-tombol Pengaturan yang sudah ada, jadi tersimpan ke akun lewat jalur yang sama. */
(function(){
  "use strict";
  var BK="imp-theme-backup",T=function(en,id){return document.documentElement.lang==="id"?id:en};
  function prefs(){return window.IMP_PREFS||{}}
  function on(){return document.documentElement.getAttribute("data-ui")==="gta"}
  function apply(){var p=prefs();
    if(!on()){try{localStorage.setItem(BK,JSON.stringify({ui:p.ui,bgCol:p.bgCol,accent:p.accent,pat:p.pat,patStr:p.patStr,patCol:p.patCol,grad:p.grad}))}catch(_){}}
    if(window.IMP_SET_PREFS)window.IMP_SET_PREFS({ui:"gta",bgCol:"#1c2421",accent:"uang",pat:"palms",patStr:1,patCol:"#3c4a33",grad:2});
    var sp=document.querySelector('[data-spst="imperial"]');if(sp&&!sp.classList.contains("on"))sp.click()}
  function restore(){var b=null;try{b=JSON.parse(localStorage.getItem(BK)||"null")}catch(_){}
    b=b||{ui:"flat",bgCol:"",accent:"biru",pat:"none",patStr:2,patCol:""};
    var o={ui:b.ui&&b.ui!=="gta"?b.ui:"flat",bgCol:b.bgCol||"",accent:b.accent&&b.accent!=="uang"?b.accent:"biru",pat:b.pat&&b.pat!=="palms"?b.pat:"none",patStr:b.patStr||2,patCol:b.patCol||""};if(b.grad)o.grad=b.grad;
    if(window.IMP_SET_PREFS)window.IMP_SET_PREFS(o)}
  function render(){var c=document.getElementById("th-card");if(!c)return;var a=on();
    c.querySelector(".th-tile").classList.toggle("on",a);
    c.querySelector(".th-act").innerHTML=a?'<button type="button" class="ghost" data-th="off">'+T("Back to my previous look","Kembalikan tampilan sebelumnya")+"</button>"
      :'<button type="button" class="primary" data-th="gta">'+T("Use Los Santos theme","Pakai tema Los Santos")+"</button>"}
  function build(){var host=document.getElementById("tab-pengaturan");if(!host||document.getElementById("th-card"))return;
    var c=document.createElement("div");c.className="setcard";c.id="th-card";
    c.innerHTML='<h3 class="set-h">'+T("Special theme","Tema spesial")+'</h3><p class="hint">'+T("One click sets the whole look: display style, background, accent, pattern and loading animation. Your current look is remembered so you can switch back.","Sekali klik memasang tampilan lengkap: gaya tampilan, latar, aksen, motif, dan animasi loading. Tampilan Anda sekarang diingat, jadi bisa dikembalikan.")+'</p>'
      +'<button type="button" class="th-tile" data-th="gta"><span class="th-prev"><span class="th-sun"></span><span class="th-name">LOS SANTOS</span><span class="th-money">$ 358.450.000</span></span>'
      +'<span class="th-cap"><b>Los Santos</b> · '+T("GTA V style: hazy daylight sky, palm trees & city skyline, black HUD cards, bold mission-screen titles, money-green numbers.","ala GTA V: langit siang berkabut hijau-krem, pohon palem & siluet kota, kartu HUD hitam, judul tebal ala layar misi, angka hijau uang.")+"</span></button>"
      +'<div class="actions th-act"></div>';
    var first=host.querySelector(".setcard:not(.info-mob)");host.insertBefore(c,first&&first.nextSibling||null);render();
    c.addEventListener("click",function(e){var b=e.target.closest("[data-th]");if(!b)return;if(b.dataset.th==="gta"){if(!on())apply()}else restore();setTimeout(render,700)})}
  new MutationObserver(function(){render()}).observe(document.documentElement,{attributes:true,attributeFilter:["data-ui"]});
  addEventListener("imp-lang",function(){var c=document.getElementById("th-card");if(c){c.remove();build()}});
  addEventListener("hashchange",function(){if((location.hash||"")==="#pengaturan")build()});
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();
/* Tema Los Santos: tab menu aktif di sidebar diberi warna langit yang tepat di ketinggiannya (warna padat),
   supaya menyatu mulus dengan lembar isi tanpa belang/degradasi. */
(function(){
  var ST=[[0,[143,183,169]],[.22,[169,200,182]],[.46,[198,216,189]],[.70,[226,226,192]],[.88,[241,227,182]],[1,[233,207,156]]];
  function at(f){f=Math.max(0,Math.min(1,f));for(var i=1;i<ST.length;i++)if(f<=ST[i][0]){var a=ST[i-1],b=ST[i],k=(f-a[0])/(b[0]-a[0]||1);return "rgb("+a[1].map(function(v,j){return Math.round(v+(b[1][j]-v)*k)}).join(",")+")"}return "rgb(233,207,156)"}
  function tint(){if(document.documentElement.getAttribute("data-ui")!=="gta")return;var a=document.querySelector('.side .nav a[aria-current="page"]');if(!a)return;
    var r=a.getBoundingClientRect();document.documentElement.style.setProperty("--gta-tab",at((r.top+r.height/2)/innerHeight))}
  var q=0;function soon(){cancelAnimationFrame(q);q=requestAnimationFrame(tint)}
  addEventListener("hashchange",function(){setTimeout(tint,30);setTimeout(tint,400)});addEventListener("resize",soon);
  document.addEventListener("scroll",soon,true);document.addEventListener("click",function(){setTimeout(tint,60)},true);
  new MutationObserver(function(){setTimeout(tint,30)}).observe(document.documentElement,{attributes:true,attributeFilter:["data-ui"]});
  setInterval(tint,1500);setTimeout(tint,300);
})();
