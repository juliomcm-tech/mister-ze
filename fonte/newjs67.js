/* ================= v81 · 🗜️ memória comprimida (corre no <head>, logo a seguir às contas) =================
   Este ficheiro NÃO vai no fim como os outros: o build.py põe-no no <head>, depois do bloco das contas, para que
   tudo o que a app lê já passe por aqui. Por cima do getItem/setItem das contas (que continuam iguais) põe só isto:
   ao gravar, as chaves grandes do Zé (ze_…, dossie_…) ficam comprimidas; ao ler, devolve o texto original.
   O diário e o boletim seguro (que o Boss lê) só são comprimidos quando o Boss já sabe ler.
   As cópias de segurança (ficheiro e Gist) continuam em texto normal: são feitas com lsGet, que já recebe o original. */
/* ===== Memória comprimida (v1) — Mister Zé =====
   Todos os Misters partilham ~10 MB de localStorage. Aqui os dados grandes ficam guardados comprimidos (~10x menos espaço);
   o conteúdo é exatamente o mesmo. Lê sempre os dois formatos (antigo e comprimido).
   Regras de segurança:
   · só comprime chaves desta app (ze_, dossie_…) com mais de 2000 caracteres;
   · antes de gravar, descomprime e confirma que fica igual, letra a letra; se não ficar, grava como antes;
   · uma chave que outra app lê (ex.: a ficha que o Boss lê) só é comprimida quando essa app já sabe ler (marca «lz_ok_<app>»).
   LZString: lz-string 1.5.0, © 2013 pieroxy, licença MIT. */
