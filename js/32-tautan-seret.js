/* Ringkasan › Tautan: urutan bisa diseret.
   Mouse: tekan lalu geser. HP: tekan agak lama (±0,3 detik) lalu geser, supaya scroll biasa tetap jalan.
   Klik/ketuk biasa tetap membuka tautan. Urutan tersimpan di akun (field ovo). */
(function(){
  "use strict";
  var d=null,blockClick=false;
  function list(t){return t&&t.closest&&t.closest("#tab-overview .ovl-list")}
  function start(){
    d.on=true;d.li.classList.add("ovl-drag");d.ul.classList.add("ovl-sorting");
    try{d.li.setPointerCapture(d.id)}catch(_){}
    if(navigator.vibrate&&d.touch)try{navigator.vibrate(15)}catch(_){}
  }
  document.addEventListener("pointerdown",function(e){
    var ul=list(e.target);if(!ul||e.button>0||e.target.closest(".ovl-x"))return;
    var li=e.target.closest("li[data-ovl-id]");if(!li)return;
    d={li:li,ul:ul,x:e.clientX,y:e.clientY,id:e.pointerId,on:false,touch:e.pointerType!=="mouse",timer:0};
    if(d.touch)d.timer=setTimeout(function(){if(d&&!d.on)start()},320);
  },true);
  document.addEventListener("pointermove",function(e){
    if(!d||e.pointerId!==d.id)return;
    var moved=Math.hypot(e.clientX-d.x,e.clientY-d.y);
    if(!d.on){
      if(d.touch){if(moved>8){clearTimeout(d.timer);d=null}return}   /* geser sebelum tahan = scroll */
      if(moved<6)return;start();
    }
    e.preventDefault();
    var sibs=[].filter.call(d.ul.children,function(c){return c!==d.li}),before=null;
    for(var i=0;i<sibs.length;i++){var r=sibs[i].getBoundingClientRect();if(e.clientY<r.top+r.height/2){before=sibs[i];break}}
    if(before)d.ul.insertBefore(d.li,before);else d.ul.appendChild(d.li);
    /* gulir daftar saat menyeret ke tepi atas/bawah */
    var box=d.ul.closest(".ov-body")||d.ul,b=box.getBoundingClientRect();
    if(e.clientY<b.top+30)box.scrollTop-=10;else if(e.clientY>b.bottom-30)box.scrollTop+=10;
  },{passive:false});
  function end(e){
    if(!d||(e&&e.pointerId!==d.id))return;
    clearTimeout(d.timer);var x=d;d=null;
    if(!x.on)return;
    x.li.classList.remove("ovl-drag");x.ul.classList.remove("ovl-sorting");
    blockClick=true;setTimeout(function(){blockClick=false},250);
    var ids=[].map.call(x.ul.querySelectorAll("li[data-ovl-id]"),function(li){return li.dataset.ovlId});
    if(window.IMP_LINK_ORDER)window.IMP_LINK_ORDER(ids);
  }
  document.addEventListener("pointerup",end,true);
  document.addEventListener("pointercancel",end,true);
  /* setelah menyeret, jangan buka tautannya */
  document.addEventListener("click",function(e){if(blockClick&&list(e.target)){e.preventDefault();e.stopPropagation()}},true);
  /* HP: cegah menu tekan-lama bawaan browser di tautan */
  document.addEventListener("contextmenu",function(e){if(list(e.target)&&d&&d.touch)e.preventDefault()},true);
  document.addEventListener("touchmove",function(e){if(d&&d.on)e.preventDefault()},{passive:false});
})();
