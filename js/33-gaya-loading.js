/* ==== Pengaturan › Animasi loading (Teguh 2026-12-01) ====
   5 gaya layar loading + Klasik. Pilihan disimpan di perangkat (imp-splash-style) dan akun (dokumen "splash"),
   lalu dibaca js/02-main.js saat Imperium dibuka. Klik kartu = pilih + putar pratinjau layar penuh. */
(function(){
  "use strict";
  var LS="imp-splash-style";
  var STY=[["orbit","Orbit","Tiga bulan mengitari logo","Three moons orbit the logo"],["radar","Radar","Sapuan radar berputar","Rotating radar sweep"],["neon","Neon","Logo & huruf menyala","Glowing logo and letters"],
    ["ripple","Gelombang","Logo memantul, riak air","Bouncing logo, water ripples"],["imperial","Imperial","Koin emas berputar 3D","Spinning gold coin"],["klasik","Klasik","Gaya lama","Original style"]];
  function T(en,id){return document.documentElement.lang==="id"?id:en}
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function cur(){var a=null,b=null;try{a=JSON.parse(localStorage.getItem(LS)||"null")}catch(_){}try{var c=JSON.parse(localStorage.getItem("imp-cache-v1")||"null");b=c&&c.splash}catch(_){}
    var w=(a&&b)?((+b.t||0)>(+a.t||0)?b:a):(a||b);return w&&w.s||"orbit"}
  function logo(){var i=document.getElementById("side-logo");return i&&i.src||"icon-512-v2.png"}
  function bg(){try{return getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()||"#2a0f2e"}catch(_){return "#2a0f2e"}}
  function acc(){try{return getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()}catch(_){return ""}}
  function markup(s,cls){return '<div class="imp-sp '+cls+'" data-sp="'+s+'" aria-hidden="true" style="--spl-bg:'+esc(bg())+(acc()?";--spl-acc:"+esc(acc()):"")+'"><div class="sp-w"><div class="sp-l"><span class="sp-fx"><i></i><i></i><i></i></span><img src="'+esc(logo())+'" alt=""></div><div class="sp-t">'
    +"IMPERIUM".split("").map(function(ch,i){return '<span style="--i:'+i+'">'+ch+"</span>"}).join("")+'</div><div class="sp-b"><i></i></div><div class="sp-d"><i></i><i></i><i></i></div></div></div>'}
  function play(s){var old=document.getElementById("sp-play");if(old)old.remove();
    var w=document.createElement("div");w.id="sp-play";w.innerHTML=markup(s,"");var el=w.firstChild;el.title=T("Click to close","Klik untuk menutup");document.body.appendChild(el);el.id="sp-play";
    function close(){el.classList.add("out");setTimeout(function(){el.remove()},500)}
    el.addEventListener("click",close);setTimeout(close,2800)}
  /* logo & tulisan IMPERIUM di sidebar ikut bergerak sesuai gaya loading (atribut data-sp di <html>) */
  function brand(s){document.documentElement.setAttribute("data-sp",s);
    /* logo sidebar memakai markup layar loading yang diperkecil, jadi efeknya identik dengan pratinjau */
    document.querySelectorAll(".side-brand .side-logo").forEach(function(im){var mini=im.closest(".sp-mini");
      if(!mini){mini=document.createElement("span");mini.className="imp-sp sp-mini";mini.innerHTML='<span class="sp-l"><span class="sp-fx"><i></i><i></i><i></i></span></span>';
        var old=im.parentNode.classList.contains("slw")?im.parentNode:im;old.parentNode.insertBefore(mini,old);mini.querySelector(".sp-l").appendChild(im);if(old!==im)old.remove()}
      mini.setAttribute("data-sp",s);var ac=acc();if(ac)mini.style.setProperty("--spl-acc",ac);mini.style.setProperty("--spk",".35")});
    document.querySelectorAll(".side-brand .mark").forEach(function(m){if(m.dataset.split)return;m.dataset.split="1";var i=0,out="";
      [].forEach.call(m.childNodes,function(n){if(n.nodeType===3)out+=n.textContent.split("").map(function(ch){return '<span class="mk" style="--i:'+(i++)+'">'+esc(ch)+"</span>"}).join("");
        else if(n.nodeType===1)out+='<span class="mk mk-a" style="--i:'+(i++)+'">'+esc(n.textContent)+"</span>"});m.innerHTML=out})}
  brand(cur());
  function choose(s){brand(s);var o={kind:"splash",s:s,t:Date.now()};try{localStorage.setItem(LS,JSON.stringify(o))}catch(_){}if(window.IMP_DOC_SAVE)window.IMP_DOC_SAVE("splash",o);render();play(s)}
  function render(){var g=document.getElementById("sp-grid");if(!g)return;var c=cur();
    g.innerHTML=STY.map(function(x){return '<button type="button" class="sp-tile'+(x[0]===c?" on":"")+'" data-spst="'+x[0]+'" aria-pressed="'+(x[0]===c)+'"><span class="sp-box">'+markup(x[0],"sp-prev")+'</span><b>'+x[1]+(x[0]===c?" ✓":"")+'</b><small>'+T(x[3],x[2])+"</small></button>"}).join("")}
  function build(){var host=document.getElementById("tab-pengaturan");if(!host||document.getElementById("sp-card"))return;
    var c=document.createElement("div");c.className="setcard";c.id="sp-card";
    c.innerHTML='<h3 class="set-h">'+T("Loading animation","Animasi loading")+'</h3><p class="hint">'+T("Shown while Imperium opens. Click a style to use it and see a full-screen preview.","Tampil saat Imperium dibuka. Klik salah satu gaya untuk memakainya sekaligus melihat pratinjau layar penuh.")+'</p><div class="sp-grid" id="sp-grid"></div>';
    var anchor=host.querySelector("#imp-iconcard")||host.querySelector("footer");host.insertBefore(c,anchor||null);render();
    c.addEventListener("click",function(e){var b=e.target.closest("[data-spst]");if(b)choose(b.dataset.spst)})}
  addEventListener("hashchange",function(){if((location.hash||"")==="#pengaturan"){build();render()}});
  addEventListener("imp-lang",function(){var c=document.getElementById("sp-card");if(c){c.remove();build()}});
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
  /* perubahan dari perangkat lain ikut diperbarui */
  setInterval(function(){if((location.hash||"")==="#pengaturan"){var g=document.getElementById("sp-grid"),on=g&&g.querySelector(".sp-tile.on");if(on&&on.dataset.spst!==cur())render()}brand(cur())},4000);
})();
