/* ==== Teman layar: mode musik (Teguh 2026-12-01) ====
   Browser tidak bisa membaca suara aplikasi lain tanpa izin, jadi ada 2 cara "mendengar":
   1) Suara sistem (laptop, Chrome/Edge): getDisplayMedia → pilih "Seluruh layar" + centang "Bagikan audio sistem".
      Video langsung dibuang; yang dipakai hanya audionya.
   2) Mikrofon (laptop & HP): menangkap musik dari speaker.
   Suara dianalisis (AnalyserNode): energi bass → deteksi ketukan. Teman layar bergoyang mengikuti irama,
   melompat kecil di tiap ketukan, mengeluarkan not balok ♪♫, dan ada equalizer kecil di bawahnya.
   Tidak ada suara yang direkam atau disimpan. */
(function(){
  "use strict";
  var T=function(en,id){return document.documentElement.lang==="id"?id:en};
  var ctx=null,an=null,src=null,stream=null,raf=0,buf=null,hist=[],lastNote=0,lastBeat=0,mode="",quietSince=0;
  function pet(){return document.getElementById("imp-pet")}
  function eq(p){var e=p.querySelector(".pm-eq");if(!e){e=document.createElement("div");e.className="pm-eq";e.innerHTML="<i></i><i></i><i></i><i></i><i></i><i></i><i></i>";p.appendChild(e)}return e}
  function note(p,big){var n=document.createElement("span");n.className="pm-note";var SY=["♪","♫","♬","♩","🎵","🎶","♪","♫"];n.textContent=SY[Math.floor(Math.random()*SY.length)];
    var side=Math.random()<.5?-1:1;n.style.left=(side<0?(-6+Math.random()*22):(78+Math.random()*22))+"%";n.style.bottom=(35+Math.random()*45)+"%";
    n.style.setProperty("--dx",(side*(25+Math.random()*55)).toFixed(0)+"px");n.style.fontSize=(big?30+Math.random()*8:20+Math.random()*10).toFixed(0)+"px";n.style.setProperty("--rot",((Math.random()-.5)*50).toFixed(0)+"deg");
    n.style.color=["#ff7eb6","#7ee0ff","#ffd36b","#9dff9a","#c39bff"][Math.floor(Math.random()*5)];p.appendChild(n);setTimeout(function(){n.remove()},1800)}
  function loop(){raf=requestAnimationFrame(loop);var p=pet();if(!an)return;an.getByteFrequencyData(buf);
    var n=buf.length,bass=0,mid=0,hi=0,i;for(i=1;i<8;i++)bass+=buf[i];bass/=7;for(i=8;i<60;i++)mid+=buf[i];mid/=52;for(i=60;i<200;i++)hi+=buf[i];hi/=140;
    var lvl=(bass*.5+mid*.35+hi*.15)/255;hist.push(bass);if(hist.length>43)hist.shift();var avg=hist.reduce(function(a,b){return a+b},0)/hist.length,now=performance.now();
    var playing=lvl>.06;if(!playing){if(!quietSince)quietSince=now}else quietSince=0;
    if(!p)return;p.classList.toggle("is-dance",playing||(quietSince&&now-quietSince<1500));p.style.setProperty("--lvl",lvl.toFixed(3));
    var e=eq(p),bars=e.children,bands=[2,5,10,20,40,80,140];for(i=0;i<bars.length;i++){var v=buf[bands[i]]/255;bars[i].style.transform="scaleY("+Math.max(.08,v).toFixed(2)+")"}e.classList.toggle("on",playing);
    if(playing&&bass>avg*1.28&&bass>110&&now-lastBeat>260){lastBeat=now;p.classList.remove("is-beat");void p.offsetWidth;p.classList.add("is-beat");note(p,true);note(p,false);
      if(window.IMP_PET_WAKE)window.IMP_PET_WAKE()}
    /* aliran not terus-menerus selama musik terdengar: makin keras musiknya, makin rapat */
    if(playing&&now-lastNote>Math.max(120,380-lvl*700)&&p.querySelectorAll(".pm-note").length<28){lastNote=now;note(p,false)}}
  function stop(silent){cancelAnimationFrame(raf);raf=0;if(stream)stream.getTracks().forEach(function(t){t.stop()});stream=null;if(src)try{src.disconnect()}catch(_){}src=null;an=null;mode="";
    var p=pet();if(p){p.classList.remove("is-dance","is-beat");var e=p.querySelector(".pm-eq");if(e)e.remove()}render();if(!silent)msg(T("Music mode stopped.","Mode musik dimatikan."))}
  function begin(s,m){stream=s;mode=m;var tr=s.getAudioTracks();if(!tr.length){s.getTracks().forEach(function(t){t.stop()});stream=null;mode="";
      msg(T("No audio was shared. Choose \"Entire screen\" and tick \"Share system audio\".","Tidak ada audio yang dibagikan. Pilih \"Seluruh layar\" lalu centang \"Bagikan audio sistem\"."));render();return}
    s.getVideoTracks().forEach(function(t){t.stop()});tr[0].addEventListener("ended",function(){stop()});
    ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume&&ctx.resume();src=ctx.createMediaStreamSource(new MediaStream(tr));an=ctx.createAnalyser();an.fftSize=1024;an.smoothingTimeConstant=.72;src.connect(an);
    buf=new Uint8Array(an.frequencyBinCount);hist=[];if(!raf)loop();render();msg(m==="sys"?T("Listening to system audio. Play some music!","Mendengarkan suara sistem. Putar musiknya!"):T("Listening through the microphone. Play music from your speaker!","Mendengarkan lewat mikrofon. Putar musik dari speaker!"))}
  function startSys(){if(!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia){msg(T("This browser cannot share system audio. Use the microphone option.","Browser ini tidak bisa berbagi suara sistem. Pakai pilihan mikrofon."));return}
    navigator.mediaDevices.getDisplayMedia({video:true,audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false},systemAudio:"include",selfBrowserSurface:"exclude"})
      .then(function(s){stop(true);begin(s,"sys")}).catch(function(){msg(T("Sharing was cancelled.","Berbagi dibatalkan."))})}
  function startMic(){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){msg(T("Microphone is not available here.","Mikrofon tidak tersedia di sini."));return}
    navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}}).then(function(s){stop(true);begin(s,"mic")})
      .catch(function(){msg(T("Microphone permission was denied.","Izin mikrofon ditolak."))})}
  /* ---------- Pengaturan › Teman layar › Mode musik ---------- */
  function msg(t){var m=document.getElementById("pm-msg");if(m)m.textContent=t}
  function render(){var b=document.getElementById("pm-box");if(!b)return;var hasSys=!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia)&&innerWidth>=761;
    b.querySelector(".pm-act").innerHTML=mode?'<span class="pm-live">● '+(mode==="sys"?T("Listening: system audio","Mendengarkan: suara sistem"):T("Listening: microphone","Mendengarkan: mikrofon"))+'</span><button type="button" class="ghost" data-pm="stop">'+T("Stop","Matikan")+"</button>"
      :(hasSys?'<button type="button" class="primary" data-pm="sys">🎧 '+T("Listen to system audio","Dengarkan suara laptop")+"</button>":"")+'<button type="button" class="'+(hasSys?"ghost":"primary")+'" data-pm="mic">🎤 '+T("Listen via microphone","Dengarkan lewat mikrofon")+"</button>"}
  function build(){var c=document.getElementById("pe-card");if(!c||document.getElementById("pm-box"))return;var d=document.createElement("div");d.id="pm-box";d.className="pm-box";
    d.innerHTML='<div class="set-lab">'+T("Music mode","Mode musik")+'</div><p class="hint">'+T("Your buddy dances to the music playing on your device, with notes and a small equalizer. Laptop: click “Listen to system audio”, choose Entire screen and tick “Share system audio”. Phone: use the microphone and play music from the speaker. Nothing is recorded or saved.","Teman layar ikut bergoyang mengikuti musik yang diputar di perangkat Anda, lengkap dengan not balok dan equalizer kecil. Laptop: klik “Dengarkan suara laptop”, pilih Seluruh layar lalu centang “Bagikan audio sistem”. HP: pakai mikrofon dan putar musik dari speaker. Tidak ada suara yang direkam atau disimpan.")+'</p><div class="actions pm-act"></div><p class="hint pm-msg" id="pm-msg" role="status"></p>';
    var a=c.querySelector(".actions");c.insertBefore(d,a||null);render();
    d.addEventListener("click",function(e){var b=e.target.closest("[data-pm]");if(!b)return;if(b.dataset.pm==="sys")startSys();else if(b.dataset.pm==="mic")startMic();else stop()})}
  setInterval(function(){if((location.hash||"")==="#pengaturan")build()},800);
  addEventListener("imp-lang",function(){var d=document.getElementById("pm-box");if(d){d.remove();build()}});
})();
