/* ==== Efek angka menghitung (Teguh 2026-12-01) ====
   Setiap kali menu dibuka, angka ringkasan (uang, KPI, persen, XP) berhitung dari 0 sampai nilainya,
   seperti di PLANT OS. Hanya mengubah tampilan sesaat; teks asli dipasang lagi persis di akhir.
   Ikut pilihan Pengaturan "animasi mati" (data-anim="off"). */
(function(){
  "use strict";
  var SEL=[".mny",".kpi .v",".stat .v",".rc-rate",".pkv b",".z-big b",".be-tier b",".ptbl td.r",".ptbl tfoot td",".barlab .mono",".count-up"].join(",");
  var DUR=900,MAX=160,done=new WeakSet();
  function off(){return document.documentElement.getAttribute("data-anim")==="off"}
  function ease(t){return 1-Math.pow(1-t,3)}
  /* baca angka dari teks dan buat cetakan agar format (pemisah ribuan, desimal, Rp, %, jt) tetap sama */
  function parse(txt){
    var all=txt.match(/\d[\d.,]*\d|\d/g);if(!all||all.length!==1)return null;
    var s=all[0],i=txt.indexOf(s),g="",d="",dec=0;
    var m=s.match(/^(\d{1,3})(([.,])\d{3})(\3\d{3})*$/);
    if(m)g=m[3];
    else{var dm=s.match(/^(.*?)([.,])(\d{1,2})$/);
      if(dm){d=dm[2];dec=dm[3].length;var ip=dm[1];if(ip.length>3){var gm=ip.match(/^\d{1,3}(([.,])\d{3})+$/);if(!gm)return null;g=gm[2]}}
      else if(/[.,]/.test(s))return null}
    var v=parseFloat(s.split(g||"\u0000").join("").replace(d||"\u0000","."));
    if(!isFinite(v)||v===0)return null;
    return {pre:txt.slice(0,i),post:txt.slice(i+s.length),v:v,g:g,d:d,dec:dec};
  }
  function fmt(p,x){
    var n=p.dec?x.toFixed(p.dec):String(Math.round(x)),parts=n.split("."),ip=parts[0];
    if(p.g)ip=ip.replace(/\B(?=(\d{3})+(?!\d))/g,p.g);
    return p.pre+ip+(p.dec?p.d+parts[1]:"")+p.post;
  }
  function nodes(root){
    var out=[];root.querySelectorAll(SEL).forEach(function(el){
      if(out.length>=MAX||el.closest("input,textarea,select,[contenteditable],.ovl-h,#mnav"))return;
      var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),t;
      while((t=w.nextNode())){if(done.has(t))continue;var p=parse(t.nodeValue);done.add(t);if(p)out.push([t,p])}
    });
    return out;
  }
  function run(){
    if(off())return;
    var pn=document.querySelector("section.panel:not([hidden])");if(!pn)return;
    var list=nodes(pn);if(!list.length)return;
    list.forEach(function(a){a[2]=a[0].nodeValue;a[0].nodeValue=fmt(a[1],0)});
    var t0=performance.now();
    function step(now){
      var k=Math.min(1,(now-t0)/DUR),e=ease(k);
      list.forEach(function(a){if(!a[0].isConnected)return;a[0].nodeValue=k<1?fmt(a[1],a[1].v*e):a[2]});
      if(k<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  /* dipicu saat menu dibuka; isi halaman kadang baru tergambar sesaat kemudian, jadi dicek dua kali */
  var tm=[];function soon(){tm.forEach(clearTimeout);tm=[setTimeout(run,60),setTimeout(run,450)]}
  addEventListener("hashchange",function(){done=new WeakSet();soon()});
  function start(){soon();setTimeout(run,1200)}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