var LZString=function(){var r=String.fromCharCode,o="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",e={};function t(r,o){if(!e[r]){e[r]={};for(var n=0;n<r.length;n++)e[r][r.charAt(n)]=n}return e[r][o]}var i={compressToBase64:function(r){if(null==r)return"";var n=i._compress(r,6,function(r){return o.charAt(r)});switch(n.length%4){default:case 0:return n;case 1:return n+"===";case 2:return n+"==";case 3:return n+"="}},decompressFromBase64:function(r){return null==r?"":""==r?null:i._decompress(r.length,32,function(n){return t(o,r.charAt(n))})},compressToUTF16:function(o){return null==o?"":i._compress(o,15,function(o){return r(o+32)})+" "},decompressFromUTF16:function(r){return null==r?"":""==r?null:i._decompress(r.length,16384,function(o){return r.charCodeAt(o)-32})},compressToUint8Array:function(r){for(var o=i.compress(r),n=new Uint8Array(2*o.length),e=0,t=o.length;e<t;e++){var s=o.charCodeAt(e);n[2*e]=s>>>8,n[2*e+1]=s%256}return n},decompressFromUint8Array:function(o){if(null==o)return i.decompress(o);for(var n=new Array(o.length/2),e=0,t=n.length;e<t;e++)n[e]=256*o[2*e]+o[2*e+1];var s=[];return n.forEach(function(o){s.push(r(o))}),i.decompress(s.join(""))},compressToEncodedURIComponent:function(r){return null==r?"":i._compress(r,6,function(r){return n.charAt(r)})},decompressFromEncodedURIComponent:function(r){return null==r?"":""==r?null:(r=r.replace(/ /g,"+"),i._decompress(r.length,32,function(o){return t(n,r.charAt(o))}))},compress:function(o){return i._compress(o,16,function(o){return r(o)})},_compress:function(r,o,n){if(null==r)return"";var e,t,i,s={},u={},a="",p="",c="",l=2,f=3,h=2,d=[],m=0,v=0;for(i=0;i<r.length;i+=1)if(a=r.charAt(i),Object.prototype.hasOwnProperty.call(s,a)||(s[a]=f++,u[a]=!0),p=c+a,Object.prototype.hasOwnProperty.call(s,p))c=p;else{if(Object.prototype.hasOwnProperty.call(u,c)){if(c.charCodeAt(0)<256){for(e=0;e<h;e++)m<<=1,v==o-1?(v=0,d.push(n(m)),m=0):v++;for(t=c.charCodeAt(0),e=0;e<8;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1}else{for(t=1,e=0;e<h;e++)m=m<<1|t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t=0;for(t=c.charCodeAt(0),e=0;e<16;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1}0==--l&&(l=Math.pow(2,h),h++),delete u[c]}else for(t=s[c],e=0;e<h;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1;0==--l&&(l=Math.pow(2,h),h++),s[p]=f++,c=String(a)}if(""!==c){if(Object.prototype.hasOwnProperty.call(u,c)){if(c.charCodeAt(0)<256){for(e=0;e<h;e++)m<<=1,v==o-1?(v=0,d.push(n(m)),m=0):v++;for(t=c.charCodeAt(0),e=0;e<8;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1}else{for(t=1,e=0;e<h;e++)m=m<<1|t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t=0;for(t=c.charCodeAt(0),e=0;e<16;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1}0==--l&&(l=Math.pow(2,h),h++),delete u[c]}else for(t=s[c],e=0;e<h;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1;0==--l&&(l=Math.pow(2,h),h++)}for(t=2,e=0;e<h;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1;for(;;){if(m<<=1,v==o-1){d.push(n(m));break}v++}return d.join("")},decompress:function(r){return null==r?"":""==r?null:i._decompress(r.length,32768,function(o){return r.charCodeAt(o)})},_decompress:function(o,n,e){var t,i,s,u,a,p,c,l=[],f=4,h=4,d=3,m="",v=[],g={val:e(0),position:n,index:1};for(t=0;t<3;t+=1)l[t]=t;for(s=0,a=Math.pow(2,2),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;switch(s){case 0:for(s=0,a=Math.pow(2,8),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;c=r(s);break;case 1:for(s=0,a=Math.pow(2,16),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;c=r(s);break;case 2:return""}for(l[3]=c,i=c,v.push(c);;){if(g.index>o)return"";for(s=0,a=Math.pow(2,d),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;switch(c=s){case 0:for(s=0,a=Math.pow(2,8),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;l[h++]=r(s),c=h-1,f--;break;case 1:for(s=0,a=Math.pow(2,16),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;l[h++]=r(s),c=h-1,f--;break;case 2:return v.join("")}if(0==f&&(f=Math.pow(2,d),d++),l[c])m=l[c];else{if(c!==h)return null;m=i+i.charAt(0)}v.push(m),l[h++]=i+m.charAt(0),i=m,0==--f&&(f=Math.pow(2,d),d++)}}};return i}();
(function () {
  try {
    var APP = 'ze', OWN = /^(ze_|dossie_)/, ACC = /^acc:[a-z0-9]{1,24}:/;
    var NEED = { to_boss: 'boss', vi_boss: 'boss', gi_boss: 'boss', lu_boss: 'boss', ko_boss: 'boss', ze_diary_v1: 'boss', ze_safe_slip_v1: 'boss', boss_slips: 'ada', boss_pass: 'pro' };
    var MK = '\u2402LZ1', MIN = 2000, S = Storage.prototype, MEMO = {};
    var G0 = S.getItem, P0 = S.setItem, RG = window.__rawGet ? window.__rawGet : function (k) { return G0.call(localStorage, k); };
    function isPacked(v) { return typeof v === 'string' && v.charCodeAt(0) === 0x2402 && v.slice(0, 4) === MK; }
    function unpack(v) { if (!isPacked(v)) return v; var d = LZString.decompressFromUTF16(v.slice(4)); return (d == null || d === '') ? null : d; }
    function ok(app) { try { return RG('lz_ok_' + app) === '1'; } catch (e) { return false; } }
    function pack(k, v) {
      if (typeof k !== 'string' || typeof v !== 'string' || v.length < MIN || isPacked(v)) return v;
      var base = k.replace(ACC, '');
      if (!OWN.test(base)) return v;
      if (NEED[base] && !ok(NEED[base])) return v;
      if (MEMO[base] && MEMO[base].v === v) return MEMO[base].p;   // igual à última vez: não volta a comprimir
      var out = v;
      try { var c = LZString.compressToUTF16(v); if (c.length + 4 < v.length * 0.9 && LZString.decompressFromUTF16(c) === v) out = MK + c; } catch (e) {}
      MEMO[base] = { v: v, p: out };
      return out;
    }
    S.getItem = function (k) { return this === localStorage ? unpack(G0.call(this, k)) : G0.call(this, k); };
    S.setItem = function (k, v) { v = String(v); return P0.call(this, k, this === localStorage ? pack(String(k), v) : v); };
    window.__lzRawGet = RG;                       // valor tal como está guardado (para medir o espaço ocupado)
    window.__lzPacked = isPacked;
    function flag() { try { if (RG('lz_ok_' + APP) !== '1') (window.__rawSet || function (a, b) { P0.call(localStorage, a, b); })('lz_ok_' + APP, '1'); } catch (e) {} }
    flag();
    /* arrumação: comprime, uma a uma, as chaves grandes desta app que ainda estão no formato antigo */
    function migrar() {
      var ks = [];
      try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && OWN.test(k.replace(ACC, ''))) ks.push(k); } } catch (e) { return; }
      var put = window.__rawSet || function (a, b) { P0.call(localStorage, a, b); };
      (function passo() {
        var k = ks.shift(); if (k == null) { flag(); return; }
        try {
          var raw = RG(k);
          if (typeof raw === 'string' && raw.length >= MIN && !isPacked(raw)) {
            var p = pack(k, raw);
            if (p !== raw && RG(k) === raw) put(k, p);
          }
        } catch (e) {}
        setTimeout(passo, 40);
      })();
    }
    if (document.readyState === 'complete') setTimeout(migrar, 4000); else window.addEventListener('load', function () { setTimeout(migrar, 4000); });
  } catch (e) {}
})();
