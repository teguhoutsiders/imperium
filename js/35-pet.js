/* ==== Teman layar / pet (Teguh 2026-12-01) ====
   5 karakter 2D buatan sendiri (SVG): Ember (api), Bolt (robot), Mochi (kucing), Pip (anak ayam), Lumi (hantu).
   Hidup di pojok kanan bawah: bernapas & berkedip, matanya mengikuti kursor, ikut bersemangat saat Anda mengetik,
   melompat & menyapa saat ganti menu, tertidur kalau lama tidak dipakai, senang kalau diklik (dielus).
   Bisa diseret ke mana saja. Pilihan karakter & ukuran di Pengaturan › Teman layar (tersimpan di akun: dokumen "pet"). */
(function(){
  "use strict";
  var LS="imp-pet",T=function(en,id){return document.documentElement.lang==="id"?id:en};
  function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  /* mata standar: dua bola mata + kilau; .pe-eyes digeser mengikuti kursor, .pe-eye berkedip */
  function eyes(x1,x2,y,r,col){col=col||"#1b1b2a";return '<g class="pe-eyes"><g class="pe-eye" style="transform-origin:'+x1+'px '+y+'px"><ellipse cx="'+x1+'" cy="'+y+'" rx="'+r+'" ry="'+(r*1.15)+'" fill="'+col+'"/><circle cx="'+(x1-r*.35)+'" cy="'+(y-r*.45)+'" r="'+(r*.38)+'" fill="#fff"/></g><g class="pe-eye" style="transform-origin:'+x2+'px '+y+'px"><ellipse cx="'+x2+'" cy="'+y+'" rx="'+r+'" ry="'+(r*1.15)+'" fill="'+col+'"/><circle cx="'+(x2-r*.35)+'" cy="'+(y-r*.45)+'" r="'+(r*.38)+'" fill="#fff"/></g></g>'
      +'<g class="pe-shut"><path d="M'+(x1-r)+' '+y+'q'+r+' '+(r*.9)+' '+(2*r)+' 0M'+(x2-r)+' '+y+'q'+r+' '+(r*.9)+' '+(2*r)+' 0" stroke="'+col+'" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>'}
  function mouth(x,y,col){return '<path class="pe-mouth" d="M'+(x-4)+' '+y+'q4 4 8 0" stroke="'+(col||"#1b1b2a")+'" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse class="pe-mo" cx="'+x+'" cy="'+(y+1.5)+'" rx="3.4" ry="3" fill="'+(col||"#1b1b2a")+'"/>'}
  function blush(x1,x2,y){return '<ellipse class="pe-bl" cx="'+x1+'" cy="'+y+'" rx="4.5" ry="2.6" fill="#ff7a9a" opacity=".55"/><ellipse class="pe-bl" cx="'+x2+'" cy="'+y+'" rx="4.5" ry="2.6" fill="#ff7a9a" opacity=".55"/>'}
  var PETS={
    ember:{n:"Ember",d:["Little flame spirit","Roh api kecil"],svg:'<defs><linearGradient id="peg-em" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe066"/><stop offset=".55" stop-color="#ff9a2e"/><stop offset="1" stop-color="#ff5a36"/></linearGradient></defs>'
      +'<g class="pe-flick"><path d="M50 8c6 14 22 20 24 40 3 22-10 40-24 40S23 70 26 48c1-10 7-14 9-24 4 6 6 10 7 14 2-12 4-20 8-30z" fill="url(#peg-em)"/><path d="M50 40c4 8 12 12 12 24 0 10-6 16-12 16s-12-6-12-16c0-8 6-10 8-18 1 4 2 6 4 8 0-6-1-10 0-14z" fill="#fff3b0" opacity=".85"/></g>'
      +eyes(41,59,60,4.2)+blush(35,65,68)+mouth(50,70)},
    bolt:{n:"Bolt",d:["Friendly little robot","Robot kecil ramah"],svg:'<g class="pe-ant"><line x1="50" y1="22" x2="50" y2="10" stroke="#8aa0b8" stroke-width="3" stroke-linecap="round"/><circle class="pe-bulb" cx="50" cy="8" r="5" fill="#5ef2d6"/></g>'
      +'<rect x="22" y="22" width="56" height="46" rx="14" fill="#c9d6e3"/><rect x="28" y="30" width="44" height="30" rx="9" fill="#1d2b3a"/>'
      +'<g class="pe-arm-l"><rect x="12" y="70" width="12" height="7" rx="3.5" fill="#9fb2c6"/></g><g class="pe-arm-r"><rect x="76" y="70" width="12" height="7" rx="3.5" fill="#9fb2c6"/></g>'
      +'<rect x="30" y="66" width="40" height="24" rx="10" fill="#aebfd1"/><circle cx="50" cy="78" r="4" fill="#5ef2d6" class="pe-bulb"/>'
      +eyes(41,59,44,4.2,"#5ef2d6")+'<path class="pe-mouth" d="M45 52h10" stroke="#5ef2d6" stroke-width="2.2" stroke-linecap="round"/><ellipse class="pe-mo" cx="50" cy="53" rx="3.4" ry="2.6" fill="#5ef2d6"/>'},
    mochi:{n:"Mochi",d:["Soft round cat","Kucing bulat empuk"],svg:'<g class="pe-tail"><path d="M76 74c12-2 16-12 12-22" stroke="#f4e6d4" stroke-width="7" fill="none" stroke-linecap="round"/></g>'
      +'<path d="M22 40 26 16l16 14M78 40 74 16 58 30" fill="#f4e6d4"/><path d="M27 34 29 22l8 8M73 34 71 22l-8 8" fill="#ffb3c4"/>'
      +'<ellipse cx="50" cy="60" rx="32" ry="28" fill="#f4e6d4"/><ellipse cx="50" cy="72" rx="16" ry="10" fill="#fff7ec"/>'
      +'<path d="M18 60h10M18 66l10-2M82 60H72M82 66l-10-2" stroke="#b9a48c" stroke-width="1.4" stroke-linecap="round"/>'
      +eyes(39,61,56,4)+blush(32,68,64)+'<path d="M48 62h4l-2 2z" fill="#ff8aa3"/>'+mouth(50,66)},
    pip:{n:"Pip",d:["Cheerful baby chick","Anak ayam ceria"],svg:'<path d="M47 27c-3-8 1-13 7-11-4 3-3 7-1 11" fill="#ffc21a"/>'
      +'<g class="pe-wing-l"><ellipse cx="22" cy="60" rx="9" ry="14" fill="#ffc21a"/></g><g class="pe-wing-r"><ellipse cx="78" cy="60" rx="9" ry="14" fill="#ffc21a"/></g>'
      +'<ellipse cx="50" cy="56" rx="30" ry="32" fill="#ffd93d"/><ellipse cx="50" cy="66" rx="16" ry="14" fill="#ffe98a"/>'
      +'<path d="M40 88v6M60 88v6M36 94h8M56 94h8" stroke="#ff8f1f" stroke-width="3" stroke-linecap="round"/>'
      +eyes(41,59,48,4)+blush(34,66,58)+'<path class="pe-beak" d="M44 56l6-4 6 4-6 5z" fill="#ff8f1f"/>'},
    lumi:{n:"Lumi",d:["Shy little ghost","Hantu kecil pemalu"],svg:'<path d="M20 52c0-22 13-38 30-38s30 16 30 38v32c-5 0-5 6-10 6s-5-6-10-6-5 6-10 6-5-6-10-6-5 6-10 6-5-6-10-6z" fill="#eef3ff"/>'
      +'<path d="M24 52c0-18 11-32 26-34" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>'
      +'<g class="pe-arm-l"><path d="M20 58c-6 2-9 6-8 10 4 0 7-3 9-6" fill="#eef3ff"/></g><g class="pe-arm-r"><path d="M80 58c6 2 9 6 8 10-4 0-7-3-9-6" fill="#eef3ff"/></g>'
      +eyes(41,59,48,4.4,"#2b2f4a")+blush(34,66,58)+mouth(50,60,"#2b2f4a")}
  };
  var KEYS=Object.keys(PETS);
  var SAY={hi:[["Hi boss!","Halo bos!"],["Let's go!","Ayo semangat!"],["Ready!","Siap kerja!"]],type:[["Typing fast!","Ngetiknya cepat!"],["Keep going!","Lanjutkan!"],["Nice work!","Mantap bos!"]],
    pet:[["Hehe ♥","Hehe ♥"],["That tickles!","Geli bos!"],["♥ ♥ ♥","♥ ♥ ♥"]],wake:[["I'm awake!","Aku bangun!"],["Back to work!","Ayo kerja lagi!"]],
    save:[["Saved! 🎉","Tersimpan! 🎉"],["Done, boss!","Beres bos!"],["Great job!","Kerja bagus!"]],right:[["Correct! 🧠","Benar! 🧠"],["Smart!","Pintar bos!"],["Nailed it!","Mantap!"]],
    wrong:[["Almost!","Hampir!"],["Try again 💪","Coba lagi 💪"],["You'll get it!","Pasti bisa!"]],study:[["Study time! 📚","Waktunya belajar! 📚"],["Let's learn!","Ayo belajar!"]],
    roam:[["La la la ♪","La la la ♪"],["Exploring…","Jalan-jalan…"],["Hmm…","Hmm…"],["*looks around*","*lihat-lihat*"]]};
  function pick(a){var x=a[Math.floor(Math.random()*a.length)];return T(x[0],x[1])}
  /* ---------- pilihan ---------- */
  function get(){var a=null,b=null;try{a=JSON.parse(localStorage.getItem(LS)||"null")}catch(_){}try{var c=JSON.parse(localStorage.getItem("imp-cache-v1")||"null");b=c&&c.pet}catch(_){}
    var w=(a&&b)?((+b.t||0)>(+a.t||0)?b:a):(a||b);return Object.assign({p:"pip",z:"m",m:"diam",x:null,y:null},w||{})}
  var cfg=get();
  function setCfg(o,sync){cfg=Object.assign({},cfg,o,{kind:"pet",t:Date.now()});try{localStorage.setItem(LS,JSON.stringify(cfg))}catch(_){}if(sync!==false&&window.IMP_DOC_SAVE)window.IMP_DOC_SAVE("pet",cfg)}
  /* ---------- tubuh ---------- */
  var box=null,bub=null,sleepT=0,sayT=0,typeN=0,typeT=0,lastKey=0;
  var SZ={s:124,m:160,l:200};
  function build(){
    if(box){box.remove();box=null}
    if(!PETS[cfg.p])return;
    box=document.createElement("div");box.id="imp-pet";box.className="pe pe-"+cfg.p+(cfg.m==="hidup"?" pe-live":"");box.setAttribute("role","img");box.setAttribute("aria-label",PETS[cfg.p].n);
    box.style.setProperty("--pz",(SZ[cfg.z]||96)+"px");
    box.innerHTML='<div class="pe-bub" hidden></div><div class="pe-zz" aria-hidden="true"><i>z</i><i>z</i><i>Z</i></div><div class="pe-hearts" aria-hidden="true"></div>'
      +'<button type="button" class="pe-x" title="'+T("Hide pet","Sembunyikan")+'" aria-label="'+T("Hide pet","Sembunyikan")+'">×</button>'
      +'<div class="pe-body"><svg viewBox="0 0 100 100" aria-hidden="true">'+PETS[cfg.p].svg+'</svg></div><div class="pe-shadow"></div>';
    document.body.appendChild(box);bub=box.querySelector(".pe-bub");place();wake(true);roamStart();
    setTimeout(function(){say(pick(SAY.hi))},900)}
  function place(){if(!box)return;var w=box.offsetWidth||100,h=box.offsetHeight||100,mob=innerWidth<761;
    if(cfg.m==="hidup"){if(!box.style.left){box.style.right="auto";box.style.bottom="auto";box.style.left=(innerWidth-w-30)+"px";box.style.top=(innerHeight-h-(mob?100:30))+"px"}clampBox();return}
    if(cfg.x==null||cfg.y==null){box.style.left="";box.style.top="";box.style.right=(mob?12:22)+"px";box.style.bottom=(mob?96:18)+"px";return}
    var x=Math.min(Math.max(4,cfg.x*innerWidth-w/2),innerWidth-w-4),y=Math.min(Math.max(4,cfg.y*innerHeight-h/2),innerHeight-h-4);
    box.style.right="auto";box.style.bottom="auto";box.style.left=x+"px";box.style.top=y+"px"}
  function cls(c,on,ms){if(!box)return;box.classList.toggle(c,on);if(on&&ms)setTimeout(function(){box&&box.classList.remove(c)},ms)}
  function say(t,ms){if(!bub)return;bub.textContent=t;bub.hidden=false;clearTimeout(sayT);sayT=setTimeout(function(){if(bub)bub.hidden=true},ms||2600)}
  function wake(silent){if(!box)return;var was=box.classList.contains("is-sleep");cls("is-sleep",false);clearTimeout(sleepT);sleepT=setTimeout(function(){cls("is-sleep",true);if(bub)bub.hidden=true},60000);if(was&&!silent)say(pick(SAY.wake),1800)}
  function hop(){cls("is-hop",false);void (box&&box.offsetWidth);cls("is-hop",true,700)}
  /* ---------- reaksi ---------- */
  /* mata mengikuti kursor */
  var raf=0,mx=0,my=0;
  document.addEventListener("pointermove",function(e){mx=e.clientX;my=e.clientY;if(raf||!box)return;raf=requestAnimationFrame(function(){raf=0;if(!box)return;
    var r=box.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*.45,dx=mx-cx,dy=my-cy,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/260)*3.2;
    box.style.setProperty("--ex",(dx/d*k).toFixed(2)+"px");box.style.setProperty("--ey",(dy/d*k).toFixed(2)+"px");if(cfg.m!=="hidup")box.classList.toggle("pe-flip",dx<-40)})},{passive:true});
  /* bersemangat saat mengetik */
  document.addEventListener("keydown",function(e){if(!box||e.ctrlKey||e.metaKey||e.altKey||e.key.length>1&&e.key!=="Backspace"&&e.key!=="Enter")return;
    var t=e.target;if(!t||!(t.matches&&(t.matches("input,textarea,[contenteditable]")||t.isContentEditable)))return;
    wake();cls("is-type",true);clearTimeout(typeT);typeT=setTimeout(function(){cls("is-type",false)},700);
    if(cfg.m==="hidup"&&Date.now()-lastSeek>2500){lastSeek=Date.now();var rr=t.getBoundingClientRect();if(rr.width)goNear(rr,320)}
    var now=Date.now();typeN=now-lastKey<1500?typeN+1:1;lastKey=now;if(typeN===40){say(pick(SAY.type));typeN=0}},true);
  /* melompat & menyapa saat ganti menu */
  function menuName(){var h=(location.hash||"#overview").slice(1),a=document.querySelector('.nav a[data-tab="'+h+'"] .ni');return a?a.textContent.trim():""}
  addEventListener("hashchange",function(){if(!box)return;wake();hop();var n=menuName();if(n)setTimeout(function(){say("→ "+n,1700)},120);
    var h=(location.hash||"").slice(1);if(h==="english"||h==="ielts")setTimeout(function(){say(pick(SAY.study),2000)},1900);
    if(cfg.m==="hidup"){var a=document.querySelector('.nav a[data-tab="'+h+'"]');if(a&&a.offsetParent&&innerWidth>=761){goNear(a.getBoundingClientRect(),420,true);clearTimeout(roamT);roamT=setTimeout(roamStep,3200)}}});
  /* ---------- mode hidup: berkeliaran di jendela Imperium ---------- */
  var roamT=0,lastSeek=0,walkT=0;
  function clampBox(){if(!box)return;var w=box.offsetWidth,h=box.offsetHeight,x=parseFloat(box.style.left)||0,y=parseFloat(box.style.top)||0;
    box.style.left=Math.min(Math.max(4,x),innerWidth-w-4)+"px";box.style.top=Math.min(Math.max(4,y),innerHeight-h-4)+"px"}
  function moveTo(x,y,speed){if(!box||drag)return;var w=box.offsetWidth,h=box.offsetHeight,mob=innerWidth<761;
    x=Math.min(Math.max(6,x),innerWidth-w-6);y=Math.min(Math.max(40,y),innerHeight-h-(mob?96:8));
    var x0=parseFloat(box.style.left)||x,y0=parseFloat(box.style.top)||y,d=Math.hypot(x-x0,y-y0);if(d<4)return;
    var ms=Math.max(350,d/(speed||140)*1000);box.classList.toggle("pe-flip",x<x0);
    box.style.transition="left "+ms+"ms ease-in-out, top "+ms+"ms ease-in-out";box.style.left=x+"px";box.style.top=y+"px";
    cls("is-walk",true);clearTimeout(walkT);walkT=setTimeout(function(){cls("is-walk",false);if(box)box.style.transition=""},ms)}
  /* ---------- jangan menutupi tulisan ----------
     Sebelum pindah, area tujuan "diraba" di 15 titik: kalau ada teks, angka, tombol, kotak isian, ikon atau gambar
     di bawahnya, tempat itu dilewati dan dicari yang kosong (sela antar-kartu, ruang kosong di kartu, tepi layar). */
  var TXT=/^(P|SPAN|B|STRONG|EM|I|SMALL|A|LABEL|H1|H2|H3|H4|H5|H6|LI|TD|TH|DT|DD|INPUT|TEXTAREA|SELECT|BUTTON|OPTION|IMG|SVG|PATH|CANVAS|VIDEO|SUMMARY|CODE|KBD|MARK)$/i;
  function busyAt(x,y){var el=document.elementFromPoint(x,y);if(!el)return false;if(el===box||box.contains(el))return false;
    if(TXT.test(el.tagName))return true;for(var n=el.firstChild;n;n=n.nextSibling)if(n.nodeType===3&&/\S/.test(n.nodeValue))return true;
    var cs=getComputedStyle(el);return cs.cursor==="pointer"}
  function hits(x,y){if(!box)return 99;var w=box.offsetWidth,h=box.offsetHeight,n=0,pe=box.style.pointerEvents;box.style.pointerEvents="none";
    for(var i=0;i<5;i++)for(var j=0;j<3;j++){if(busyAt(x+w*(.12+.19*i),y+h*(.15+.35*j)))n++}
    box.style.pointerEvents=pe;return n}
  function freeSpot(cands){var best=null,bh=99;for(var i=0;i<cands.length;i++){var c=cands[i],w=box.offsetWidth,h=box.offsetHeight,mob=innerWidth<761;
      c.x=Math.min(Math.max(6,c.x),innerWidth-w-6);c.y=Math.min(Math.max(40,c.y),innerHeight-h-(mob?96:8));var n=hits(c.x,c.y);if(n===0)return c;if(n<bh){bh=n;best=c}}return best}
  /* mendekati elemen (kotak ketik, tombol, menu) di sisi yang kosong */
  function goNear(r,speed,left){if(!box)return;var w=box.offsetWidth,h=box.offsetHeight;
    var c=left?[{x:r.right+8,y:r.top+r.height/2-h/2}]:[{x:r.right+8,y:r.top+r.height/2-h/2},{x:r.right-w*.2,y:r.top-h-4},{x:r.right-w*.2,y:r.bottom+4},{x:r.left-w-8,y:r.top+r.height/2-h/2},{x:r.left,y:r.top-h-4},{x:r.left,y:r.bottom+4}];
    for(var k=1;k<=4;k++)c.push({x:r.right+8+k*24,y:r.top-h*k*.35},{x:r.right+8+k*24,y:r.bottom+k*20});
    var s=freeSpot(c);if(s)moveTo(s.x,s.y,speed)}
  function roamStep(){clearTimeout(roamT);if(!box||cfg.m!=="hidup")return;
    if(!document.hidden&&!box.classList.contains("is-sleep")&&!drag&&Date.now()-lastKey>2500){
      var w=box.offsetWidth,h=box.offsetHeight,sideW=innerWidth>=1000?260:0,cur={x:parseFloat(box.style.left)||0,y:parseFloat(box.style.top)||0};
      var cs=[];for(var i=0;i<30;i++){var x=sideW+Math.random()*(innerWidth-sideW-w-20),y=60+Math.random()*(innerHeight-h-120);
        if(Math.hypot(x-cur.x,y-cur.y)>innerWidth*.55){x=cur.x+(x-cur.x)*.5;y=cur.y+(y-cur.y)*.5}cs.push({x:x,y:y})}
      /* tepi kanan & bawah biasanya kosong: jadikan cadangan */
      cs.push({x:innerWidth-w-10,y:innerHeight-h-12},{x:innerWidth-w-10,y:innerHeight/2},{x:sideW+20,y:innerHeight-h-12});
      var sp=freeSpot(cs);if(sp&&(hits(cur.x,cur.y)>0||Math.random()<.85))moveTo(sp.x,sp.y,90+Math.random()*80);if(Math.random()<.18)setTimeout(function(){say(pick(SAY.roam),1600)},600)}
    roamT=setTimeout(roamStep,4500+Math.random()*5500)}
  var scrT=0;document.addEventListener("scroll",function(){if(!box||cfg.m!=="hidup")return;clearTimeout(scrT);scrT=setTimeout(function(){var x=parseFloat(box.style.left)||0,y=parseFloat(box.style.top)||0;
    if(hits(x,y)>1){var c=[];for(var i=0;i<24;i++)c.push({x:x+(Math.random()-.5)*360,y:y+(Math.random()-.5)*300});c.push({x:innerWidth-box.offsetWidth-10,y:innerHeight-box.offsetHeight-12});var sp=freeSpot(c);if(sp)moveTo(sp.x,sp.y,200)}},350)},true);
  function roamStart(){clearTimeout(roamT);if(cfg.m==="hidup")roamT=setTimeout(roamStep,900)}
  /* bereaksi saat menyimpan / membuat sesuatu */
  function celebrate(t){if(!box)return;wake();hop();cls("is-pet",true,1200);say(t||pick(SAY.save),1800);var hs=box.querySelector(".pe-hearts");
    ["✦","★","✦","♥"].forEach(function(ch,i){var s=document.createElement("i");s.textContent=ch;s.style.left=(15+i*22)+"%";s.style.color=["#ffd23f","#5ef2d6","#ff8fb1","#ff5c8a"][i];s.style.animationDelay=(i*.08)+"s";hs.appendChild(s);setTimeout(function(){s.remove()},1500)})}
  var lastCel=0;
  document.addEventListener("submit",function(e){if(!box||Date.now()-lastCel<1500)return;lastCel=Date.now();var f=e.target;setTimeout(function(){celebrate();if(cfg.m==="hidup"&&f&&f.getBoundingClientRect)goNear(f.getBoundingClientRect(),360)},150)},true);
  document.addEventListener("click",function(e){if(!box)return;var b=e.target.closest&&e.target.closest("[data-ta=xlsx],[data-rutin],#ic-save,[data-ml=save],button[data-pay]");if(!b||b.type==="submit"||Date.now()-lastCel<1500)return;lastCel=Date.now();setTimeout(function(){celebrate()},200)},true);
  /* bereaksi saat belajar (jawaban Latihan Soal / Tes Level Basic English) */
  addEventListener("imp-learn",function(e){if(!box)return;wake();var ok=e.detail&&e.detail.ok;
    if(ok){hop();cls("is-pet",true,900);say(pick(SAY.right),1500)}else{cls("is-sad",true,1400);say(pick(SAY.wrong),1500)}
    if(cfg.m==="hidup"){var u=document.querySelector("#be-root [data-umpan]")||document.activeElement;if(u&&u.getBoundingClientRect){var rr=u.getBoundingClientRect();if(rr.width)goNear(rr,380)}}});
  /* ---------- klik = elus, seret = pindah ---------- */
  var drag=null;
  document.addEventListener("pointerdown",function(e){if(!box||!box.contains(e.target)||e.target.closest(".pe-x"))return;var r=box.getBoundingClientRect();
    drag={dx:e.clientX-r.left,dy:e.clientY-r.top,x0:e.clientX,y0:e.clientY,moved:false,id:e.pointerId};try{box.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  document.addEventListener("pointermove",function(e){if(!drag||e.pointerId!==drag.id)return;if(!drag.moved&&Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<5)return;
    if(!drag.moved){drag.moved=true;cls("is-drag",true);box.style.transition="";clearTimeout(roamT)}var w=box.offsetWidth,h=box.offsetHeight;
    box.style.right="auto";box.style.bottom="auto";box.style.left=Math.min(Math.max(4,e.clientX-drag.dx),innerWidth-w-4)+"px";box.style.top=Math.min(Math.max(4,e.clientY-drag.dy),innerHeight-h-4)+"px"});
  function up(e){if(!drag||(e&&e.pointerId!==drag.id))return;var d=drag;drag=null;cls("is-drag",false);
    if(d.moved){var r=box.getBoundingClientRect();if(cfg.m!=="hidup")setCfg({x:+((r.left+r.width/2)/innerWidth).toFixed(4),y:+((r.top+r.height/2)/innerHeight).toFixed(4)});else roamStart();hop();return}
    wake();petIt()}
  document.addEventListener("pointerup",up);document.addEventListener("pointercancel",up);
  function petIt(){cls("is-pet",true,1400);hop();say(pick(SAY.pet),1600);var hs=box.querySelector(".pe-hearts");
    for(var i=0;i<5;i++){var s=document.createElement("i");s.textContent="♥";s.style.left=(20+Math.random()*60)+"%";s.style.animationDelay=(i*.12)+"s";hs.appendChild(s);setTimeout(function(x){return function(){x.remove()}}(s),1600)}}
  document.addEventListener("click",function(e){if(box&&e.target.closest("#imp-pet .pe-x")){setCfg({p:"off"});build();renderCard()}});
  addEventListener("resize",function(){if(cfg.m==="hidup")clampBox();else place()});
  document.addEventListener("visibilitychange",function(){if(!document.hidden)wake(true)});
  /* sinkron dari perangkat lain */
  window.IMP_PET_SYNC=function(doc){if(!doc||(+doc.t||0)<=(+cfg.t||0))return;cfg=Object.assign({p:"pip",z:"m",m:"diam",x:null,y:null},doc);try{localStorage.setItem(LS,JSON.stringify(cfg))}catch(_){}build();renderCard()};
  /* ---------- Pengaturan › Teman layar ---------- */
  function renderCard(){var g=document.getElementById("pe-grid");if(!g)return;
    g.innerHTML=KEYS.map(function(k){var on=cfg.p===k;return '<button type="button" class="pe-tile'+(on?" on":"")+'" data-pet="'+k+'" aria-pressed="'+on+'"><span class="pe-mini pe pe-'+k+'"><span class="pe-body"><svg viewBox="0 0 100 100">'+PETS[k].svg.replace(/peg-em/g,"peg-em-m")+'</svg></span></span><b>'+PETS[k].n+(on?" ✓":"")+'</b><small>'+T(PETS[k].d[0],PETS[k].d[1])+"</small></button>"}).join("")
      +'<button type="button" class="pe-tile pe-off'+(cfg.p==="off"?" on":"")+'" data-pet="off"><span class="pe-mini">🚫</span><b>'+T("Off","Mati")+'</b><small>'+T("No pet","Tanpa teman")+"</small></button>";
    var md=document.getElementById("pe-mode");if(md)md.innerHTML=[["diam",T("1 · Stay in corner","1 · Diam di pojok")],["hidup",T("2 · Alive (roams)","2 · Hidup (berkeliaran)")]].map(function(x){return '<button type="button" class="chip" data-pem="'+x[0]+'" aria-pressed="'+(cfg.m===x[0])+'">'+x[1]+"</button>"}).join("");
    var mh=document.getElementById("pe-mode-h");if(mh)mh.textContent=cfg.m==="hidup"?T("Wanders around the window, walks to where you type, cheers when you save something and reacts to your answers while studying.","Berkeliaran di jendela Imperium, mendatangi kotak yang sedang Anda ketik, bersorak saat Anda menyimpan sesuatu, dan bereaksi pada jawaban saat belajar."):T("Stays in its corner (drag to move it) and reacts from there.","Tetap di pojoknya (bisa diseret) dan bereaksi dari situ.");
    var z=document.getElementById("pe-size");if(z)z.innerHTML=[["s",T("Small","Kecil")],["m",T("Medium","Sedang")],["l",T("Large","Besar")]].map(function(x){return '<button type="button" class="chip" data-pez="'+x[0]+'" aria-pressed="'+(cfg.z===x[0])+'">'+x[1]+"</button>"}).join("")}
  function card(){var host=document.getElementById("tab-pengaturan");if(!host||document.getElementById("pe-card"))return;
    var c=document.createElement("div");c.className="setcard";c.id="pe-card";
    c.innerHTML='<h3 class="set-h">'+T("Screen buddy","Teman layar")+'</h3><p class="hint">'+T("A small character in the corner that blinks, follows your cursor, gets excited when you type, hops when you switch menus and naps when you are away. Click to pet it, drag to move it.","Karakter kecil di pojok layar: berkedip, matanya mengikuti kursor, ikut semangat saat Anda mengetik, melompat saat ganti menu, dan tidur kalau ditinggal. Klik untuk mengelus, seret untuk memindahkan.")+'</p>'
      +'<div class="pe-grid" id="pe-grid"></div><div class="set-row"><span class="set-lab">'+T("Mode","Mode")+'</span><div class="filters" id="pe-mode"></div><p class="hint" id="pe-mode-h"></p></div><div class="set-row"><span class="set-lab">'+T("Size","Ukuran")+'</span><div class="filters" id="pe-size"></div></div>'
      +'<div class="actions"><button type="button" class="ghost" data-pe-reset>'+T("Back to the corner","Kembalikan ke pojok")+"</button></div>";
    var anchor=document.getElementById("sp-card")||host.querySelector("#imp-iconcard")||host.querySelector("footer");host.insertBefore(c,anchor||null);renderCard();
    c.addEventListener("click",function(e){var b=e.target.closest("[data-pet]");if(b){setCfg({p:b.dataset.pet});build();renderCard();return}
      var m=e.target.closest("[data-pem]");if(m){setCfg({m:m.dataset.pem});build();renderCard();return}
      var z=e.target.closest("[data-pez]");if(z){setCfg({z:z.dataset.pez});if(box){box.style.setProperty("--pz",SZ[cfg.z]+"px");place();hop()}renderCard();return}
      if(e.target.closest("[data-pe-reset]")){setCfg({x:null,y:null,m:"diam"});build();renderCard()}})}
  addEventListener("hashchange",function(){if((location.hash||"")==="#pengaturan"){card();renderCard()}});
  addEventListener("imp-lang",function(){var c=document.getElementById("pe-card");if(c){c.remove();card()}});
  function start(){build();card()}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
