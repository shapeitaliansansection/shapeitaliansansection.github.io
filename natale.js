/* Tema natalizio della Guida sanitaria SHAPE: fiocchi di neve, stelline, lucine e auguri della Sezione.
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
  var W = 0, H = 0, R = 1, fiocchi = [], stelle = [], anim = 0, ultimo = 0;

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
    a.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:8px;margin:4px 0 10px;font-size:15px;color:#ffe9a8;position:relative;z-index:1';
    var ico = svgEl('svg', { width: '34', height: '24', viewBox: '0 0 34 24', 'aria-hidden': 'true' });
    ico.appendChild(svgEl('path', { d: 'M4 14c4-8 10-10 14-6-3 0-4 2-3 4-3-1-5 0-6 3-1-2-3-2-5-1z', fill: '#2e8b57' }));
    ico.appendChild(svgEl('path', { d: 'M30 14c-4-8-10-10-14-6 3 0 4 2 3 4 3-1 5 0 6 3 1-2 3-2 5-1z', fill: '#3aa36a' }));
    [[15, 15, '#d32f2f'], [19.5, 16, '#e53935'], [17, 11.5, '#c62828']].forEach(function (b) { ico.appendChild(svgEl('circle', { cx: b[0], cy: b[1], r: 3, fill: b[2] })); });
    var t = document.createElement('span');
    t.textContent = 'Buone Feste dalla Sezione Sanitaria Italiana';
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
    luci.forEach(function (l, i) {
      if (fermo || !l.animate) return;
      l.animate([{ opacity: 0.35 }, { opacity: 1, offset: 0.4 }, { opacity: 0.35 }], { duration: 2400, iterations: Infinity, delay: (i % 3) * 800 });
    });
  }
  function avvia() {
    if (!document.body) return;
    try { decoraIntestazione(); } catch (e) {}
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
