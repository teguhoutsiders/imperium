/* ==== Koreksi Teguh 2026-11-29 ====
   Angka otomatis bertitik saat diketik: 10000 → 10.000 (titik = pemisah ribuan, koma = desimal, sesuai cara baca Indonesia).
   Berlaku untuk semua kotak angka uang/nilai (inputmode numeric/decimal), termasuk yang dibuat belakangan (event input di document).
   Kotak type="number" (tahun, tanggal, persen, menit) sengaja tidak diubah: browser menolak titik di sana dan "2.030" untuk tahun justru salah.
   Pembaca angka yang sudah ada (parseAmt di 04, num di 27) memang membuang titik dan membaca koma sebagai desimal, jadi nilai tersimpan tetap benar. */
(function () {
  "use strict";
  var SEL = 'input[inputmode="numeric"]:not([type="number"]),input[inputmode="decimal"]:not([type="number"])';
  function group(d) { return d.replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  /* ubah teks mentah jadi bentuk bertitik; desimal boleh (pakai koma), minus di depan boleh */
  function fmt(raw) {
    var s = String(raw == null ? "" : raw), neg = /^\s*[-−]/.test(s);
    var i = s.indexOf(","), ip = (i < 0 ? s : s.slice(0, i)).replace(/\D/g, ""), fp = i < 0 ? null : s.slice(i + 1).replace(/\D/g, "");
    ip = ip.replace(/^0+(?=\d)/, "");
    if (!ip && fp == null) return neg ? "-" : "";
    return (neg ? "-" : "") + group(ip || "0") + (fp == null ? "" : "," + fp);
  }
  /* jumlah karakter "berarti" (angka, koma, minus) sebelum posisi kursor, supaya kursor tidak lompat */
  function sig(s, n) { var c = 0; for (var k = 0; k < n && k < s.length; k++) if (/[\d,\-−]/.test(s[k])) c++; return c; }
  function posOf(s, c) { if (c <= 0) return 0; for (var k = 0, n = 0; k < s.length; k++) { if (/[\d,\-−]/.test(s[k])) n++; if (n >= c) return k + 1; } return s.length; }
  var busy = false;
  function apply(el, keepCaret, typedDot) {
    var v = el.value, at = null; try { at = el.selectionStart; } catch (_) {}
    /* kotak desimal (nilai KPI dll): titik yang baru diketik dianggap koma desimal, mis. 12.5 → 12,5 */
    if (typedDot && at > 0 && v[at - 1] === "." && v.indexOf(",") < 0 && el.getAttribute("inputmode") === "decimal") v = v.slice(0, at - 1) + "," + v.slice(at);
    var out = fmt(v);
    if (out === el.value) return;
    var c = at == null ? null : sig(v, at);
    busy = true; el.value = out; busy = false;
    if (keepCaret && c != null && document.activeElement === el) { var p = posOf(out, c); try { el.setSelectionRange(p, p); } catch (_) {} }
  }
  document.addEventListener("input", function (e) {
    if (busy) return; var el = e.target;
    if (!el || !el.matches || !el.matches(SEL) || el.closest("#xl-host,#tb-host")) return;
    if (e.isComposing) return;
    apply(el, true, e.data === ".");
  }, true);
  /* nilai yang diisi lewat kode (mis. form ubah data) juga dirapikan saat kotak disentuh */
  document.addEventListener("focusin", function (e) { var el = e.target; if (el && el.matches && el.matches(SEL) && el.value) apply(el, false); }, true);
  window.IMP_NUM_FMT = fmt;
})();
