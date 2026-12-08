/* =========================================================
   Bayer Globe — 与开屏 Earthrise 100% 同源的圆点半调点阵（ ·•● ）
   - 严格对齐 Earthrise 的 200×100 网格（360×180px 下每格 1.8px）
   - 渲染工艺与 Earthrise / seal-ascii.js 完全一致：用三档实心圆点半径
     （· / • / ●）表现明暗，点与点之间保留干净留白，绝不画糊成一片的实心色块
   - 颜色 100% 实色取自 Earthrise 同源 Token：
     陆地/星点 = --fg-mute（暗 #9E9E9E / 浅 #7A8394）
     海洋/海岸 = --earth-blue（暗 #88ADDD / 浅 #1554A8）
   - 彻底透明背景，无多余棋盘格光晕，支持按住拖拽旋转
   ========================================================= */
(function () {
  'use strict';

  // 与 Earthrise 完全一致的 4×4 Ordered Bayer 抖动矩阵
  var BAYER4 = [
     0,  8,  2, 10,
    12,  4, 14,  6,
     3, 11,  1,  9,
    15,  7, 13,  5,
  ].map(function (v) { return v / 16 - 0.47; });

  // 与 Earthrise / seal-ascii.js 同源的三档圆点半径（占单格边长比例）
  // 即使最高档 ● 半径也只有 0.42×cell，确保相邻圆点之间永远有干净间隙
  var DOT_RADII = [0, 0.17, 0.29, 0.42];

  // 与 Earthrise 完全一致的 200×100 网格尺寸（360×180 下每格精确 1.8px）
  var COLS = 200;
  var ROWS = 100;
  var GLOBE_R = 34; // 球体半径（格数）：在 100 行高内舒展居中，圆点密度与 Earthrise 地球完全一致
  var LAND_THRESHOLD = 0.515;
  var BASE_SPEED = 0.34;
  var FPS = 20;
  var FRAME_MS = 1000 / FPS;

  function hash(x, y) {
    var s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  }

  function noise2(x, y) {
    var xi = Math.floor(x);
    var yi = Math.floor(y);
    var xf = x - xi;
    var yf = y - yi;
    var u = xf * xf * (3 - 2 * xf);
    var v = yf * yf * (3 - 2 * yf);
    var a = hash(xi, yi);
    var b = hash(xi + 1, yi);
    var c = hash(xi, yi + 1);
    var d = hash(xi + 1, yi + 1);
    return (a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v;
  }

  function fbm(x, y) {
    var v = 0, amp = 0.5, fx = x, fy = y;
    for (var i = 0; i < 3; i++) {
      v += noise2(fx, fy) * amp;
      fx *= 2.03;
      fy *= 2.01;
      amp *= 0.5;
    }
    return v;
  }

  var container = document.getElementById('bayerGlobe');
  var pane = document.getElementById('paneSuccess');
  if (!container || !pane) return;

  var canvas = document.createElement('canvas');
  canvas.style.position = 'absolute';
  canvas.style.inset = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  container.appendChild(canvas);

  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var reduceQuery = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduced = reduceQuery ? reduceQuery.matches : false;

  var width = 0, height = 0, dpr = 1;
  var time = 0, lastT = 0, lastDraw = 0, frameId = 0;
  var dragging = false, dragSpin = 0, lastDragX = 0;
  var boostVel = 0;

  // 100% 实色读取 Earthrise 同源 Token（绝不加半透明糊边）
  var colors = {
    ink: '#9E9E9E',
    blue: '#88ADDD',
  };

  function readColors() {
    var rootCs = getComputedStyle(document.documentElement);
    var dark = document.documentElement.getAttribute('data-theme') !== 'light';
    colors.ink = rootCs.getPropertyValue('--fg-mute').trim() || (dark ? '#9E9E9E' : '#7A8394');
    colors.blue = rootCs.getPropertyValue(dark ? '--accent-hover' : '--accent').trim() || (dark ? '#88ADDD' : '#1554A8');
  }

  function resize() {
    var w = container.clientWidth || 360;
    var h = container.clientHeight || Math.round(w / 2);
    if (w <= 0 || h <= 0) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = w;
    height = h;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // 预生成 10 颗极克制的背景星点（避开球体中心区），呼应 Earthrise 宇宙感
  var stars = [];
  for (var si = 0; si < 14; si++) {
    var sc = Math.floor(hash(si * 3.1, 1.7) * COLS);
    var sr = Math.floor(hash(si * 5.3, 9.2) * ROWS);
    var dsc = Math.hypot(sc - COLS * 0.5, sr - ROWS * 0.5);
    if (dsc > GLOBE_R + 10) {
      stars.push({ c: sc, r: sr, lvl: hash(si, 4.1) > 0.5 ? 2 : 1 });
    }
  }

  // 6 组批量路径缓存：ink(lvl 1..3) + blue(lvl 1..3)
  var buckets = [[], [], [], [], [], []];

  function renderFrame(dt) {
    if (width <= 0 || height <= 0) return;
    if (!reduced) {
      time += dt;
      if (boostVel > 0.001) {
        dragSpin += boostVel * dt;
        boostVel *= Math.pow(0.18, dt);
      }
    }

    ctx.clearRect(0, 0, width, height);

    var cellW = width / COLS;
    var cellH = height / ROWS;
    var cell = Math.min(cellW, cellH);

    var cx = COLS * 0.5;
    var cy = ROWS * 0.5;
    var R = GLOBE_R;
    var spin = time * BASE_SPEED + dragSpin;

    // 与 Earthrise 同向的侧逆光（从左上方/右上方斜射，形成精致的立体明暗过渡）
    var lx = -0.62, ly = -0.28, lz = 0.73;
    var ll = Math.hypot(lx, ly, lz) || 1;
    lx /= ll; ly /= ll; lz /= ll;

    for (var b = 0; b < 6; b++) buckets[b].length = 0;

    // 1. 稀疏远景星点
    for (var s = 0; s < stars.length; s++) {
      var st = stars[s];
      buckets[st.lvl - 1].push((st.c + 0.5) * cellW, (st.r + 0.5) * cellH);
    }

    // 2. 球体圆点半调网格（只在 rr <= R 内绘制，边缘干脆利落，零棋盘格杂边）
    var x0 = Math.max(0, Math.floor(cx - R - 1));
    var x1 = Math.min(COLS - 1, Math.ceil(cx + R + 1));
    var y0 = Math.max(0, Math.floor(cy - R - 1));
    var y1 = Math.min(ROWS - 1, Math.ceil(cy + R + 1));

    for (var y = y0; y <= y1; y++) {
      var dy = y - cy;
      for (var x = x0; x <= x1; x++) {
        var dx = x - cx;
        var rr = Math.hypot(dx, dy);
        if (rr > R) continue;

        var nx = dx / R;
        var ny = dy / R;
        var nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
        var lam = Math.max(0, nx * lx + ny * ly + nz * lz);

        var lon = Math.atan2(nx, nz) + spin;
        var lat = Math.asin(Math.max(-1, Math.min(1, ny)));
        var land = fbm(lon * 1.65 + 10, lat * 2.15 + 5);
        var isLand = land > LAND_THRESHOLD;
        var coast = Math.abs(land - LAND_THRESHOLD) < 0.032 ? 0.16 : 0;

        // 严格对齐 Earthrise 明暗映射：受光面饱满圆点 ●，过渡带 •，暗面渐隐成极小 ·
        var lum = lam * (isLand ? 0.96 : 0.68) + coast + 0.06 * nz;
        // 球体最外圈柔和收边
        if (nz < 0.16) lum *= nz / 0.16;

        var m = BAYER4[((y & 3) << 2) | (x & 3)];
        var lvl = Math.round(lum * 3 + m);
        if (lvl <= 0) continue;
        if (lvl > 3) lvl = 3;

        // 配色完全同源 Earthrise：海洋与大气边缘为品牌蓝，陆地为中性灰 --fg-mute
        var isBlue = !isLand || (nz < 0.24 && lam > 0.12);
        var bIdx = (isBlue ? 3 : 0) + (lvl - 1);
        buckets[bIdx].push((x + 0.5) * cellW, (y + 0.5) * cellH);
      }
    }

    // 3. 批量绘制 100% 实色 Crisp 圆点（无半透明泥泞感，与 Earthrise 像素质感完全一致）
    for (var bi = 0; bi < 6; bi++) {
      var pts = buckets[bi];
      if (!pts.length) continue;
      var lvlIdx = (bi % 3) + 1;
      var rad = DOT_RADII[lvlIdx] * cell;
      ctx.fillStyle = bi >= 3 ? colors.blue : colors.ink;
      ctx.beginPath();
      for (var k = 0; k < pts.length; k += 2) {
        var px = pts[k], py = pts[k + 1];
        ctx.moveTo(px + rad, py);
        ctx.arc(px, py, rad, 0, Math.PI * 2);
      }
      ctx.fill();
    }
  }

  function isVisible() {
    return !pane.hidden && !document.hidden;
  }

  function loop(now) {
    if (!isVisible()) {
      frameId = 0;
      return;
    }
    if (now - lastDraw >= FRAME_MS) {
      var dt = (now - lastT) / 1000;
      lastT = now;
      lastDraw = now;
      if (!isFinite(dt) || dt < 0) dt = 0;
      if (dt > 0.08) dt = 0.08;
      renderFrame(dt);
    }
    frameId = window.requestAnimationFrame(loop);
  }

  function start() {
    if (!isVisible()) return;
    resize();
    readColors();
    if (reduced) {
      renderFrame(0);
      return;
    }
    if (!frameId) {
      lastT = performance.now();
      lastDraw = 0;
      frameId = window.requestAnimationFrame(loop);
    }
  }

  function stop() {
    if (frameId) {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    }
  }

  container.addEventListener('pointerdown', function (e) {
    dragging = true;
    lastDragX = e.clientX;
    container.classList.add('is-dragging');
    if (container.setPointerCapture) container.setPointerCapture(e.pointerId);
  });
  container.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dragSpin += (e.clientX - lastDragX) * 0.014;
    lastDragX = e.clientX;
    if (reduced) renderFrame(0);
  });
  function endDrag() {
    dragging = false;
    container.classList.remove('is-dragging');
  }
  container.addEventListener('pointerup', endDrag);
  container.addEventListener('pointercancel', endDrag);

  var paneObs = new MutationObserver(function () {
    if (isVisible()) start();
    else stop();
  });
  paneObs.observe(pane, { attributes: true, attributeFilter: ['hidden'] });

  var themeObs = new MutationObserver(function () {
    readColors();
    if (isVisible()) renderFrame(0);
  });
  themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  document.addEventListener('visibilitychange', function () {
    if (isVisible()) start();
    else stop();
  });

  window.addEventListener('resize', function () {
    if (isVisible()) {
      resize();
      renderFrame(0);
    }
  }, { passive: true });

  window.InkstoneBayerGlobe = {
    onUnlock: function () {
      boostVel = 4.6;
      window.requestAnimationFrame(start);
    },
  };

  readColors();
  if (isVisible()) start();
})();
