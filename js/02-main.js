(function(){var sp=document.getElementById("imp-splash");
/* gaya loading pilihan (Pengaturan › Animasi loading); disimpan di perangkat + akun (dokumen "splash") */
try{var ls=JSON.parse(localStorage.getItem("imp-splash-style")||"null"),cc=JSON.parse(localStorage.getItem("imp-cache-v1")||"null"),cs=cc&&cc.splash,w=(ls&&cs)?((+cs.t||0)>(+ls.t||0)?cs:ls):(ls||cs);sp.setAttribute("data-sp",w&&w.s||"orbit")}catch(e){sp.setAttribute("data-sp","orbit")}
try{var st=sp.querySelector(".sp-t");st.innerHTML=st.textContent.split("").map(function(ch,i){return '<span style="--i:'+i+'">'+ch+'</span>'}).join("");var bg0=localStorage.getItem("imp-theme-bg");if(bg0)sp.style.setProperty("--spl-bg",bg0)}catch(e){}
try{var t=localStorage.getItem("imp-theme-bg");if(t)sp.style.setProperty("--spl-bg",t);var a=JSON.parse(localStorage.getItem("imp-icon-v1")||"null"),c=JSON.parse(localStorage.getItem("imp-cache-v1")||"null"),s=c&&c.appicon,o=(a&&s)?((+s.t||0)>(+a.t||0)?s:a):(a||s);if(o&&!o.off&&o.i512)document.getElementById("imp-splash-img").src=o.i512}catch(e){}
var t0=Date.now(),done=false;function hide(){if(done)return;done=true;var w=Math.max(0,900-(Date.now()-t0));setTimeout(function(){sp.classList.add("out");setTimeout(function(){sp.remove()},600)},w)}
window.addEventListener("load",function(){setTimeout(hide,150)});setTimeout(hide,5000);
var iv=setInterval(function(){if(document.getElementById("imp-login")){clearInterval(iv);hide()}if(done)clearInterval(iv)},100)})()
