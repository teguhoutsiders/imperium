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
  /* ---------- 10 karakter bergaya mainan vinyl 3D (Teguh 2026-12-01) ----------
     Semua dibuat dari satu "badan" chibi: kepala besar bertudung, badan bulat, tangan & kaki pendek.
     Kesan 3D dari gradien radial (cahaya dari kiri atas), kilau lembut, bayangan bawah, pipi merona, mata manik hitam mengilap. */
  function sh(hex,k){var n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,f=function(v){return Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))))};return "#"+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1)}
  function grad(id,c){return '<radialGradient id="'+id+'" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="'+sh(c,.38)+'"/><stop offset=".55" stop-color="'+c+'"/><stop offset="1" stop-color="'+sh(c,-.28)+'"/></radialGradient>'}
  function bead(x,y){return '<g class="pe-eye" style="transform-origin:'+x+'px '+y+'px"><ellipse cx="'+x+'" cy="'+y+'" rx="3.5" ry="4.1" fill="#16141c"/><ellipse cx="'+(x-1.2)+'" cy="'+(y-1.6)+'" rx="1.2" ry="1.4" fill="#fff" opacity=".9"/></g>'}
  /* ---------- 10 karakter mainan vinyl 3D yang berbeda-beda bentuknya (Teguh 2026-12-01) ----------
     Bayangan: cahaya dari kiri atas (gradien radial), bayangan lembut di bawah kepala (ambient occlusion),
     kilau di kepala, dan bayangan kontak di lantai (div .pe-shadow). */
  function g(k,n,c){return grad("pg-"+k+"-"+n,c)}
  function u(k,n){return 'url(#pg-'+k+'-'+n+')'}
  function blur(k){return '<filter id="pg-'+k+'-bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.4"/></filter>'}
  function ao(k,cx,cy,rx,ry,op){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="#000" opacity="'+(op||.26)+'" filter="url(#pg-'+k+'-bl)"/>'}
  function hl(cx,cy,rx,ry,rot,op){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="#fff" opacity="'+(op||.32)+'" transform="rotate('+(rot||-25)+' '+cx+' '+cy+')"/>'}
  function eyes2(x1,x2,y){return '<g class="pe-eyes">'+bead(x1,y)+bead(x2,y)+'</g><g class="pe-shut"><path d="M'+(x1-3.5)+' '+y+'q3.5 3 7 0M'+(x2-3.5)+' '+y+'q3.5 3 7 0" stroke="#16141c" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>'}
  function blush(y,dx){dx=dx||16;return '<ellipse class="pe-bl" cx="'+(50-dx)+'" cy="'+y+'" rx="5" ry="3.2" fill="#ff8a8a" opacity=".5"/><ellipse class="pe-bl" cx="'+(50+dx)+'" cy="'+y+'" rx="5" ry="3.2" fill="#ff8a8a" opacity=".5"/>'}
  function smile(y,c,w){w=w||3;return '<path class="pe-mouth" d="M'+(50-w)+' '+y+'q'+w+' '+(w*.8)+' '+(2*w)+' 0" stroke="'+(c||"#16141c")+'" stroke-width="1.7" fill="none" stroke-linecap="round"/><ellipse class="pe-mo" cx="50" cy="'+(y+1)+'" rx="'+(w*.9)+'" ry="'+(w*.8)+'" fill="#7a2e3a"/>'}
  function limbs(k,f,lx,ly){return '<rect x="40" y="'+(ly||84)+'" width="9" height="12" rx="4.5" fill="'+f+'"/><rect x="51" y="'+(ly||84)+'" width="9" height="12" rx="4.5" fill="'+f+'"/>'}
  function arms(f,y,rx,ry){y=y||72;rx=rx||5.5;ry=ry||9;return '<g class="pe-arm-l"><ellipse cx="31" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" transform="rotate(28 31 '+y+')"/></g><g class="pe-arm-r"><ellipse cx="69" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" transform="rotate(-28 69 '+y+')"/></g>'}
  function fluff(cx,cy,rx,ry,r,n,f){var o="";for(var i=0;i<n;i++){var a=i/n*Math.PI*2;o+='<circle cx="'+(cx+Math.cos(a)*rx).toFixed(1)+'" cy="'+(cy+Math.sin(a)*ry).toFixed(1)+'" r="'+r+'" fill="'+f+'"/>'}return o}
  var PETS={
    labu:{n:"Labu",d:["Jack-o'-lantern buddy","Kepala labu jenaka"],svg:'<defs>'+g("labu","h","#ef7d2c")+g("labu","b","#dd6c27")+g("labu","s","#5b8a36")+blur("labu")+'</defs>'
      +limbs("labu",u("labu","b"))+arms(u("labu","b"))+'<ellipse cx="50" cy="76" rx="15" ry="12" fill="'+u("labu","b")+'"/>'+ao("labu",50,63,17,4)
      +'<g class="pe-ear"><path d="M47 16q-2-9 5-12l3 2q-4 3-3 10z" fill="'+u("labu","s")+'"/></g>'
      +'<ellipse cx="50" cy="40" rx="33" ry="27" fill="'+u("labu","h")+'"/><path d="M50 14Q44 40 50 67M36 16Q25 40 34 65M64 16Q75 40 66 65M24 24Q16 40 24 58M76 24Q84 40 76 58" stroke="#a8461a" stroke-opacity=".35" stroke-width="1.6" fill="none"/>'+hl(35,24,9,4.5)
      +'<g class="pe-eyes"><g class="pe-eye" style="transform-origin:40px 37px"><path d="M32 41 44 31 46 42z" fill="#3b1508"/><circle cx="42" cy="39" r="1.6" fill="#ffb347"/></g><g class="pe-eye" style="transform-origin:60px 37px"><path d="M68 41 56 31 54 42z" fill="#3b1508"/><circle cx="58" cy="39" r="1.6" fill="#ffb347"/></g></g>'
      +'<g class="pe-shut"><path d="M33 39h11M56 39h11" stroke="#3b1508" stroke-width="2.4" stroke-linecap="round"/></g><path d="M50 44l-3 5h6z" fill="#3b1508"/>'
      +'<path class="pe-mouth" d="M33 53l5 4 4-3 4 4 4-4 4 3 5-4q-13 12-26 0z" fill="#3b1508"/><ellipse class="pe-mo" cx="50" cy="56" rx="12" ry="5.5" fill="#3b1508"/>'},
    tulang:{n:"Tulang",d:["Friendly little skeleton","Tengkorak kecil ramah"],svg:'<defs>'+g("tulang","b","#efe5cf")+blur("tulang")+'</defs>'
      +'<path d="M43 80v13M57 80v13" stroke="'+u("tulang","b")+'" stroke-width="5" stroke-linecap="round"/><ellipse cx="42" cy="94" rx="5" ry="2.5" fill="#e3d6b9"/><ellipse cx="58" cy="94" rx="5" ry="2.5" fill="#e3d6b9"/>'
      +'<ellipse cx="50" cy="79" rx="10" ry="4" fill="'+u("tulang","b")+'"/><rect x="48.3" y="57" width="3.4" height="22" rx="1.7" fill="#e6d9bd"/>'
      +'<path d="M38 62q12 5 24 0M37 67q13 5 26 0M38 72q12 4 24 0" stroke="'+u("tulang","b")+'" stroke-width="3" fill="none" stroke-linecap="round"/>'
      +'<g class="pe-arm-l"><path d="M37 60q-6 8-4 17" stroke="'+u("tulang","b")+'" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="33" cy="79" r="3.4" fill="#efe5cf"/></g><g class="pe-arm-r"><path d="M63 60q6 8 4 17" stroke="'+u("tulang","b")+'" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="67" cy="79" r="3.4" fill="#efe5cf"/></g>'
      +ao("tulang",50,57,13,3)+'<rect x="38" y="44" width="24" height="13" rx="6" fill="'+u("tulang","b")+'"/><ellipse cx="50" cy="32" rx="25" ry="23" fill="'+u("tulang","b")+'"/>'+hl(36,18,9,4.5,-25,.45)
      +'<path d="M44 48v6M48 48v6M52 48v6M56 48v6" stroke="#b9aa8c" stroke-width="1.1"/>'
      +'<g class="pe-eyes"><g class="pe-eye" style="transform-origin:41px 34px"><ellipse cx="41" cy="34" rx="6.5" ry="7.5" fill="#1c1717"/><circle cx="39" cy="31.5" r="1.6" fill="#fff" opacity=".85"/></g><g class="pe-eye" style="transform-origin:59px 34px"><ellipse cx="59" cy="34" rx="6.5" ry="7.5" fill="#1c1717"/><circle cx="57" cy="31.5" r="1.6" fill="#fff" opacity=".85"/></g></g>'
      +'<g class="pe-shut"><path d="M35 35q6 4 12 0M53 35q6 4 12 0" stroke="#1c1717" stroke-width="2.4" fill="none" stroke-linecap="round"/></g><path d="M50 41l-2.6 4h5.2z" fill="#1c1717"/>'
      +'<path class="pe-mouth" d="M43 47h14" stroke="#1c1717" stroke-width="1.2"/><rect class="pe-mo" x="43" y="47" width="14" height="6" rx="2" fill="#2a1d1d"/>'},
    bayang:{n:"Bayang",d:["Hooded shadow spirit","Roh berkerudung"],svg:'<defs>'+g("bayang","c","#2f479c")+g("bayang","m","#eef1f8")+blur("bayang")+'<filter id="pg-bayang-gl" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="1.6"/></filter></defs>'
      +'<path d="M50 40C30 45 26 70 22 94l7-5 4 6 5-6 4 7 4-7 4 7 4-7 5 6 4-6 7 5C74 70 70 45 50 40z" fill="'+u("bayang","c")+'"/><path d="M50 56c-6 4-8 24-6 36l6-6 6 6c2-12 0-32-6-36z" fill="#121735"/>'
      +'<g class="pe-arm-l"><ellipse cx="33" cy="74" rx="3.6" ry="4.6" fill="#eef1f8"/></g><g class="pe-arm-r"><ellipse cx="67" cy="74" rx="3.6" ry="4.6" fill="#eef1f8"/></g>'
      +'<path d="M30 50q20 11 40 0l-2 8q-18 9-36 0z" fill="#22357a"/>'+ao("bayang",50,52,16,3.5,.35)
      +'<g class="pe-ear"><path d="M36 22C27 14 27 5 31 1c1 8 5 13 11 16z" fill="#f4f5fa"/><path d="M64 22C73 14 73 5 69 1c-1 8-5 13-11 16z" fill="#f4f5fa"/></g>'
      +'<path d="M50 10c14 0 24 12 24 26 0 8-4 14-10 16H36c-6-2-10-8-10-16 0-14 10-26 24-26z" fill="'+u("bayang","c")+'"/>'+hl(38,18,8,4,-30,.25)
      +'<path d="M50 24c9 0 14 7 14 15 0 8-6 14-14 16-8-2-14-8-14-16 0-8 5-15 14-15z" fill="'+u("bayang","m")+'"/>'
      +'<g class="pe-eyes"><g class="pe-eye" style="transform-origin:43px 39px"><ellipse cx="43" cy="39" rx="4.4" ry="3" fill="#5fd8ff" filter="url(#pg-bayang-gl)" transform="rotate(20 43 39)"/><ellipse cx="43" cy="39" rx="3.4" ry="2.3" fill="#9cecff" transform="rotate(20 43 39)"/></g><g class="pe-eye" style="transform-origin:57px 39px"><ellipse cx="57" cy="39" rx="4.4" ry="3" fill="#5fd8ff" filter="url(#pg-bayang-gl)" transform="rotate(-20 57 39)"/><ellipse cx="57" cy="39" rx="3.4" ry="2.3" fill="#9cecff" transform="rotate(-20 57 39)"/></g></g>'
      +'<g class="pe-shut"><path d="M39 40h8M53 40h8" stroke="#5fd8ff" stroke-width="2" stroke-linecap="round"/></g><path class="pe-mouth" d="M48 48h4" stroke="#8a93ad" stroke-width="1.2" stroke-linecap="round"/><ellipse class="pe-mo" cx="50" cy="48.5" rx="2" ry="1.6" fill="#3a4160"/>'},
    rubah:{n:"Rubah",d:["Curious little fox","Rubah kecil penasaran"],svg:'<defs>'+g("rubah","f","#e8893a")+g("rubah","c","#fbe8d0")+blur("rubah")+'</defs>'
      +'<g class="pe-tail"><path d="M64 82C86 84 93 66 84 55c-4 10-10 16-21 19z" fill="'+u("rubah","f")+'"/><path d="M84 55c4 6 4 12 1 17-2-6-3-11-1-17z" fill="#fff4e6"/></g>'
      +'<rect x="40" y="83" width="9" height="12" rx="4.5" fill="'+u("rubah","f")+'"/><rect x="51" y="83" width="9" height="12" rx="4.5" fill="'+u("rubah","f")+'"/><ellipse cx="44.5" cy="94" rx="4.6" ry="2.4" fill="#8a4620"/><ellipse cx="55.5" cy="94" rx="4.6" ry="2.4" fill="#8a4620"/>'
      +arms(u("rubah","f"))+'<ellipse cx="50" cy="74" rx="17" ry="14" fill="'+u("rubah","f")+'"/><ellipse cx="50" cy="77" rx="9" ry="9.5" fill="'+u("rubah","c")+'"/>'+ao("rubah",50,61,16,3.5)
      +'<g class="pe-ear"><path d="M24 32 27 4 45 20z" fill="'+u("rubah","f")+'"/><path d="M28 25 30 11 39 19z" fill="#6b3416" opacity=".55"/><path d="M76 32 73 4 55 20z" fill="'+u("rubah","f")+'"/><path d="M72 25 70 11 61 19z" fill="#6b3416" opacity=".55"/></g>'
      +'<ellipse cx="50" cy="40" rx="28" ry="24" fill="'+u("rubah","f")+'"/><path d="M45 18q2 5 0 9M50 16v10M55 18q-2 5 0 9" stroke="#b5571f" stroke-width="2" fill="none" stroke-linecap="round"/>'+hl(36,25,8,4)
      +'<path d="M23 44q11 19 27 19t27-19q-11 7-27 3-16 4-27-3z" fill="'+u("rubah","c")+'"/>'
      +eyes2(40,60,41)+blush(50,17)+'<ellipse cx="50" cy="49" rx="2.7" ry="1.9" fill="#16141c"/>'+smile(53)},
    astro:{n:"Astro",d:["Space monster with a ray gun","Monster antariksa"],svg:'<defs>'+g("astro","s","#8fd2e6")+g("astro","k","#86d1a2")+blur("astro")+'</defs>'
      +'<rect x="40" y="83" width="9" height="12" rx="4.5" fill="'+u("astro","k")+'"/><rect x="51" y="83" width="9" height="12" rx="4.5" fill="'+u("astro","k")+'"/>'
      +'<g class="pe-arm-l"><ellipse cx="31" cy="72" rx="5.5" ry="9" fill="'+u("astro","k")+'" transform="rotate(28 31 72)"/></g>'
      +'<ellipse cx="50" cy="74" rx="18" ry="15" fill="'+u("astro","k")+'"/>'
      +'<g class="pe-arm-r"><ellipse cx="69" cy="72" rx="5.5" ry="9" fill="'+u("astro","k")+'" transform="rotate(-28 69 72)"/><rect x="66" y="60" width="16" height="6.5" rx="3.2" fill="#ff8a5b"/><circle cx="84" cy="63.2" r="3.2" fill="#ffc29e"/><rect x="70" y="65" width="4.5" height="7" rx="2" fill="#e0663a"/></g>'
      +ao("astro",50,62,16,3.5)+'<ellipse cx="50" cy="60" rx="17" ry="4.5" fill="'+u("astro","s")+'"/>'
      +'<g class="pe-ear"><path d="M25 22q-3-10 3-14 1 8 5 11z" fill="#f4e3b0"/><path d="M75 22q3-10-3-14-1 8-5 11z" fill="#f4e3b0"/></g>'
      +'<ellipse cx="50" cy="37" rx="32" ry="29" fill="'+u("astro","s")+'"/><ellipse cx="50" cy="41" rx="22" ry="19" fill="'+u("astro","k")+'" stroke="#6aaec4" stroke-width="2.5"/>'+hl(33,20,9,4.5,-30,.45)+hl(62,30,5,2.5,-30,.25)
      +eyes2(43,57,40)+blush(46,13)+smile(47,null,4)},
    bulu:{n:"Bulu",d:["Fluffy blue monster","Monster biru berbulu"],svg:'<defs>'+g("bulu","b","#5d8fe6")+blur("bulu")+'</defs>'
      +'<ellipse cx="41" cy="92" rx="8" ry="5" fill="#4a7bd2"/><ellipse cx="59" cy="92" rx="8" ry="5" fill="#4a7bd2"/>'
      +'<g class="pe-arm-l"><ellipse cx="17" cy="58" rx="12" ry="7" fill="'+u("bulu","b")+'" transform="rotate(-18 17 58)"/></g><g class="pe-arm-r"><ellipse cx="83" cy="58" rx="12" ry="7" fill="'+u("bulu","b")+'" transform="rotate(18 83 58)"/></g>'
      +'<g class="pe-ear"><path d="M31 24q-5-9 1-13 1 7 6 10z" fill="#b6a5d8"/><path d="M69 24q5-9-1-13-1 7-6 10z" fill="#b6a5d8"/></g>'
      +fluff(50,56,29,31,6,26,"#5b8ce2")+'<ellipse cx="50" cy="56" rx="30" ry="32" fill="'+u("bulu","b")+'"/><ellipse cx="50" cy="70" rx="17" ry="15" fill="#a8c5f5"/>'+fluff(50,70,15,13,3.2,16,"#a8c5f5")+hl(36,32,10,5,-25,.3)
      +'<g class="pe-eyes"><g class="pe-eye" style="transform-origin:41px 45px"><ellipse cx="41" cy="45" rx="6" ry="6.5" fill="#fff"/><circle cx="42" cy="46" r="4" fill="#2e5fbf"/><circle cx="42" cy="46" r="2.2" fill="#0d1226"/><circle cx="40.5" cy="44" r="1.2" fill="#fff"/></g><g class="pe-eye" style="transform-origin:59px 45px"><ellipse cx="59" cy="45" rx="6" ry="6.5" fill="#fff"/><circle cx="58" cy="46" r="4" fill="#2e5fbf"/><circle cx="58" cy="46" r="2.2" fill="#0d1226"/><circle cx="56.5" cy="44" r="1.2" fill="#fff"/></g></g>'
      +'<g class="pe-shut"><path d="M35 46q6 4 12 0M53 46q6 4 12 0" stroke="#1d2b55" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>'+blush(54,17)
      +'<path class="pe-mouth" d="M42 55q8 6 16 0" stroke="#1d2b55" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse class="pe-mo" cx="50" cy="57" rx="5" ry="3.5" fill="#7a2e3a"/><path d="M45 56.5l1.6 3 1.6-2.4zM55 56.5l-1.6 3-1.6-2.4z" fill="#fff"/>'},
    zogi:{n:"Zogi",d:["Little green alien","Alien hijau kecil"],svg:'<defs>'+g("zogi","b","#52c14c")+blur("zogi")+'</defs>'
      +'<rect x="42" y="80" width="6" height="14" rx="3" fill="'+u("zogi","b")+'"/><rect x="52" y="80" width="6" height="14" rx="3" fill="'+u("zogi","b")+'"/><ellipse cx="44" cy="94" rx="5" ry="2.5" fill="#3fa53a"/><ellipse cx="56" cy="94" rx="5" ry="2.5" fill="#3fa53a"/>'
      +arms(u("zogi","b"),72,4,9)+'<ellipse cx="50" cy="72" rx="13" ry="12" fill="'+u("zogi","b")+'"/>'+ao("zogi",50,61,13,3)
      +'<g class="pe-ear"><path d="M40 18Q36 8 29 5M60 18Q64 8 71 5" stroke="#46b141" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="29" cy="5" r="4.6" fill="'+u("zogi","b")+'"/><circle cx="71" cy="5" r="4.6" fill="'+u("zogi","b")+'"/></g>'
      +'<path d="M50 14c22 0 30 16 26 30-4 14-16 18-26 18s-22-4-26-18c-4-14 4-30 26-30z" fill="'+u("zogi","b")+'"/>'+hl(36,22,9,4.5)
      +'<g class="pe-eyes"><g class="pe-eye" style="transform-origin:40px 40px"><ellipse cx="40" cy="40" rx="8" ry="10" fill="#0c0f12" transform="rotate(-15 40 40)"/><ellipse cx="37" cy="35.5" rx="2.4" ry="3" fill="#fff" opacity=".9"/><circle cx="42.5" cy="44" r="1.1" fill="#fff" opacity=".6"/></g><g class="pe-eye" style="transform-origin:60px 40px"><ellipse cx="60" cy="40" rx="8" ry="10" fill="#0c0f12" transform="rotate(15 60 40)"/><ellipse cx="57" cy="35.5" rx="2.4" ry="3" fill="#fff" opacity=".9"/><circle cx="62.5" cy="44" r="1.1" fill="#fff" opacity=".6"/></g></g>'
      +'<g class="pe-shut"><path d="M33 41q7 4 14 0M53 41q7 4 14 0" stroke="#0c0f12" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>'+smile(54,"#1d4a1b",4)},
    gogo:{n:"Gogo",d:["Chubby little dino","Dino kecil gembul"],svg:'<defs>'+g("gogo","b","#8ec98b")+blur("gogo")+'</defs>'
      +'<g class="pe-tail"><path d="M64 80c16 3 26-2 29-9-8 4-17 4-27 1z" fill="'+u("gogo","b")+'"/></g>'
      +'<ellipse cx="41" cy="90" rx="7.5" ry="6" fill="'+u("gogo","b")+'"/><ellipse cx="59" cy="90" rx="7.5" ry="6" fill="'+u("gogo","b")+'"/>'
      +arms(u("gogo","b"),70,5,7.5)+'<ellipse cx="50" cy="74" rx="19" ry="16" fill="'+u("gogo","b")+'"/><ellipse cx="50" cy="78" rx="11" ry="10" fill="#d8ecc6"/><path d="M42 74h16M42 79h16M43 84h14" stroke="#bcd9a8" stroke-width="1.2"/>'+ao("gogo",50,61,17,3.5)
      +'<g class="pe-ear"><path d="M32 22l5-10 5 8zM43 16l6-11 6 10zM56 18l5-10 4 9zM66 26l6-7 2 9z" fill="#5fa86a"/></g>'
      +'<ellipse cx="50" cy="40" rx="27" ry="23" fill="'+u("gogo","b")+'"/>'+hl(36,26,9,4.5)
      +eyes2(39,61,39)+blush(47,18)+'<circle cx="47" cy="45" r="1" fill="#2f5a2e"/><circle cx="53" cy="45" r="1" fill="#2f5a2e"/>'+smile(50)},
    rusa:{n:"Rusa",d:["Gentle mint deer","Rusa mint yang lembut"],svg:'<defs>'+g("rusa","b","#a6dcc6")+blur("rusa")+'</defs>'
      +'<rect x="41" y="83" width="7" height="12" rx="3.5" fill="'+u("rusa","b")+'"/><rect x="52" y="83" width="7" height="12" rx="3.5" fill="'+u("rusa","b")+'"/><rect x="41" y="91" width="7" height="4" rx="2" fill="#4b5a4a"/><rect x="52" y="91" width="7" height="4" rx="2" fill="#4b5a4a"/>'
      +arms(u("rusa","b"))+'<ellipse cx="50" cy="74" rx="17" ry="14" fill="'+u("rusa","b")+'"/><circle cx="43" cy="70" r="1.6" fill="#fff" opacity=".8"/><circle cx="57" cy="72" r="1.6" fill="#fff" opacity=".8"/><circle cx="50" cy="80" r="1.4" fill="#fff" opacity=".8"/>'+ao("rusa",50,61,15,3.5)
      +'<g class="pe-ear"><path d="M37 19C33 11 30 7 26 2M32 12l-8-1M30 8l1-7M63 19c4-8 7-12 11-17M68 12l8-1M70 8l-1-7" stroke="#4b5a4a" stroke-width="3" fill="none" stroke-linecap="round"/>'
      +'<ellipse cx="20" cy="33" rx="9" ry="4.5" fill="'+u("rusa","b")+'" transform="rotate(-22 20 33)"/><ellipse cx="80" cy="33" rx="9" ry="4.5" fill="'+u("rusa","b")+'" transform="rotate(22 80 33)"/><ellipse cx="20" cy="33" rx="5" ry="2.2" fill="#f4b9c4" transform="rotate(-22 20 33)"/><ellipse cx="80" cy="33" rx="5" ry="2.2" fill="#f4b9c4" transform="rotate(22 80 33)"/></g>'
      +'<ellipse cx="50" cy="40" rx="26" ry="23" fill="'+u("rusa","b")+'"/>'+hl(37,26,8,4)+'<ellipse cx="50" cy="50" rx="9" ry="6" fill="#d4f0e4"/>'
      +eyes2(40,60,40)+blush(47,17)+'<ellipse cx="50" cy="47.5" rx="2.6" ry="1.8" fill="#16141c"/>'+smile(51.5,null,2.5)},
    lumi:{n:"Lumi",d:["Shy little ghost","Hantu kecil pemalu"],svg:'<defs>'+g("lumi","b","#f1f4ff")+blur("lumi")+'</defs><g class="pe-arm-l"><ellipse cx="22" cy="60" rx="7" ry="10" fill="'+u("lumi","b")+'" transform="rotate(40 22 60)"/></g><g class="pe-arm-r"><ellipse cx="78" cy="60" rx="7" ry="10" fill="'+u("lumi","b")+'" transform="rotate(-40 78 60)"/></g><path d="M20 50c0-22 13-38 30-38s30 16 30 38v34c-5 0-5 6-10 6s-5-6-10-6-5 6-10 6-5-6-10-6-5 6-10 6-5-6-10-6z" fill="'+u("lumi","b")+'"/><path d="M22 80c4-2 8 2 8 2s4-4 10-2" stroke="#c8d0ea" stroke-width="2" fill="none" opacity=".6"/>'+hl(36,26,9,5,-25,.7)
      +eyes2(41,59,46)+blush(53,15)+smile(53,"#2b2f4a")},
  };
  /* efek "vinyl 3D": tiap bagian badan diberi lekuk timbul + kilau plastik lewat filter pencahayaan SVG (sekali di dokumen) */
  (function(){if(document.getElementById("pe-defs"))return;var d=document.createElementNS("http://www.w3.org/2000/svg","svg");d.id="pe-defs";d.setAttribute("aria-hidden","true");d.style.cssText="position:absolute;width:0;height:0;overflow:hidden";
    d.innerHTML='<defs><radialGradient id="pe-gloss" cx=".34" cy=".26" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset=".22" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></radialGradient>'
      +'<radialGradient id="pe-rim" cx=".42" cy=".38" r=".7"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></radialGradient>'
      +'<radialGradient id="pe-bounce" cx=".5" cy="1.05" r=".55"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';
    (document.body||document.documentElement).appendChild(d)})();
  /* tiap bagian berwarna diberi 3 lapis: kilau kiri-atas, bayangan tepi (bulat), pantulan cahaya lantai di bawah */
  function vinylize(root){if(!root)return;[].slice.call(root.querySelectorAll('ellipse,path,rect,circle')).forEach(function(el){var f=el.getAttribute("fill")||"";if(f.indexOf("url(#p")!==0||el.dataset.v)return;el.dataset.v="1";
      var ref=el.nextSibling;["pe-rim","pe-bounce","pe-gloss"].forEach(function(id){var c=el.cloneNode(false);c.setAttribute("fill","url(#"+id+")");c.removeAttribute("filter");c.setAttribute("pointer-events","none");c.dataset.v="1";c.removeAttribute("class");el.parentNode.insertBefore(c,ref)})})}
  window.IMP_PET_VINYL=vinylize;
  var KEYS=Object.keys(PETS);
  var SAY={hi:[["Hi boss!","Halo bos!"],["Let's go!","Ayo semangat!"],["Ready!","Siap kerja!"]],type:[["Typing fast!","Ngetiknya cepat!"],["Keep going!","Lanjutkan!"],["Nice work!","Mantap bos!"]],
    pet:[["Hehe ♥","Hehe ♥"],["That tickles!","Geli bos!"],["♥ ♥ ♥","♥ ♥ ♥"]],wake:[["I'm awake!","Aku bangun!"],["Back to work!","Ayo kerja lagi!"]],
    save:[["Saved! 🎉","Tersimpan! 🎉"],["Done, boss!","Beres bos!"],["Great job!","Kerja bagus!"]],right:[["Correct! 🧠","Benar! 🧠"],["Smart!","Pintar bos!"],["Nailed it!","Mantap!"]],
    wrong:[["Almost!","Hampir!"],["Try again 💪","Coba lagi 💪"],["You'll get it!","Pasti bisa!"]],study:[["Study time! 📚","Waktunya belajar! 📚"],["Let's learn!","Ayo belajar!"]],
    roam:[["La la la ♪","La la la ♪"],["Exploring…","Jalan-jalan…"],["Hmm…","Hmm…"],["*looks around*","*lihat-lihat*"]]};
  function pick(a){var x=a[Math.floor(Math.random()*a.length)];return T(x[0],x[1])}
  /* ---------- pilihan ---------- */
  function get(){var a=null,b=null;try{a=JSON.parse(localStorage.getItem(LS)||"null")}catch(_){}try{var c=JSON.parse(localStorage.getItem("imp-cache-v1")||"null");b=c&&c.pet}catch(_){}
    var w=(a&&b)?((+b.t||0)>(+a.t||0)?b:a):(a||b);var o=Object.assign({p:"rubah",z:"m",m:"diam",x:null,y:null},w||{});if(o.p!=="off"&&!PETS[o.p]&&!(o.p==="custom"&&o.img))o.p="rubah";return o}
  var cfg=get();
  function setCfg(o,sync){cfg=Object.assign({},cfg,o,{kind:"pet",t:Date.now()});try{localStorage.setItem(LS,JSON.stringify(cfg))}catch(_){}if(sync!==false&&window.IMP_DOC_SAVE)window.IMP_DOC_SAVE("pet",cfg)}
  /* ---------- tubuh ---------- */
  var box=null,bub=null,sleepT=0,sayT=0,typeN=0,typeT=0,lastKey=0;
  var SZ={s:124,m:160,l:200};
  function build(){
    if(box){box.remove();box=null}
    var cust=cfg.p==="custom"&&cfg.img;if(!PETS[cfg.p]&&!cust)return;
    box=document.createElement("div");box.id="imp-pet";box.className="pe pe-"+cfg.p+(cfg.m==="hidup"?" pe-live":"");box.setAttribute("role","img");box.setAttribute("aria-label",cust?T("Your character","Karakter Anda"):PETS[cfg.p].n);if(cust)box.classList.add("pe-custom");
    box.style.setProperty("--pz",(SZ[cfg.z]||96)+"px");
    box.innerHTML='<div class="pe-bub" hidden></div><div class="pe-zz" aria-hidden="true"><i>z</i><i>z</i><i>Z</i></div><div class="pe-hearts" aria-hidden="true"></div>'
      +'<button type="button" class="pe-x" title="'+T("Hide pet","Sembunyikan")+'" aria-label="'+T("Hide pet","Sembunyikan")+'">×</button>'
      +'<div class="pe-body">'+(cust?'<img class="pe-img" alt="" draggable="false" src="'+esc(cfg.img)+'">':'<svg viewBox="0 0 100 100" aria-hidden="true">'+PETS[cfg.p].svg+'</svg>')+'</div><div class="pe-shadow"></div>';
    document.body.appendChild(box);vinylize(box.querySelector("svg"));bub=box.querySelector(".pe-bub");place();wake(true);roamStart();
    setTimeout(function(){say(pick(SAY.hi))},900)}
  function floor(){var m=document.getElementById("mnav");if(m&&document.documentElement.classList.contains("mnav-on")){var t=m.getBoundingClientRect().top;if(t>0)return t-6}return innerHeight-4}
  function place(){if(!box)return;var w=box.offsetWidth||100,h=box.offsetHeight||100,mob=innerWidth<761;
    if(cfg.m==="hidup"){if(!box.style.left){box.style.right="auto";box.style.bottom="auto";box.style.left=(innerWidth-w-30)+"px";box.style.top=(innerHeight-h-(mob?100:30))+"px"}clampBox();return}
    if(cfg.x==null||cfg.y==null){box.style.left="";box.style.top="";box.style.right=(mob?12:22)+"px";box.style.bottom=(mob?Math.max(96,innerHeight-floor()):18)+"px";return}
    var x=Math.min(Math.max(4,cfg.x*innerWidth-w/2),innerWidth-w-4),y=Math.min(Math.max(4,cfg.y*innerHeight-h/2),floor()-h);
    box.style.right="auto";box.style.bottom="auto";box.style.left=x+"px";box.style.top=y+"px"}
  function cls(c,on,ms){if(!box)return;box.classList.toggle(c,on);if(on&&ms)setTimeout(function(){box&&box.classList.remove(c)},ms)}
  function say(t,ms){if(!bub)return;bub.textContent=t;bub.hidden=false;clearTimeout(sayT);sayT=setTimeout(function(){if(bub)bub.hidden=true},ms||2600)}
  function wake(silent){if(!box)return;var was=box.classList.contains("is-sleep");cls("is-sleep",false);clearTimeout(sleepT);sleepT=setTimeout(function(){cls("is-sleep",true);if(bub)bub.hidden=true},60000);if(was&&!silent)say(pick(SAY.wake),1800)}
  window.IMP_PET_WAKE=function(){wake(true)};
  function hop(){cls("is-hop",false);void (box&&box.offsetWidth);cls("is-hop",true,700)}
  /* ---------- reaksi ---------- */
  /* mata mengikuti kursor */
  var raf=0,mx=0,my=0;
  document.addEventListener("pointermove",function(e){mx=e.clientX;my=e.clientY;if(raf||!box)return;raf=requestAnimationFrame(function(){raf=0;if(!box)return;
    var r=box.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*.45,dx=mx-cx,dy=my-cy,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/260)*3.2;
    box.style.setProperty("--tilt",(Math.max(-1,Math.min(1,dx/400))*7).toFixed(1)+"deg");
    box.style.setProperty("--ex",(dx/d*k).toFixed(2)+"px");box.style.setProperty("--ey",(dy/d*k).toFixed(2)+"px");if(cfg.m!=="hidup")box.classList.toggle("pe-flip",dx<-40)})},{passive:true});
  /* bersemangat saat mengetik */
  document.addEventListener("keydown",function(e){if(!box||e.ctrlKey||e.metaKey||e.altKey||e.key.length>1&&e.key!=="Backspace"&&e.key!=="Enter")return;
    var t=e.target;if(!t||!(t.matches&&(t.matches("input,textarea,[contenteditable]")||t.isContentEditable)))return;
    wake();cls("is-type",true);clearTimeout(typeT);typeT=setTimeout(function(){cls("is-type",false)},700);
    if(cfg.m==="hidup"&&Date.now()-lastSeek>2500){lastSeek=Date.now();var rr=t.getBoundingClientRect();if(rr.width)goNear(rr,320)}
    var now=Date.now();typeN=now-lastKey<1500?typeN+1:1;lastKey=now;if(typeN===40){say(pick(SAY.type));typeN=0}},true);
  /* melompat & menyapa saat ganti menu */
  function menuName(){var h=(location.hash||"#overview").slice(1),a=document.querySelector('.nav a[data-tab="'+h+'"] .ni');return a?a.textContent.trim():""}
  addEventListener("hashchange",function(){if(!box)return;setTimeout(function(){if(cfg.m==="hidup")clampBox();else place()},120);wake();hop();var n=menuName();if(n)setTimeout(function(){say("→ "+n,1700)},120);
    var h=(location.hash||"").slice(1);if(h==="english"||h==="ielts")setTimeout(function(){say(pick(SAY.study),2000)},1900);
    if(cfg.m==="hidup"){var a=document.querySelector('.nav a[data-tab="'+h+'"]');if(a&&a.offsetParent&&innerWidth>=761){goNear(a.getBoundingClientRect(),420,true);clearTimeout(roamT);roamT=setTimeout(roamStep,3200)}}});
  /* ---------- mode hidup: berkeliaran di jendela Imperium ---------- */
  var roamT=0,lastSeek=0,walkT=0;
  function clampBox(){if(!box)return;var w=box.offsetWidth,h=box.offsetHeight,x=parseFloat(box.style.left)||0,y=parseFloat(box.style.top)||0;
    box.style.left=Math.min(Math.max(4,x),innerWidth-w-4)+"px";box.style.top=Math.min(Math.max(4,y),floor()-h)+"px"}
  function moveTo(x,y,speed){if(!box||drag)return;var w=box.offsetWidth,h=box.offsetHeight,mob=innerWidth<761;
    x=Math.min(Math.max(6,x),innerWidth-w-6);y=Math.min(Math.max(40,y),floor()-h-(mob?4:4));
    var x0=parseFloat(box.style.left)||x,y0=parseFloat(box.style.top)||y,d=Math.hypot(x-x0,y-y0);if(d<4)return;
    var ms=Math.max(350,d/(speed||140)*1000);if(!box.classList.contains("pe-custom"))box.classList.toggle("pe-flip",x<x0);
    box.style.setProperty("transition","left "+ms+"ms ease-in-out, top "+ms+"ms ease-in-out","important");box.style.left=x+"px";box.style.top=y+"px";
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
      c.x=Math.min(Math.max(6,c.x),innerWidth-w-6);c.y=Math.min(Math.max(40,c.y),floor()-h-4);var n=hits(c.x,c.y);if(n===0)return c;if(n<bh){bh=n;best=c}}return best}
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
  /* gerakan iseng tiap beberapa detik: melompat, bergoyang, meregang, berputar, menoleh */
  var idleT=0;function idle(){clearTimeout(idleT);idleT=setTimeout(function(){if(box&&!document.hidden&&!drag&&!box.classList.contains("is-sleep")&&Date.now()-lastKey>2000){
      var cust=box.classList.contains("pe-custom"),acts=cust?["is-wiggle","is-stretch","hop","is-bob"]:["is-wiggle","is-stretch","hop","is-bob","look"],a=acts[Math.floor(Math.random()*acts.length)];
      if(a==="hop")hop();else if(a==="look"){box.classList.toggle("pe-flip");setTimeout(function(){box&&box.classList.toggle("pe-flip")},1400)}else cls(a,true,1100);
      if(Math.random()<.15)say(pick(SAY.roam),1500)}idle()},3000+Math.random()*4000)}
  function roamStart(){idle();clearTimeout(roamT);if(cfg.m==="hidup")roamT=setTimeout(roamStep,900)}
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
  window.IMP_PET_SYNC=function(doc){if(!doc||(+doc.t||0)<=(+cfg.t||0))return;cfg=Object.assign({p:"rubah",z:"m",m:"diam",x:null,y:null},doc);if(cfg.p!=="off"&&!PETS[cfg.p]&&!(cfg.p==="custom"&&cfg.img))cfg.p="rubah";try{localStorage.setItem(LS,JSON.stringify(cfg))}catch(_){}build();renderCard()};
  /* ---------- Pengaturan › Teman layar ---------- */
  function renderCard(){var g=document.getElementById("pe-grid");if(!g)return;
    g.innerHTML=KEYS.map(function(k){var on=cfg.p===k;return '<button type="button" class="pe-tile'+(on?" on":"")+'" data-pet="'+k+'" aria-pressed="'+on+'"><span class="pe-mini pe pe-'+k+'"><span class="pe-body"><svg viewBox="0 0 100 100">'+PETS[k].svg.replace(/pg-/g,"pm-")+'</svg></span></span><b>'+PETS[k].n+(on?" ✓":"")+'</b><small>'+T(PETS[k].d[0],PETS[k].d[1])+"</small></button>"}).join("")
      +(cfg.img?'<button type="button" class="pe-tile'+(cfg.p==="custom"?" on":"")+'" data-pet="custom"><span class="pe-mini"><img src="'+esc(cfg.img)+'" alt=""></span><b>'+T("Yours","Punya Anda")+(cfg.p==="custom"?" ✓":"")+'</b><small>'+T("Uploaded character","Karakter yang diunggah")+"</small></button>":"")
      +'<label class="pe-tile pe-up"><span class="pe-mini">＋</span><b>'+T("Upload your own","Karakter sendiri")+'</b><small>'+T("PNG/JPG; plain backgrounds are removed automatically","PNG/JPG; latar polos dihapus otomatis")+'</small><input type="file" accept="image/*" data-pe-up hidden></label>'
      +'<button type="button" class="pe-tile pe-off'+(cfg.p==="off"?" on":"")+'" data-pet="off"><span class="pe-mini">🚫</span><b>'+T("Off","Mati")+'</b><small>'+T("No pet","Tanpa teman")+"</small></button>";
    g.querySelectorAll(".pe-mini svg").forEach(vinylize);
    var md=document.getElementById("pe-mode");if(md)md.innerHTML=[["diam",T("1 · Stay in corner","1 · Diam di pojok")],["hidup",T("2 · Alive (roams)","2 · Hidup (berkeliaran)")]].map(function(x){return '<button type="button" class="chip" data-pem="'+x[0]+'" aria-pressed="'+(cfg.m===x[0])+'">'+x[1]+"</button>"}).join("");
    var mh=document.getElementById("pe-mode-h");if(mh)mh.textContent=cfg.m==="hidup"?T("Wanders around the window, walks to where you type, cheers when you save something and reacts to your answers while studying.","Berkeliaran di jendela Imperium, mendatangi kotak yang sedang Anda ketik, bersorak saat Anda menyimpan sesuatu, dan bereaksi pada jawaban saat belajar."):T("Stays in its corner (drag to move it) and reacts from there.","Tetap di pojoknya (bisa diseret) dan bereaksi dari situ.");
    var z=document.getElementById("pe-size");if(z)z.innerHTML=[["s",T("Small","Kecil")],["m",T("Medium","Sedang")],["l",T("Large","Besar")]].map(function(x){return '<button type="button" class="chip" data-pez="'+x[0]+'" aria-pressed="'+(cfg.z===x[0])+'">'+x[1]+"</button>"}).join("")}
  /* unggah karakter sendiri: diperkecil (maks 360px), latar polos di tepi gambar dihapus (isi banjir dari tepi), dipotong rapat */
  function prepImg(file,cb){if(!/^image\//.test(file.type)){cb(null,T("That file is not an image.","File itu bukan gambar."));return}
    var im=new Image();im.onload=function(){var M=480,k=Math.min(1,M/Math.max(im.naturalWidth,im.naturalHeight)),W=Math.max(1,Math.round(im.naturalWidth*k)),H=Math.max(1,Math.round(im.naturalHeight*k));
      var cv=document.createElement("canvas");cv.width=W;cv.height=H;var x=cv.getContext("2d");x.drawImage(im,0,0,W,H);var d=x.getImageData(0,0,W,H),p=d.data;
      var hasA=false;for(var i=3;i<p.length;i+=16)if(p[i]<200){hasA=true;break}
      if(!hasA){var cs=[[0,0],[W-1,0],[0,H-1],[W-1,H-1]].map(function(q){var o=(q[1]*W+q[0])*4;return [p[o],p[o+1],p[o+2]]});
        var ref=cs.reduce(function(a,c){return [a[0]+c[0]/4,a[1]+c[1]/4,a[2]+c[2]/4]},[0,0,0]),uni=cs.every(function(c){return Math.abs(c[0]-ref[0])+Math.abs(c[1]-ref[1])+Math.abs(c[2]-ref[2])<60});
        if(uni){var seen=new Uint8Array(W*H),st=[],TOL=48;for(var xx=0;xx<W;xx++){st.push(xx,(H-1)*W+xx)}for(var yy=0;yy<H;yy++){st.push(yy*W,yy*W+W-1)}
          while(st.length){var n=st.pop();if(seen[n])continue;seen[n]=1;var o=n*4;if(Math.abs(p[o]-ref[0])+Math.abs(p[o+1]-ref[1])+Math.abs(p[o+2]-ref[2])>TOL)continue;p[o+3]=0;var px=n%W,py=(n-px)/W;
            if(px>0)st.push(n-1);if(px<W-1)st.push(n+1);if(py>0)st.push(n-W);if(py<H-1)st.push(n+W)}
          /* haluskan tepi: piksel di sebelah latar dibuat setengah transparan */
          for(var n2=0;n2<W*H;n2++){if(p[n2*4+3]===0)continue;var a=n2%W,b=(n2-a)/W;if((a>0&&p[(n2-1)*4+3]===0)||(a<W-1&&p[(n2+1)*4+3]===0)||(b>0&&p[(n2-W)*4+3]===0)||(b<H-1&&p[(n2+W)*4+3]===0))p[n2*4+3]=140}
          x.putImageData(d,0,0)}}
      var x0=W,y0=H,x1=0,y1=0;for(var yy2=0;yy2<H;yy2++)for(var xx2=0;xx2<W;xx2++)if(p[(yy2*W+xx2)*4+3]>20){if(xx2<x0)x0=xx2;if(xx2>x1)x1=xx2;if(yy2<y0)y0=yy2;if(yy2>y1)y1=yy2}
      if(x1<=x0||y1<=y0){x0=0;y0=0;x1=W-1;y1=H-1}var cw=x1-x0+1,ch=y1-y0+1,S=Math.max(cw,ch),o2=document.createElement("canvas");o2.width=o2.height=S;
      o2.getContext("2d").drawImage(cv,x0,y0,cw,ch,Math.round((S-cw)/2),S-ch,cw,ch);var url=o2.toDataURL("image/webp",.88);if(url.indexOf("data:image/webp")!==0)url=o2.toDataURL("image/png");cb(url)};
    im.onerror=function(){cb(null,T("The image could not be read.","Gambar tidak bisa dibaca."))};im.src=URL.createObjectURL(file)}
  function card(){var host=document.getElementById("tab-pengaturan");if(!host||document.getElementById("pe-card"))return;
    var c=document.createElement("div");c.className="setcard";c.id="pe-card";
    c.innerHTML='<h3 class="set-h">'+T("Screen buddy","Teman layar")+'</h3><p class="hint">'+T("A small character in the corner that blinks, follows your cursor, gets excited when you type, hops when you switch menus and naps when you are away. Click to pet it, drag to move it.","Karakter kecil di pojok layar: berkedip, matanya mengikuti kursor, ikut semangat saat Anda mengetik, melompat saat ganti menu, dan tidur kalau ditinggal. Klik untuk mengelus, seret untuk memindahkan.")+'</p>'
      +'<div class="pe-grid" id="pe-grid"></div><div class="set-row"><span class="set-lab">'+T("Mode","Mode")+'</span><div class="filters" id="pe-mode"></div><p class="hint" id="pe-mode-h"></p></div><div class="set-row"><span class="set-lab">'+T("Size","Ukuran")+'</span><div class="filters" id="pe-size"></div></div>'
      +'<div class="actions"><button type="button" class="ghost" data-pe-reset>'+T("Back to the corner","Kembalikan ke pojok")+"</button></div>";
    var anchor=document.getElementById("sp-card")||host.querySelector("#imp-iconcard")||host.querySelector("footer");host.insertBefore(c,anchor||null);renderCard();
    c.addEventListener("change",function(e){var f=e.target.closest("[data-pe-up]");if(!f||!f.files||!f.files[0])return;var h=c.querySelector(".hint");if(h)h.dataset.o=h.dataset.o||h.textContent;
      prepImg(f.files[0],function(url,err){if(!url){if(h)h.textContent=err;return}setCfg({p:"custom",img:url});build();renderCard();if(h&&h.dataset.o)h.textContent=h.dataset.o})});
    c.addEventListener("click",function(e){var b=e.target.closest("[data-pet]");if(b){setCfg({p:b.dataset.pet});build();renderCard();return}
      var m=e.target.closest("[data-pem]");if(m){setCfg({m:m.dataset.pem});build();renderCard();return}
      var z=e.target.closest("[data-pez]");if(z){setCfg({z:z.dataset.pez});if(box){box.style.setProperty("--pz",SZ[cfg.z]+"px");place();hop()}renderCard();return}
      if(e.target.closest("[data-pe-reset]")){setCfg({x:null,y:null,m:"diam"});build();renderCard()}})}
  addEventListener("hashchange",function(){if((location.hash||"")==="#pengaturan"){card();renderCard()}});
  addEventListener("imp-lang",function(){var c=document.getElementById("pe-card");if(c){c.remove();card()}});
  function start(){build();card()}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
