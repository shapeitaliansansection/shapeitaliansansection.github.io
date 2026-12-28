/* Temi dell'anno della Guida sanitaria SHAPE: una riga discreta in testata con un piccolo simbolo e un saluto.
   Stagioni, feste italiane, ricorrenze militari e sanitarie. Dal 1 dicembre al 6 gennaio lascia il posto al tema natalizio (natale.js).
   Nessuna animazione, nessun dato raccolto, nessuna risorsa esterna. Prova: aggiungere ?tema=nome all'indirizzo. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attr) { var e = document.createElementNS(NS, tag); for (var k in attr) e.setAttribute(k, attr[k]); return e; }
  function pasqua(y) { // domenica di Pasqua, calendario gregoriano
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
      g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      mese = Math.floor((h + l - 7 * m + 114) / 31), giorno = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, mese - 1, giorno);
  }
  // simboli: disegni semplici e originali, 24 x 24
  var ICO = {
    fiore: function (s) { [0, 72, 144, 216, 288].forEach(function (r) { s.appendChild(el('ellipse', { cx: 12, cy: 6.2, rx: 3, ry: 4.6, fill: '#f6a6c1', transform: 'rotate(' + r + ' 12 12)' })); }); s.appendChild(el('circle', { cx: 12, cy: 12, r: 3, fill: '#ffd54a' })); },
    sole: function (s) { for (var r = 0; r < 360; r += 45) s.appendChild(el('path', { d: 'M12 1.5v3.4', stroke: '#ffc93c', 'stroke-width': 2, 'stroke-linecap': 'round', transform: 'rotate(' + r + ' 12 12)' })); s.appendChild(el('circle', { cx: 12, cy: 12, r: 5, fill: '#ffc93c' })); },
    foglia: function (s) { s.appendChild(el('path', { d: 'M4 20C3 9 10 3 21 3c0 11-6 18-17 17z', fill: '#e08a3c' })); s.appendChild(el('path', { d: 'M4.5 19.5 16 8', stroke: '#8a4b16', 'stroke-width': 1.4, 'stroke-linecap': 'round', fill: 'none' })); },
    fiocco: function (s) { for (var r = 0; r < 180; r += 60) s.appendChild(el('path', { d: 'M12 2v20M12 5.5l-2.4-2M12 5.5l2.4-2M12 18.5l-2.4 2M12 18.5l2.4 2', stroke: '#cfe6ff', 'stroke-width': 1.5, 'stroke-linecap': 'round', fill: 'none', transform: 'rotate(' + r + ' 12 12)' })); },
    coriandoli: function (s) { [[5, 6, '#ff6b6b'], [18, 5, '#ffd54a'], [12, 12, '#5ec8f2'], [6, 17, '#7bd88f'], [18, 17, '#c792ea'], [11, 4, '#ffa94d'], [14, 20, '#ff6b6b']].forEach(function (c) { s.appendChild(el('circle', { cx: c[0], cy: c[1], r: 2.1, fill: c[2] })); }); },
    uovo: function (s) { s.appendChild(el('path', { d: 'M12 2.5c4 0 7 6.5 7 11.2 0 4.4-3 7.8-7 7.8s-7-3.4-7-7.8C5 9 8 2.5 12 2.5z', fill: '#ffe08a' })); s.appendChild(el('path', { d: 'M5.4 11.5l2.6 2 2-2 2 2 2-2 2 2 2.6-2', stroke: '#e0719a', 'stroke-width': 1.6, fill: 'none', 'stroke-linejoin': 'round' })); s.appendChild(el('path', { d: 'M5.6 16h12.8', stroke: '#5ec8f2', 'stroke-width': 1.6 })); },
    tricolore: function (s) { s.appendChild(el('rect', { x: 2, y: 5, width: 6.7, height: 14, fill: '#1f9d55' })); s.appendChild(el('rect', { x: 8.7, y: 5, width: 6.6, height: 14, fill: '#fff' })); s.appendChild(el('rect', { x: 15.3, y: 5, width: 6.7, height: 14, fill: '#d6343f' })); },
    stella: function (s) { s.appendChild(el('path', { d: 'M12 2.2l2.9 6.2 6.7.8-4.9 4.6 1.3 6.7L12 17.2l-6 3.3 1.3-6.7-4.9-4.6 6.7-.8z', fill: '#ffd54a' })); },
    lampada: function (s) { s.appendChild(el('path', { d: 'M3.5 15.5h11.5c2.2 0 3.6-1.4 4-3l2.5-.8-.6 3.2c-.5 2.8-2.8 4.6-5.9 4.6H6.5c-1.7 0-3-1.6-3-4z', fill: '#e9c46a' })); s.appendChild(el('path', { d: 'M20.6 10.4c-1.6-1.5-.1-3 .1-4.6 1.6 1.7 2 3.4-.1 4.6z', fill: '#ff8a3c' })); s.appendChild(el('path', { d: 'M8 15.5c0-2 1.5-3.5 3.5-3.5', stroke: '#e9c46a', 'stroke-width': 1.5, fill: 'none' })); },
    nastro: function (s, col) { s.appendChild(el('path', { d: 'M12 11.8C9.3 8.7 8 6.7 8 5.1 8 3.4 9.8 2.5 12 2.5s4 .9 4 2.6c0 1.6-1.3 3.6-4 6.7zM12 11.8 6.3 21.5l-2.4-3.7M12 11.8l5.7 9.7 2.4-3.7', fill: 'none', stroke: col, 'stroke-width': 2.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' })); }
  };
  function rosa(s) { ICO.nastro(s, '#ff8fb8'); }
  function azzurro(s) { ICO.nastro(s, '#6fb8ff'); }

  // ricorrenze di un giorno: [mese (1 a 12), giorno, nome, simbolo, testo]
  var GIORNI = [
    [3, 28, 'aeronautica', 'stella', '28 marzo, anniversario dell\'Aeronautica Militare'],
    [5, 4, 'esercito', 'stella', '4 maggio, anniversario dell\'Esercito Italiano'],
    [5, 12, 'infermiere', 'lampada', '12 maggio, Giornata internazionale dell\'infermiere'],
    [6, 2, 'repubblica', 'tricolore', '2 giugno, Festa della Repubblica'],
    [6, 5, 'carabinieri', 'stella', '5 giugno, anniversario dell\'Arma dei Carabinieri'],
    [6, 10, 'marina', 'stella', '10 giugno, Giornata della Marina Militare'],
    [8, 15, 'ferragosto', 'sole', 'Buon Ferragosto dalla Sezione Sanitaria Italiana'],
    [11, 4, 'forzearmate', 'tricolore', '4 novembre, Giornata dell\'Unità Nazionale e delle Forze Armate']
  ];
  var STAGIONI = {
    primavera: ['fiore', 'Buona primavera dalla Sezione Sanitaria Italiana'],
    estate: ['sole', 'Buona estate dalla Sezione Sanitaria Italiana'],
    autunno: ['foglia', 'Buon autunno dalla Sezione Sanitaria Italiana'],
    inverno: ['fiocco', 'Buon inverno dalla Sezione Sanitaria Italiana']
  };
  var ALTRI = {
    carnevale: ['coriandoli', 'Buon Carnevale dalla Sezione Sanitaria Italiana'],
    pasqua: ['uovo', 'Buona Pasqua dalla Sezione Sanitaria Italiana'],
    ottobrerosa: [rosa, 'Ottobre rosa, mese della prevenzione del tumore al seno'],
    novembre: [azzurro, 'Novembre, mese della prevenzione maschile']
  };
  function scegli(d) { // precedenza: giorno, festa di più giorni, mese sanitario, stagione
    var y = d.getFullYear(), m = d.getMonth() + 1, g = d.getDate(), oggi = new Date(y, m - 1, g).getTime(), G = 864e5;
    if (m === 12 || (m === 1 && g <= 6)) return null; // tema natalizio
    var P = pasqua(y).getTime(), dp = Math.round((oggi - P) / G), out = [];
    GIORNI.forEach(function (r) { if (r[0] === m && r[1] === g) out.push([r[3], r[4]]); });
    if (dp >= -2 && dp <= 1) out.unshift(ALTRI.pasqua);
    if (out.length) return [out[0][0], out.map(function (x) { return x[1]; }).join(' · ')];
    if (dp >= -52 && dp <= -47) return ALTRI.carnevale;
    if (m === 10) return ALTRI.ottobrerosa;
    if (m === 11) return ALTRI.novembre;
    var n = m * 100 + g;
    return STAGIONI[n >= 320 && n <= 620 ? 'primavera' : n >= 621 && n <= 922 ? 'estate' : n >= 923 ? 'autunno' : 'inverno'];
  }
  function perNome(t) {
    if (STAGIONI[t]) return STAGIONI[t]; if (ALTRI[t]) return ALTRI[t];
    for (var i = 0; i < GIORNI.length; i++) if (GIORNI[i][2] === t) return [GIORNI[i][3], GIORNI[i][4]];
    var m = /^(\d{4})(\d{2})(\d{2})$/.exec(t); return m ? scegli(new Date(+m[1], +m[2] - 1, +m[3])) : null;
  }
  function mostra() {
    var q = /[?&]tema=([a-z0-9]{1,20})\b/.exec(location.search), T = q ? perNome(q[1]) : scegli(new Date());
    if (!T) return;
    var h = document.querySelector('header'); if (!h) return;
    var a = document.createElement('div'); a.id = 'temaanno'; a.setAttribute('role', 'note');
    a.style.cssText = 'display:block;text-align:center;margin:4px auto 10px;padding:0 12px;max-width:640px;font-size:15px;line-height:1.4;color:#ffe9a8;position:relative;z-index:1';
    var s = el('svg', { width: 24, height: 24, viewBox: '0 0 24 24', 'aria-hidden': 'true' });
    s.style.cssText = 'display:inline-block;vertical-align:middle;margin-right:8px';
    (typeof T[0] === 'function' ? T[0] : ICO[T[0]])(s);
    var t = document.createElement('span'); t.textContent = T[1]; t.style.cssText = 'vertical-align:middle';
    a.appendChild(s); a.appendChild(t);
    var sub = h.querySelector('.hsub');
    if (sub && sub.parentNode === h) h.insertBefore(a, sub.nextSibling); else h.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mostra); else mostra();
})();
