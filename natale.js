/* Tema natalizio della Guida sanitaria SHAPE: fiocchi di neve, stelline, lucine, auguri della Sezione, neve che si posa, slitta di Babbo Natale e fiocchi al tocco.
   Si attiva da solo dal 1 dicembre al 6 gennaio. Nessun dato raccolto, nessuna risorsa esterna.
   Rispetta l'impostazione "riduci movimento" del telefono e si ferma quando la scheda non è visibile. */
(function () {
  'use strict';
  var oggi = new Date(), m = oggi.getMonth(), g = oggi.getDate();
  var forza = /[?&]natale=1\b/.test(location.search);
  if (!forza && !(m === 11 || (m === 0 && g <= 6))) return;
  var fermo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000';
  var cx = cv.getContext('2d');
  if (!cx) return;
  var W = 0, H = 0, R = 1, fiocchi = [], stelle = [], scoppi = [], anim = 0, ultimo = 0;

  function misura() {
    R = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * R); cv.height = Math.round(H * R);
    cx.setTransform(R, 0, 0, R, 0, 0);
    var n = Math.round(Math.min(90, Math.max(30, W * H / 14000)));
    while (fiocchi.length < n) fiocchi.push(nuovoFiocco(true));
    fiocchi.length = n;
    stelle = [];
    var ns = W < 600 ? 5 : 9;
    for (var i = 0; i < ns; i++) {
      stelle.push({ x: (i + 0.5) / ns * W + (Math.random() - 0.5) * W / ns * 0.6, y: 14 + Math.random() * Math.min(150, H * 0.2),
        r: 4 + Math.random() * 5, f: Math.random() * Math.PI * 2, v: 0.6 + Math.random() * 1.2 });
    }
  }

  function nuovoFiocco(ovunque) {
    var r = 1 + Math.random() * 2.6;
    return { x: Math.random() * W, y: ovunque ? Math.random() * H : -6, r: r, vy: 0.35 + r * 0.28,
      ph: Math.random() * Math.PI * 2, a: 0.55 + Math.random() * 0.4 };
  }

  function stella(s, t) {
    var lum = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.v + s.f));
    var r = s.r * (0.85 + 0.25 * lum);
    cx.save();
    cx.translate(s.x, s.y);
    cx.globalAlpha = lum;
    cx.shadowColor = 'rgba(255,214,102,0.9)';
    cx.shadowBlur = 10 * lum;
    cx.fillStyle = '#ffd666';
    cx.beginPath();
    for (var i = 0; i < 8; i++) {
      var ang = i * Math.PI / 4, rr = i % 2 ? r * 0.32 : r;
      cx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
    }
    cx.closePath();
    cx.fill();
    cx.restore();
  }

  function disegna(ts) {
    var dt = ultimo ? Math.min(3, (ts - ultimo) / 16.7) : 1;
    ultimo = ts;
    var t = ts / 1000;
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < stelle.length; i++) stella(stelle[i], fermo ? 1 : t);
    cx.fillStyle = '#ffffff';
    cx.strokeStyle = 'rgba(96,135,186,0.75)';
    cx.lineWidth = 0.8;
    for (var j = 0; j < fiocchi.length; j++) {
      var f = fiocchi[j];
      if (!fermo) {
        f.y += f.vy * dt;
        f.ph += 0.012 * dt;
        f.x += Math.sin(f.ph) * 0.35 * dt;
        if (f.y > H + 6) fiocchi[j] = f = nuovoFiocco(false);
        if (f.x < -6) f.x = W + 6; else if (f.x > W + 6) f.x = -6;
      }
      cx.globalAlpha = f.a;
      cx.beginPath();
      cx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      cx.fill();
      cx.stroke();
    }
    for (var q = scoppi.length - 1; q >= 0; q--) {
      var b = scoppi[q];
      b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 0.06 * dt; b.vx *= 0.985; b.v -= 0.012 * dt;
      if (b.v <= 0) { scoppi.splice(q, 1); continue; }
      cx.globalAlpha = Math.min(1, b.v);
      cx.beginPath(); cx.arc(b.x, b.y, b.r, 0, Math.PI * 2); cx.fill(); cx.stroke();
    }
    cx.globalAlpha = 1;
    cx.shadowBlur = 0;
    if (!fermo) anim = requestAnimationFrame(disegna);
  }


  var NS = 'http://www.w3.org/2000/svg';
  function svgEl(tag, attr) { var e = document.createElementNS(NS, tag); for (var k in attr) e.setAttribute(k, attr[k]); return e; }

  function decoraIntestazione() {
    var h = document.querySelector('header');
    if (!h) return;
    if (getComputedStyle(h).position === 'static') h.style.position = 'relative';

    // auguri della Sezione con agrifoglio
    var a = document.createElement('div');
    a.setAttribute('role', 'note');
    a.style.cssText = 'display:block;text-align:center;margin:4px auto 10px;padding:0 12px;max-width:640px;font-size:15px;line-height:1.4;color:#ffe9a8;position:relative;z-index:1';
    var ico = svgEl('svg', { width: '34', height: '24', viewBox: '0 0 34 24', 'aria-hidden': 'true' });
    ico.appendChild(svgEl('path', { d: 'M4 14c4-8 10-10 14-6-3 0-4 2-3 4-3-1-5 0-6 3-1-2-3-2-5-1z', fill: '#2e8b57' }));
    ico.appendChild(svgEl('path', { d: 'M30 14c-4-8-10-10-14-6 3 0 4 2 3 4 3-1 5 0 6 3 1-2 3-2 5-1z', fill: '#3aa36a' }));
    [[15, 15, '#d32f2f'], [19.5, 16, '#e53935'], [17, 11.5, '#c62828']].forEach(function (b) { ico.appendChild(svgEl('circle', { cx: b[0], cy: b[1], r: 3, fill: b[2] })); });
    ico.style.cssText = 'display:inline-block;vertical-align:middle;margin-right:8px';
    var t = document.createElement('span');
    t.textContent = 'Buone Feste dalla Sezione Sanitaria Italiana';
    t.style.cssText = 'vertical-align:middle;text-align:center';
    a.appendChild(ico); a.appendChild(t);

    // lucine sul bordo inferiore della fascia
    var box = document.createElement('div');
    box.setAttribute('aria-hidden', 'true');
    box.style.cssText = 'position:absolute;left:0;right:0;top:6px;height:26px;pointer-events:none;z-index:1';
    var nL = Math.max(6, Math.round((h.clientWidth || 1000) / 50)), WL = nL * 50, dd = 'M0 4 Q50 18 100 4';
    for (var q = 200; q <= WL + 100; q += 100) dd += ' T' + q + ' 4';
    var sv = svgEl('svg', { viewBox: '0 0 ' + WL + ' 26', preserveAspectRatio: 'none', width: '100%', height: '26' });
    sv.style.display = 'block';
    sv.appendChild(svgEl('path', { d: dd, stroke: '#0e1d38', 'stroke-width': '2', fill: 'none' }));
    var col = ['#e53935', '#fdd835', '#43a047', '#1e88e5', '#fb8c00'], luci = [];
    for (var i = 0; i < nL; i++) {
      var x = 25 + i * 50, y = 4 + 14 * (0.5 - 0.5 * Math.cos((x % 100) / 100 * 2 * Math.PI));
      var l = svgEl('ellipse', { cx: x, cy: (y + 5).toFixed(1), rx: 4, ry: 6, fill: col[i % 5] });
      sv.appendChild(l); luci.push(l);
    }
    box.appendChild(sv);
    var sub = h.querySelector('.hsub');
    if (sub && sub.parentNode === h) h.insertBefore(a, sub.nextSibling); else h.appendChild(a);
    h.insertBefore(box, h.firstChild);
    luci.forEach(function (l) { l.style.opacity = fermo ? '1' : '0.35'; l.style.filter = 'drop-shadow(0 0 4px ' + l.getAttribute('fill') + ')'; });
    if (fermo || !luci.length || !luci[0].animate) return;
    // tre effetti a turno, 20 secondi ciascuno: onda, festa, onda dal punto toccato
    var nL2 = luci.length, k = 0, fase = 0, t0 = Date.now();
    function accendi(l, d) { l.animate([{ opacity: 0.35 }, { opacity: 1, offset: 0.25 }, { opacity: 0.35 }], { duration: d || 700 }); }
    function daPunto(c) { luci.forEach(function (l, i) { setTimeout(function () { accendi(l, 700); }, Math.abs(i - c) * 60); }); }
    setInterval(function () {
      if (document.hidden) return;
      fase = Math.floor((Date.now() - t0) / 20000) % 3;
      if (fase === 0) { accendi(luci[k % nL2], 900); k++; }
      else if (fase === 1) { accendi(luci[Math.floor(Math.random() * nL2)], 600); if (Math.random() < 0.03) luci.forEach(function (l, i) { setTimeout(function () { accendi(l, 800); }, i % 2 ? 120 : 0); }); }
      else if (Math.random() < 0.025) daPunto(Math.floor(Math.random() * nL2));
    }, 120);
    h.addEventListener('pointerdown', function (e) {
      var r = h.getBoundingClientRect();
      daPunto(Math.round((e.clientX - r.left) / r.width * (nL2 - 1)));
    }, { passive: true });
  }

  // neve che si posa sui riquadri e in fondo allo schermo
  function nevePosata() {
    var main = document.querySelector('main') || document.body, n = 0;
    var tutti = main.querySelectorAll('section, article, div, a');
    for (var i = 0; i < tutti.length && n < 20; i++) {
      var e = tutti[i], cs = getComputedStyle(e), r = e.getBoundingClientRect();
      if (r.width < 200 || r.height < 44 || r.height > 420 || parseFloat(cs.borderTopLeftRadius) < 10) continue;
      if (cs.backgroundColor === 'rgba(0, 0, 0, 0)' || cs.position === 'fixed' || cs.position === 'sticky') continue;
      if (e.parentElement && e.parentElement.closest('[data-neve]')) continue;
      e.setAttribute('data-neve', '1');
      if (cs.position === 'static') e.style.position = 'relative';
      var c = document.createElement('span');
      c.setAttribute('aria-hidden', 'true');
      c.style.cssText = 'position:absolute;left:14px;right:14px;top:-4px;height:8px;border-radius:8px 8px 5px 5px;background:#fff;box-shadow:0 1px 2px rgba(96,135,186,.55);pointer-events:none;z-index:2;opacity:0;transition:opacity 4s ease';
      e.appendChild(c);
      (function (c, k) { setTimeout(function () { c.style.opacity = '1'; }, fermo ? 0 : 1500 + k * 700); })(c, n);
      n++;
    }
    // cappellini di neve su tasti, icone e riquadri piccoli (fascia blu e barra in basso comprese)
    var piccoli = document.querySelectorAll('header a, header button, header .meteo, header .hlogo, main a, main button, main .ic, main .si, #bnav a, #bnav button'), m = 0;
    for (var j = 0; j < piccoli.length && m < 60; j++) {
      var p = piccoli[j], ps = getComputedStyle(p), pr = p.getBoundingClientRect();
      if (pr.width < 32 || pr.width > 340 || pr.height < 26 || pr.height > 130) continue;
      if (parseFloat(ps.borderTopLeftRadius) < 8 || (ps.backgroundColor === 'rgba(0, 0, 0, 0)' && ps.backgroundImage === 'none') || ps.display === 'none') continue;
      if (p.hasAttribute('data-neve')) continue;
      p.setAttribute('data-neve', '2');
      if (ps.position === 'static') p.style.position = 'relative';
      var dentro = ps.overflow !== 'visible' || ps.overflowY !== 'visible';
      var tondo = parseFloat(ps.borderTopLeftRadius) >= pr.width / 2 - 1;
      var cap = document.createElement('span');
      cap.setAttribute('aria-hidden', 'true');
      cap.style.cssText = 'position:absolute;left:' + (tondo ? '22%' : '10px') + ';right:' + (tondo ? '22%' : '10px') + ';top:' + (dentro ? '0' : '-3px') + ';height:6px;border-radius:6px 6px 4px 4px;background:#fff;box-shadow:0 1px 2px rgba(96,135,186,.55);pointer-events:none;z-index:3;opacity:0;transition:opacity 3s ease';
      p.appendChild(cap);
      (function (c, k) { setTimeout(function () { c.style.opacity = '1'; }, fermo ? 0 : 3000 + k * 400); })(cap, m);
      m++;
    }
    var nav = document.getElementById('bnav');
    var cu = document.createElementNS(NS, 'svg');
    cu.setAttribute('viewBox', '0 0 1000 30'); cu.setAttribute('preserveAspectRatio', 'none'); cu.setAttribute('aria-hidden', 'true');
    cu.appendChild(svgEl('path', { d: 'M0 30V14 Q40 4 90 12 T190 10 T300 13 T420 8 T540 12 T660 9 T780 13 T900 8 T1000 12 V30z', fill: '#fff' }));
    cu.appendChild(svgEl('path', { d: 'M0 14 Q40 4 90 12 T190 10 T300 13 T420 8 T540 12 T660 9 T780 13 T900 8 T1000 12', stroke: 'rgba(96,135,186,.55)', fill: 'none' }));
    var alto = nav ? nav.getBoundingClientRect().height : 0;
    cu.style.cssText = 'position:fixed;left:0;right:0;width:100%;height:0;bottom:' + (alto ? alto - 3 : 0) + 'px;pointer-events:none;z-index:2147482999;transition:height 60s linear';
    document.body.appendChild(cu);
    setTimeout(function () { cu.style.height = '16px'; }, fermo ? 0 : 400);
    if (fermo) cu.style.height = '16px';
  }

  // slitta di Babbo Natale che attraversa la fascia blu ogni tanto
  function slitta() {
    var h = document.querySelector('header');
    if (!h || fermo) return;
    var sv = svgEl('svg', { viewBox: '0 0 220 50', width: '150', height: '34', 'aria-hidden': 'true' });
    var bar = h.querySelector('.hbar'), piccolo = h.clientWidth < 600;
    if (piccolo) { sv.setAttribute('width', '104'); sv.setAttribute('height', '24'); }
    var y = bar ? bar.offsetTop + bar.offsetHeight + (piccolo ? -2 : 6) : 70;
    sv.style.cssText = 'position:absolute;top:' + y + 'px;left:0;pointer-events:none;z-index:1;opacity:.85';
    var col = '#ffe9a8';
    // renne rivolte a sinistra, nel verso in cui vola la slitta: testa e corna davanti, corna che salgono verso l'alto e all'indietro
    [0, 32, 64].forEach(function (x) {
      function X(v) { return x + v; }
      var g = svgEl('g', { stroke: col, 'stroke-width': '1.6', 'stroke-linecap': 'round', fill: 'none' });
      g.appendChild(svgEl('ellipse', { cx: X(17), cy: 30, rx: 9, ry: 4.2, fill: col, stroke: 'none' }));
      g.appendChild(svgEl('path', { d: 'M' + X(11) + ' 33 l-2 7 M' + X(14) + ' 33 l1 7 M' + X(21) + ' 33 l-1 7 M' + X(24) + ' 33 l2 7' }));
      g.appendChild(svgEl('path', { d: 'M' + X(10) + ' 28 L' + X(6) + ' 20', 'stroke-width': '3' }));
      g.appendChild(svgEl('ellipse', { cx: X(4.5), cy: 18.5, rx: 3.6, ry: 2.3, fill: col, stroke: 'none' }));
      g.appendChild(svgEl('path', { d: 'M' + X(6) + ' 16.5 L' + X(8) + ' 9 L' + X(11) + ' 6 M' + X(7.2) + ' 12 L' + X(10.5) + ' 11 M' + X(4.5) + ' 16.5 L' + X(5) + ' 10 L' + X(7.5) + ' 7' }));
      g.appendChild(svgEl('path', { d: 'M' + X(26) + ' 28 l2.5 -2.5' }));
      sv.appendChild(g);
    });
    sv.appendChild(svgEl('circle', { cx: '2', cy: '18.6', r: '1.6', fill: '#e53935' }));
    sv.appendChild(svgEl('path', { d: 'M8 28 L134 27', stroke: col, 'stroke-width': '0.9', fill: 'none' }));
    sv.appendChild(svgEl('path', { d: 'M136 22 h40 l8 -12 h4 l-6 22 h-46 z', fill: '#c62828', stroke: col, 'stroke-width': '1.6', 'stroke-linejoin': 'round' }));
    sv.appendChild(svgEl('path', { d: 'M198 38 h-62 q-8 0 -10 -7', fill: 'none', stroke: col, 'stroke-width': '2.2', 'stroke-linecap': 'round' }));
    sv.appendChild(svgEl('path', { d: 'M146 32 v6 M176 32 v6', stroke: col, 'stroke-width': '1.6' }));
    sv.appendChild(svgEl('ellipse', { cx: '162', cy: '20', rx: '6.5', ry: '5', fill: '#c62828', stroke: col, 'stroke-width': '0.8' }));
    sv.appendChild(svgEl('circle', { cx: '162', cy: '11.5', r: '3.6', fill: '#f2c9a5' }));
    sv.appendChild(svgEl('ellipse', { cx: '162', cy: '14.5', rx: '3.4', ry: '2.4', fill: '#fff' }));
    sv.appendChild(svgEl('path', { d: 'M158.2 9.5 Q161 1 166.5 5 L165.8 9.5 z', fill: '#c62828' }));
    sv.appendChild(svgEl('rect', { x: '157.8', y: '8.6', width: '8.4', height: '1.8', rx: '0.9', fill: '#fff' }));
    sv.appendChild(svgEl('circle', { cx: '166.6', cy: '4.6', r: '1.5', fill: '#fff' }));
    h.appendChild(sv);
    function vola() {
      var w = h.clientWidth;
      sv.animate([{ transform: 'translate(' + (w + 20) + 'px,0)' }, { transform: 'translate(' + (w * 0.5) + 'px,-14px)' }, { transform: 'translate(-180px,6px)' }],
        { duration: 14000, easing: 'linear' });
    }
    sv.style.transform = 'translate(-200px,0)';
    setTimeout(vola, 6000);
    setInterval(function () { if (!document.hidden) vola(); }, 50000);
  }

  // un tocco sulla fascia blu fa uscire una manciata di fiocchi
  function tocchi() {
    var h = document.querySelector('header');
    if (!h || fermo) return;
    h.addEventListener('pointerdown', function (e) {
      if (e.target.closest && e.target.closest('a,button,input,label')) return;
      for (var i = 0; i < 14; i++) {
        var ang = Math.random() * Math.PI * 2, vel = 1.5 + Math.random() * 2.5;
        scoppi.push({ x: e.clientX, y: e.clientY, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel - 1.5, r: 1.5 + Math.random() * 2, v: 1.2 });
      }
      if (scoppi.length > 120) scoppi.splice(0, scoppi.length - 120);
    }, { passive: true });
  }
  function avvia() {
    if (!document.body) return;
    try { decoraIntestazione(); } catch (e) {}
    try { slitta(); } catch (e) {}
    try { tocchi(); } catch (e) {}
    setTimeout(function () { try { nevePosata(); } catch (e) {} }, 800);
    document.body.appendChild(cv);
    misura();
    window.addEventListener('resize', function () { misura(); if (fermo) disegna(0); });
    document.addEventListener('visibilitychange', function () {
      if (fermo) return;
      if (document.hidden) { cancelAnimationFrame(anim); anim = 0; }
      else if (!anim) { ultimo = 0; anim = requestAnimationFrame(disegna); }
    });
    if (fermo) disegna(0); else anim = requestAnimationFrame(disegna);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
