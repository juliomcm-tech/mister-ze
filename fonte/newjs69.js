/* ================= v82 · 🔋 Europa: o que o estudo de 13/12 mostrou (fase 1 — só notas, as contas não mudam) =================
   Estudo de 42 478 jogos (8 ligas, 2012/13–2026/27, odds de fecho):
   · o favorito que VEM de um jogo europeu (≤3 dias) ganhou ~4 pontos acima do que as casas davam (70,0% vs 65,5%, n=1558),
     mais depois de eliminatórias (74,3% vs 65,9%, n=540); igual em 2012–19 e 2019–26 e nas 7 ligas;
   · ter jogo europeu A SEGUIR não fez o favorito render menos (as poupanças já estão nas odds).
   Por isso:
   1) «risco de poupanças» deixa de baixar a confiança — fica só como nota (com o que o estudo diz);
   2) nota nova «🔋 vem de jogo europeu» quando uma das equipas jogou para a UEFA há ≤3 dias;
   3) o diário guarda essa marca (it.eu) para confirmarmos com jogos novos até maio. Se confirmar → fase 2 (aí sim, nas contas). */
const ZE_EU_PREV = new Map();
async function zeEuroPrev(id, kick) {
  if (!id || !kick) return null;
  const ck = id + '|' + kick.toISOString().slice(0, 10), c = ZE_EU_PREV.get(ck);
  if (c && Date.now() - c.t < 6 * 3600e3) return c.v;
  let v = null;
  try {
    const j = await fetchJSON(`https://site.api.espn.com/apis/site/v2/sports/soccer/all/teams/${id}/schedule`);
    const dia = t => Math.floor(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()) / 864e5);
    const k0 = dia(kick);
    for (const e of (j.events || [])) {
      const slug = (e.league && e.league.slug) || '', st = e.competitions && e.competitions[0] && e.competitions[0].status && e.competitions[0].status.type;
      if (!/^uefa\./.test(slug) || !st || st.state !== 'post') continue;
      const t = new Date(e.date), dd = k0 - dia(t);
      if (dd >= 1 && dd <= 3 && (!v || dd < v.dias)) v = { slug, dias: dd, elim: [2, 3, 4, 5].includes(t.getUTCMonth() + 1) };
    }
  } catch (e) { v = null; }
  ZE_EU_PREV.set(ck, { t: Date.now(), v });
  return v;
}
const ZE_EU_NOME = { 'uefa.champions': 'Champions', 'uefa.europa': 'Liga Europa', 'uefa.europa.conf': 'Liga Conferência' };
zeStudy = (function (prev) {
  return async function (m, status) {
    const st = await prev.apply(this, arguments);
    try {
      if (st && !st.offline && m.espn && m.espn.h && m.espn.a && !/^uefa/.test(m.espn.code || '') && st.euT == null) {
        const kick = kickOf(m);
        const [h, a] = await Promise.all([zeEuroPrev(m.espn.h, kick), zeEuroPrev(m.espn.a, kick)]);
        st.euH = h; st.euA = a; st.euT = Date.now();
        try { MODEL_CACHE.clear(); ZE_MODEL_CACHE.clear(); } catch (e) {}
      }
    } catch (e) {}
    return st;
  };
})(zeStudy);
modelo = (function (prev) {
  return function (m) {
    const r = prev.apply(this, arguments);
    try {
      if (!r || !r.trace || r._eu82) return r;
      const out = { ...r, _eu82: true, trace: r.trace.map(t => ({ ...t })) };
      // 1) poupanças: deixa de baixar a confiança
      const ci = out.trace.findIndex(t => t.k === 'Confiança');
      if (ci >= 0 && /risco de poupanças/.test(out.trace[ci].txt)) {
        const outras = out.trace[ci].txt.replace(/<b>[^<]*<\/b>( — )?/, '').split(' · ').filter(x => x && x !== 'risco de poupanças');
        if (!outras.length && out.conf === 'média') {
          out.conf = 'alta';
          out.trace[ci] = { k: 'Confiança', txt: '<b>alta</b>' };
        } else {
          out.trace[ci] = { k: 'Confiança', txt: out.trace[ci].txt.replace(/ · risco de poupanças|risco de poupanças · |risco de poupanças/, '') };
        }
      }
      const cal = out.trace.find(t => t.k === 'Calendário');
      if (cal) cal.txt = cal.txt.replace('→ pode haver poupanças. Confirma os onzes antes de apostar.', '→ pode haver poupanças, mas em 42 mil jogos isso não fez o favorito render menos (as casas já contam com isso). Confirma os onzes.');
      // 2) vem de jogo europeu
      const st = studyFor(m);
      if (st && (st.euH || st.euA)) {
        const fr = [st.euH ? [m.home, st.euH] : null, st.euA ? [m.away, st.euA] : null].filter(Boolean)
          .map(([n, e]) => `${esc(n)} jogou para a ${ZE_EU_NOME[e.slug] || 'UEFA'} há ${e.dias} dia${e.dias > 1 ? 's' : ''}${e.elim ? ' (eliminatória)' : ''}`);
        out.trace.push({ k: '🔋 Europa', txt: `${fr.join(' e ')}. No estudo de 42 mil jogos, o favorito que vem de um jogo europeu ganhou cerca de 4 pontos acima do que as casas davam (mais depois de eliminatórias). <i>Só nota — não mexe nas contas; estamos a confirmar até maio.</i>` });
      }
      return out;
    } catch (e) { return r; }
  };
})(modelo);
// 3) o diário guarda a marca, para o estudo de confirmação
diarySnap = (function (prev) {
  return function (m, d) {
    const D = d || diaryLoad(), key = diaryKey(m);
    const ch = prev(m, D);
    try {
      const it = D.items[key], st = studyFor(m);
      if (it && !it.res && st && st.euT != null) {
        const eu = { h: st.euH ? st.euH.dias : null, a: st.euA ? st.euA.dias : null };
        if (JSON.stringify(it.eu || null) !== JSON.stringify(eu)) { it.eu = eu; if (!d) diarySave(D); }
      }
    } catch (e) {}
    return ch;
  };
})(diarySnap);
