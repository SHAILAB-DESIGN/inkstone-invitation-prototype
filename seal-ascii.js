/*! 印章：ASCII 点阵字「Sage Inkstone」+ 向外扩散的粒子
 *  画风参考 earthrise（vendor/ascii-rest）：halftone 圆点按字面密度取样，
 *  颜色全部取自 token 里的蓝色阶梯（--spark-1..3，暗/浅两套）：
 *  笔画芯最浓一档、边缘最浅一档，再看一条更亮的窄扫光横穿过去。
 *  粒子从字面长出、朝外飞散，每颗的初速/寿命/摆动频率都随机，轨迹不重复。
 *  - 不做鼠标交互
 *  - prefers-reduced-motion：只画静态点阵，不起 rAF
 *  - 成功态隐藏、页面不可见时停掉循环
 */
(function () {
  'use strict';

  var TEXT = 'Sage Inkstone';
  /* 字符阶梯只给粒子用：字面的点改用实心圆画。
     3px 的字形（'·' 只有 1 个物理像素）在 300px 宽的字面上会糊成一条灰带，
     同一档密度用半径 0.48 / 0.90 / 1.38 的圆点画出来却能读出笔画的粗细 */
  var RAMP = [null, '\u00B7', '\u2022', '\u25CF'];      /* · • ● */
  var DOTS = [0, 0.19, 0.33, 0.45];                     /* 三档半径 = DOTS × CELL */
  var CELL = 2.4;               /* 一个字符格的 CSS 边长 */
  var FPS = 24;
  var SWEEP = 5200;             /* 一趟扫光的毫秒数 */
  var RATE = 30;                /* 每秒喷出的粒子数 */
  /* 画布比 .seal 布局盒子外扩的那一圈（与 style.css 里 .seal__mark 的
     left/top/width/height 必须一致）：这一圈是留给粒子飞出去的空间，
     取样字面时要先把它减掉，否则字会被拉满整个画布、粒子没地方去 */
  var PAD_X = 20, PAD_Y = 14;
  var MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, "JetBrains Mono", monospace';

  var canvas = document.getElementById('sealAscii');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var seal = canvas.parentNode;
  var pane = document.getElementById('paneSuccess');

  var reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduced = reduceQuery.matches;

  var cssW = 0, cssH = 0, dpr = 1, cols = 0, rows = 0;
  var mark = null;              /* 离屏静态点阵 */
  var cells = [];               /* 只有非空字符格：{ x, y, lvl } */
  var parts = [];
  /* 三档蓝（浅→浓）+ 扫光；readColors 会从 CSS 里读回真值 */
  var dots = ['#A0BDE4', '#76A1DA', '#5289D3'], glint = '#A0BDE4';
  var raf = 0, last = 0, acc = 0, clock = 0, emitAcc = 0;

  /* ---------------- 取色 ----------------
     token 里的蓝色阶梯（--spark-1..3 在 style.css 里按明暗主题各给一套）：
     level 1 边缘最浅、level 3 笔画芯最浓，色相始终是品牌蓝，不再掺灰 */
  function readColors() {
    var cs = getComputedStyle(seal);
    var probe = getComputedStyle(canvas).color;
    var ok = function (v) { return /^#|^rgb|^oklch|^color/.test(v) ? v : ''; };
    for (var i = 0; i < 3; i++) {
      var v = ok(cs.getPropertyValue('--seal-dot-' + (i + 1)).trim());
      dots[i] = v || probe || dots[i];
    }
    glint = ok(cs.getPropertyValue('--seal-blue').trim()) || dots[0];
  }

  /* ---------------- 字面取样 ----------------
     把 TEXT 画进一张 cols*SS × rows*SS 的离屏画布，按格取 alpha 均值，
     再映射到四档密度。
     - 字号先按「盒子内宽 × 0.94」定，保证字不会贴到画布边上；
     - 再按「盒子内高 × 0.52」收一次：中文字面高约 0.72em，
       这一档保证字面不会顶满盒子，上下留出粒子飞出去的那几像素 */
  function sample() {
    var SS = 4;
    var o = document.createElement('canvas');
    o.width = Math.max(1, cols * SS);
    o.height = Math.max(1, rows * SS);
    var octx = o.getContext('2d');
    if (!octx) return;

    octx.font = '600 200px ' + MONO;
    var w200 = octx.measureText(TEXT).width || 1;
    var boxW = Math.max(24, cssW - PAD_X * 2);   /* 布局盒子宽度（CSS px） */
    var boxH = Math.max(16, cssH - PAD_Y * 2);
    /* 字号是按"取样画布"的像素算的（这里 1 CSS px ≈ SS/CELL 像素），
       所以先换算成比例再用 cols*SS / rows*SS，直接拿 CSS px 会小掉四分之一 */
    var ratioW = (boxW / cssW) * 0.96;
    var ratioH = ((boxH * 0.52) / cssH) / 0.72;
    var fs = Math.max(6, Math.min(ratioW * cols * SS / w200 * 200, ratioH * rows * SS));

    octx.clearRect(0, 0, o.width, o.height);
    octx.font = '600 ' + fs + 'px ' + MONO;
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillStyle = '#fff';
    octx.fillText(TEXT, o.width / 2, o.height / 2);

    var px = octx.getImageData(0, 0, o.width, o.height).data;
    cells = [];
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var sum = 0;
        for (var y = 0; y < SS; y++) {
          var row = ((r * SS + y) * o.width + c * SS) * 4 + 3;
          for (var x = 0; x < SS; x++) sum += px[row + x * 4];
        }
        var d = sum / (SS * SS * 255);
        var lvl = d < 0.14 ? 0 : d < 0.40 ? 1 : d < 0.72 ? 2 : 3;
        if (lvl) cells.push({ x: c * CELL, y: r * CELL, lvl: lvl });
      }
    }
    center();
  }

  /* 按墨迹包围盒居中：
     textBaseline: middle 对的是 em 框，不是字形本身 —— 「Sage Inkstone」有 g 的
     下伸部和 S/I/k 的上伸部，照着 em 框居中会让字面偏高 6~8px。
     这里直接量所有非空格的包围盒，把整块往画布正中心挪回去 */
  function center() {
    if (!cells.length) return;
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (var i = 0; i < cells.length; i++) {
      var c = cells[i];
      if (c.x < minX) minX = c.x;
      if (c.x > maxX) maxX = c.x + CELL;
      if (c.y < minY) minY = c.y;
      if (c.y > maxY) maxY = c.y + CELL;
    }
    var dx = cssW / 2 - (minX + maxX) / 2;
    var dy = cssH / 2 - (minY + maxY) / 2;
    for (var j = 0; j < cells.length; j++) {
      cells[j].x += dx;
      cells[j].y += dy;
    }
  }

  /* ---------------- 静态点阵 ----------------
     圆点画在离屏画布上（按 dpr 放大），每帧整块 drawImage 上去：
     扫光和粒子都是在这块之上叠的，重画一次几十微秒，比逐点重绘省事
     - 按密度分三遍画（每遍换一次 fillStyle）：稀疏处浅蓝、笔画芯浓蓝，
       同一个 fillStyle 批量画完再换，比逐点切色快 */
  function renderMark() {
    if (!cells.length) return;
    mark = document.createElement('canvas');
    mark.width = Math.max(1, Math.round(cssW * dpr));
    mark.height = Math.max(1, Math.round(cssH * dpr));
    var m = mark.getContext('2d');
    if (!m) return;
    m.scale(dpr, dpr);
    for (var lvl = 1; lvl <= 3; lvl++) {
      m.fillStyle = dots[lvl - 1];
      var rad = DOTS[lvl] * CELL;
      for (var i = 0; i < cells.length; i++) {
        var c = cells[i];
        if (c.lvl !== lvl) continue;
        m.beginPath();
        m.arc(c.x + CELL / 2, c.y + CELL / 2, rad, 0, Math.PI * 2);
        m.fill();
      }
    }
  }

  /* ---------------- 尺寸 ---------------- */
  function measure() {
    cssW = canvas.clientWidth || 0;
    cssH = canvas.clientHeight || 0;
    if (!cssW || !cssH) return false;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.max(12, Math.round(cssW / CELL));
    rows = Math.max(4, Math.round(cssH / CELL));
    return true;
  }

  function build() {
    if (!measure()) return false;
    readColors();
    sample();
    renderMark();
    return true;
  }

  /* ---------------- 粒子 ---------------- */
  function spawn() {
    if (!cells.length) return;
    var c = cells[(Math.random() * cells.length) | 0];
    var ox = c.x + CELL / 2;
    var oy = c.y + CELL / 2;
    /* 朝外：以画布中心为原点；再叠一个 ±0.55rad 的随机偏角 */
    var ang = Math.atan2(oy - cssH * 0.5, ox - cssW * 0.5) + (Math.random() - 0.5) * 1.1;
    var sp = 16 + Math.random() * 30;
    parts.push({
      x: ox, y: oy,
      vx: Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp,
      ang: ang,
      t: 0,
      ttl: 1.15 + Math.random() * 1.0,
      /* 只用两种点字符：'·' 和 '•'。'+' 在 5px 下是个十字，
         会被读成渲染坏点，不是墨点 */
      ch: Math.random() < 0.72 ? RAMP[1] : RAMP[2],
      size: 5 + Math.random() * 3,
      /* 粒子在三档蓝里随机取，靠外的粒子偶尔给最浅那档，飞出画面时像褪色 */
      col: Math.random() < 0.3 ? glint : dots[(Math.random() * 3) | 0],
      wob: Math.random() * Math.PI * 2,
      wf: 2.2 + Math.random() * 3.4,
      wa: 14 + Math.random() * 26
    });
  }

  function stepParticles(dt) {
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      p.t += dt;
      if (p.t >= p.ttl) { parts.splice(i, 1); continue; }
      /* 阻尼 + 侧向摆动：轨迹是弧线，不是直线 */
      var damp = 1 - 0.55 * dt;
      p.vx *= damp;
      p.vy *= damp;
      var off = Math.sin(p.t * p.wf + p.wob) * p.wa * dt;
      p.x += p.vx * dt - Math.sin(p.ang) * off;
      p.y += p.vy * dt + Math.cos(p.ang) * off;
    }
  }

  function drawParticles() {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      var k = p.t / p.ttl;
      var a = k < 0.14 ? k / 0.14 : 1 - (k - 0.14) / 0.86;
      if (a <= 0) continue;
      ctx.globalAlpha = a * 0.9;
      ctx.fillStyle = p.col;
      ctx.font = p.size + 'px ' + MONO;
      ctx.fillText(p.ch, p.x, p.y);
    }
    ctx.globalAlpha = 1;
  }

  /* ---------------- 一帧 ---------------- */
  function paint(t) {
    ctx.clearRect(0, 0, cssW, cssH);
    if (mark) ctx.drawImage(mark, 0, 0, cssW, cssH);

    /* 扫光：source-atop 只染已有点阵，不会在空处铺出一条蓝带
       - 半宽 0.14 画布、峰值 alpha 0.55：0.85 时整段笔画会被冲成一片发白的雾，
         看起来像渲染糊了，而不是一道窄光扫过 */
    if (!reduced && cssW) {
      var p = (t % SWEEP) / SWEEP;
      var cx = (-0.22 + p * 1.44) * cssW;
      var half = cssW * 0.14;
      var g = ctx.createLinearGradient(cx - half, 0, cx + half, 0);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.5, glint);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalCompositeOperation = 'source-atop';
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, cssW, cssH);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }

    if (!reduced) drawParticles();
  }

  function loop(ts) {
    raf = requestAnimationFrame(loop);
    if (!last) last = ts;
    var dt = (ts - last) / 1000;
    last = ts;
    if (dt <= 0) return;
    /* 限帧：24fps 足够，省电也省 CPU */
    acc += dt;
    if (acc < 1 / FPS) return;
    acc = 0;
    clock = ts;

    if (!reduced) {
      var dtc = Math.min(0.08, dt);
      stepParticles(dtc);
      /* 按“每秒 RATE 颗”累加，攒够一颗就发，帧率变化时密度不变 */
      emitAcc += RATE * dtc;
      while (emitAcc >= 1) {
        spawn();
        emitAcc -= 1;
      }
    }
    paint(clock);
  }

  /* ---------------- 启停 ---------------- */
  function running() { return Boolean(raf); }

  function start() {
    if (running()) return;
    if (pane && pane.hidden) return;
    if (document.hidden) return;
    if (!build()) return;
    if (reduced) {
      paint(0);
      return;
    }
    parts = [];
    last = 0;
    acc = 0;
    raf = requestAnimationFrame(loop);
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
    parts = [];
  }

  function restart() {
    stop();
    if (pane && pane.hidden) return;
    start();
  }

  /* ---------------- 监听 ---------------- */
  if (pane) {
    new MutationObserver(function () {
      if (pane.hidden) stop();
      else start();
    }).observe(pane, { attributes: true, attributeFilter: ['hidden'] });
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else start();
  });

  new MutationObserver(function () {
    readColors();
    renderMark();
    if (reduced) paint(0);
    else start();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  if (window.ResizeObserver) {
    var lastW = 0;
    new ResizeObserver(function () {
      var w = canvas.clientWidth;
      if (!w || w === lastW) return;
      lastW = w;
      restart();
    }).observe(canvas);
  }

  var onReduce = function () {
    reduced = reduceQuery.matches;
    restart();
    if (reduced) paint(0);
  };
  if (reduceQuery.addEventListener) reduceQuery.addEventListener('change', onReduce);
  else if (reduceQuery.addListener) reduceQuery.addListener(onReduce);

  /* 首屏：成功态可能已经在显示（?state=success） */
  start();
})();
