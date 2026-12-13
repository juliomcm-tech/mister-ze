/* ================= v83 · 🔒 Opinião gravada: ver todos os jogos e ordenar por hora ou por % =================
   Só apresentação: o diário, as contas e o cérebro do Zé não mudam. A lista «jogos por jogar» do Diário mostrava 8 e
   «… e mais N»; agora tem «Ver todos» e dois botões pequenos para ordenar (🕒 hora / 📈 %).
   Se a lista original mudar de forma, fica a original (não estraga nada). */
let ZE_OG_ALL = false, ZE_OG_ORD = 'hora';
function zeOgSet(k, v) { if (k === 'all') ZE_OG_ALL = !!v; else ZE_OG_ORD = v; try { renderDiary(); } catch (e) {} }
diaryPendHTML = (function (prev) {
  return function () {
    const h = prev.apply(this, arguments);
    try {
      const S = diaryPendSplit(); if (!S.next.length) return h;
      // a mesma linha da v63 (copiada), para o aspeto ficar igual
      const when = x => { const d = new Date(x.kick); return d.toLocaleDateString('pt-PT', { weekday: 'short', day: '2-digit', month: '2-digit' }).replace(/\./g, '') + ' ' + finHM(d); };
      const row = (x, ic) => `<div style="font-size:.8rem;padding:4px 0;border-top:1px solid var(--line2);line-height:1.4;">${ic} <b>${esc(x.home)} vs ${esc(x.away)}</b> <span class="muted">· ${esc(x.league || x.code || '')} · ${when(x)}</span><br><span class="muted">${x.pick ? `${esc(x.pick.label)} ${pct(x.pick.p)}` : 'sem aposta segura'}${x.cs ? ` · 🎯 placar previsto <b>${esc(x.cs)}</b>` : ''}${x.value ? ` · 💶 valor em ${esc(marketName(x.value.k, x))} @ ${x.value.odd}` : ''}${x.studied ? ' 🧠' : ''}</span></div>`;
      const L0 = S.next;
      const velho = `<div style="margin-top:10px;"><b>🔒 Opinião gravada · jogos por jogar (${L0.length})</b>${L0.slice(0, 8).map(x => row(x, '⏳')).join('')}${L0.length > 8 ? `<div class="muted" style="font-size:.74rem;padding-top:4px;">… e mais ${L0.length - 8}</div>` : ''}</div>`;
      if (!h.startsWith(velho)) return h;
      const t = x => Date.parse(x.kick) || 0, p = x => (x.pick ? x.pick.p : -1);
      const L = ZE_OG_ORD === 'pct' ? [...L0].sort((a, b) => p(b) - p(a) || t(a) - t(b)) : L0;
      const show = ZE_OG_ALL ? L : L.slice(0, 8);
      const pill = (on, txt, js) => `<button type="button" class="btn btn-sm" style="padding:2px 9px;font-size:.72rem;${on ? 'font-weight:800;outline:2px solid currentColor;' : 'opacity:.75;'}" onclick="${js}">${txt}</button>`;
      const novo = `<div style="margin-top:10px;"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><b style="flex:1 1 auto;">🔒 Opinião gravada · jogos por jogar (${L.length})</b>${pill(ZE_OG_ORD === 'hora', '🕒 hora', "zeOgSet('ord','hora')")}${pill(ZE_OG_ORD === 'pct', '📈 %', "zeOgSet('ord','pct')")}</div>`
        + show.map(x => row(x, '⏳')).join('')
        + (L.length > 8 ? `<div style="padding-top:6px;"><button type="button" class="btn btn-sm" onclick="zeOgSet('all',${!ZE_OG_ALL})">${ZE_OG_ALL ? 'Mostrar menos' : `Ver todos (mais ${L.length - 8})`}</button></div>` : '')
        + '</div>';
      return novo + h.slice(velho.length);
    } catch (e) { return h; }
  };
})(diaryPendHTML);
