/* ================= v81 · 🩺 saúde dos dados: memória medida como está guardada =================
   Com a memória comprimida, o getItem devolve o texto original (maior). Para medir o espaço ocupado a sério,
   zeHealth passa a contar o que está mesmo guardado. O limite real do Chrome é ~10 MB (contado assim);
   os avisos continuam aos 70 % e 90 % como antes (3,5 e 4,5 de 5). */
zeHealth = (function (prev) {
  return function () {
    const H = prev.apply(this, arguments);
    try {
      if (window.__lzRawGet) { let n = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); n += (k.length + (window.__lzRawGet(k) || '').length) * 2; } H.realBytes = n; H.bytes = n / 2; }
    } catch (e) {}
    return H;
  };
})(zeHealth);
zeHealthHTML = (function (prev) {
  return function () {
    let s = prev.apply(this, arguments);
    try { const H = zeHealth(); if (H.realBytes != null) s = s.replace(/\d+,\d MB de ~5 MB/, (H.realBytes / 1048576).toFixed(1).replace('.', ',') + ' MB de ~10 MB'); } catch (e) {}
    return s;
  };
})(zeHealthHTML);
