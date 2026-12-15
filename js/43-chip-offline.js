/* Penanda kecil "Offline" saat tak ada internet. Catatan tetap bisa dibuka dan diubah; data tersimpan di perangkat. */
(function(){
  var chip=null;
  function ada(){if(chip)return chip;chip=document.createElement("div");chip.id="imp-offline-chip";chip.setAttribute("role","status");
    chip.style.cssText="position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:9000;padding:5px 12px;border-radius:999px;font:600 12px Inter,system-ui,sans-serif;background:#2b2f3a;color:#ffd98a;box-shadow:0 2px 10px rgba(0,0,0,.35);display:none;pointer-events:none";
    chip.textContent="Offline · catatan tetap bisa dibuka";document.body.appendChild(chip);return chip}
  function tampil(){var c=ada();c.style.display=navigator.onLine===false?"block":"none"}
  window.addEventListener("online",tampil);window.addEventListener("offline",tampil);
  if(document.body)tampil();else document.addEventListener("DOMContentLoaded",tampil);
})();
