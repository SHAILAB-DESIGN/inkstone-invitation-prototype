/* =========================================================
   Luminous Fold — Originkit 移植 · 全视口双主题背景版
   - 文案修正为 "Sage Inkstone "，横向铺满全视口（解决默认正方形被卡片遮挡问题）
   - 暗色模式：lighter 叠加发光折叠条，克制低透明度不抢表单焦点
   - 浅色模式：切回 source-over 墨灰叠印，呈现暖纸活字版画折叠质感，填补外围留白
   - 中央卡片区域柔和避让，领取墨点时触发平滑相位加速与品牌蓝微染脉冲
   ========================================================= */
(function () {
  'use strict';

  var canvas = document.getElementById('luminousFold');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');

  var reduceQuery = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduced = reduceQuery ? reduceQuery.matches : false;

  var TEXT = 'Sage Inkstone ';
  var FONT_FAMILY = '"Cormorant Garamond", "Playfair Display", Georgia, serif';
  var DECODE_CHARS = '.:-=+*#01';

  var CFG = {
    periodMs: 36000,   // 背景慢节奏：36 秒一个完整折叠周期
    phase: 10,
    rowLag: 16,
    drive: 55,
    heightMax: 88,
    heightMin: 8,
    centerY: 50,
    lag: 54,
    lagCurve: 100,
    hoverRadius: 14,
    hoverLift: 22,
    hoverBright: 6,
    pressBoost: 15,
    pointerEaseMs: 320,
    hover: 48,
  };

  var W = 0, H = 0, dpr = 1;
  var gaps = new Float32Array(72);
  var pos = new Float32Array(72);
  var ptr = { x: 0, y: 0, inside: false, pressed: false, over: 0, down: 0 };
  var last = -1, clock = 0;
  var claimPulse = 0; // 领取墨点时的波浪加速与品牌蓝脉冲（1 -> 0）

  var theme = {
    dark: true,
    baseColor: 'rgba(196, 210, 232, 0.36)',
    accentColor: 'rgba(118, 161, 218, 0.58)',
    speckColor: 'rgba(100, 149, 214, 0.72)',
    additive: true,
  };

  function readTheme() {
    theme.dark = document.documentElement.getAttribute('data-theme') !== 'light';
    if (theme.dark) {
      // 暗色走 lighter 叠印：单层低透明度，折叠处自然亮起成柔光条
      theme.baseColor = 'rgba(196, 210, 232, 0.36)';
      theme.accentColor = 'rgba(118, 161, 218, 0.58)';
      theme.speckColor = 'rgba(118, 161, 218, 0.88)';
      theme.additive = true;
    } else {
      // 浅色关闭 additive（lighter 在浅底会变白消失），改用 source-over 墨灰活字叠印
      theme.baseColor = 'rgba(26, 35, 50, 0.28)';
      theme.accentColor = 'rgba(21, 84, 168, 0.46)';
      theme.speckColor = 'rgba(21, 84, 168, 0.72)';
      theme.additive = false;
    }
  }

  // 与原版 drift-background 相同的确定性格子哈希，零星约 2.6% 字母染品牌蓝
  function cellHash(c, r) {
    var s = Math.sin(c * 12.9898 + r * 78.233 + 11.3) * 43758.5453;
    return s - Math.floor(s);
  }

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.max(1, Math.round(W * dpr));
    canvas.height = Math.max(1, Math.round(H * dpr));
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
  }

  function getPaneRect() {
    var pane = document.querySelector('.main .pane:not([hidden])');
    if (!pane) return null;
    var r = pane.getBoundingClientRect();
    return r.width && r.height ? r : null;
  }

  function frame(now) {
    window.requestAnimationFrame(frame);
    if (document.hidden || W <= 0 || H <= 0) return;

    var dt = last < 0 ? 0 : Math.min(1 / 20, (now - last) / 1000);
    last = now;

    var k = CFG.hover / 50;
    var easeS = Math.max(0.016, CFG.pointerEaseMs / 1000);
    var a = 1 - Math.exp(-dt / (easeS / 3));
    ptr.over += ((ptr.inside ? 1 : 0) - ptr.over) * a;
    ptr.down += ((ptr.pressed ? 1 : 0) - ptr.down) * a;

    if (claimPulse > 0.002) {
      claimPulse *= Math.pow(0.20, dt);
    } else {
      claimPulse = 0;
    }

    var rate = (1 + ptr.down * (CFG.pressBoost / 100) * k) + claimPulse * 0.6;
    if (!reduced) clock += dt * rate;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    var isNarrow = W <= 639;
    var sizePx = isNarrow ? 9.5 : 11.5;
    ctx.font = '400 ' + (sizePx * dpr) + 'px ' + FONT_FAMILY;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = claimPulse > 0.12 ? theme.accentColor : theme.baseColor;
    ctx.globalCompositeOperation = theme.additive ? 'lighter' : 'source-over';

    // 横向铺满全视口（98% W），让折叠波浪自然铺展到卡片左右外围
    var gridW = W * 0.98;
    var cols = Math.max(18, Math.min(68, Math.round(gridW / (isNarrow ? 18 : 23))));
    var pitchPx = gridW / cols;
    var x0 = (W - gridW) * 0.5 + pitchPx * 0.5;
    var halfSpan = Math.max(1, (gridW - pitchPx) * 0.5);
    var cx = W * 0.5;
    var cy = (H * CFG.centerY) / 100;

    var nRows = isNarrow ? 28 : 44;
    if (gaps.length < nRows) {
      gaps = new Float32Array(nRows + 16);
      pos = new Float32Array(nRows + 16);
    }

    var K = Math.max(0.5, (nRows - 1) / 2);
    var fullGap = nRows > 1 ? (H * (CFG.heightMax / 100)) / (nRows - 1) : 0;
    var sMin = CFG.heightMin / 100;
    var drive = CFG.drive / 100;
    var period = CFG.periodMs / 1000;
    var cyc = reduced ? 0.3 : clock / period + CFG.phase / 100;
    var lagX = (CFG.lag / 50) * 0.24;
    var lagY = CFG.rowLag / 100;
    var curveMix = CFG.lagCurve / 100;
    var baseAlpha = isNarrow ? 0.28 : 0.55;
    var hoverR = Math.max(1, (gridW * CFG.hoverRadius) / 100);
    var lift = (CFG.hoverLift / 100) * k * ptr.over;
    var bright = (CFG.hoverBright / 100) * k * ptr.over;
    var TAU = Math.PI * 2;
    var strLen = TEXT.length;
    var pane = getPaneRect();
    var fadeWidth = isNarrow ? 24 : (theme.dark ? 88 : 140);

    for (var c = 0; c < cols; c++) {
      var x = x0 + c * pitchPx;
      var ch = TEXT.charAt(c % strLen);
      if (ch === ' ') continue;

      var d = Math.min(1, Math.abs(x - cx) / halfSpan);
      var shaped = d + ((1 - Math.cos(Math.PI * d)) / 2 - d) * curveMix;
      var colPhase = cyc - lagX * shaped;

      var g = 0;
      var alpha = baseAlpha;
      if (lift > 0 || bright > 0) {
        var dx = (x - ptr.x) / hoverR;
        g = Math.exp(-dx * dx);
        alpha = Math.min(1, alpha * (1 + g * bright));
      }
      var gl = Math.min(1, g * lift);

      pos[0] = 0;
      for (var r = 0; r < nRows - 1; r++) {
        var m = r + 0.5 - (nRows - 1) / 2;
        var dy = Math.abs(m) / K;
        var s = 0.78 + 0.5 * drive * Math.sin(TAU * (colPhase - lagY * dy));
        if (s < sMin) s = sMin;
        else if (s > 1) s = 1;
        s += (1 - s) * gl;
        gaps[r] = s;
        pos[r + 1] = pos[r] + s * fullGap;
      }
      var mid = (pos[0] + pos[nRows - 1]) * 0.5;

      var colBaseFill = claimPulse > 0.12 ? theme.accentColor : theme.baseColor;
      var xd = x * dpr;
      var edgeX = pane ? Math.max(pane.left - x, x - pane.right, 0) : fadeWidth;
      for (var r2 = 0; r2 < nRows; r2++) {
        var y = cy + pos[r2] - mid;
        // 按字符到卡片的距离淡出，四角和直边保持相同的留白。
        var opacity = alpha;
        if (pane && edgeX < fadeWidth) {
          var edgeY = Math.max(pane.top - y, y - pane.bottom, 0);
          var t = Math.min(1, Math.hypot(edgeX, edgeY) / fadeWidth);
          opacity *= t * t * (3 - 2 * t);
          if (!opacity) continue;
        }
        var isSpeck = claimPulse <= 0.12 && cellHash(c, r2) < 0.026;
        if (isSpeck) {
          var shimmer = 0.92 + 0.08 * (0.5 + 0.5 * Math.sin(clock * 0.7 + c * 1.7 + r2 * 2.3));
          ctx.fillStyle = theme.speckColor;
          ctx.globalAlpha = Math.min(1, opacity * shimmer);
        } else {
          ctx.fillStyle = colBaseFill;
          ctx.globalAlpha = opacity;
        }
        ctx.setTransform(1, 0, 0, 1, xd, y * dpr);
        ctx.fillText(ch, 0, 0);
      }
    }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
  }

  /* ---------------------------------------------------------
     领取墨点联动动效（兼容 app.js 的 InkstoneWaveFX 接口）
     --------------------------------------------------------- */
  function scrambleText(el, finalText, dur) {
    if (!el || !finalText) return;
    if (reduced || !dur) {
      el.textContent = finalText;
      return;
    }
    var start = performance.now();
    var len = finalText.length;
    function step(now) {
      var p = Math.min(1, (now - start) / dur);
      var locked = Math.floor(p * len);
      var out = '';
      for (var i = 0; i < len; i++) {
        var ch = finalText.charAt(i);
        if (i < locked || ch === ' ' || ch === '·' || ch === '/' || ch === ':' || ch === '*') {
          out += ch;
        } else {
          out += DECODE_CHARS.charAt(Math.floor(Math.random() * DECODE_CHARS.length));
        }
      }
      el.textContent = out;
      if (p < 1) window.requestAnimationFrame(step);
      else el.textContent = finalText;
    }
    window.requestAnimationFrame(step);
  }


  /* ---------------------------------------------------------
     信封袋口轻扬半调墨点微尘（实色圆点 · •，与 Earthrise / 地球同源）
     --------------------------------------------------------- */
  var moteCanvas = document.getElementById('certMotes');
  var moteCtx = moteCanvas ? moteCanvas.getContext('2d') : null;
  var motes = [];
  var moteRaf = 0;
  var mw = 0, mh = 0, mdpr = 1;

  function resizeMotes() {
    if (!moteCanvas || !moteCtx) return;
    var w = moteCanvas.clientWidth;
    var h = moteCanvas.clientHeight;
    if (!w || !h) return;
    mdpr = Math.min(2, window.devicePixelRatio || 1);
    mw = w;
    mh = h;
    moteCanvas.width = Math.round(w * mdpr);
    moteCanvas.height = Math.round(h * mdpr);
    moteCtx.setTransform(mdpr, 0, 0, mdpr, 0, 0);
  }

  function spawnEnvelopeMotes() {
    if (reduced || !moteCanvas || !moteCtx) return;
    resizeMotes();
    if (!mw || !mh) return;

    motes.length = 0;
    var pocketEl = document.querySelector('.cert__pocket');
    var certEl = document.querySelector('.cert');
    var pocketTopY = mh - 96;
    var pocketH = 96;
    if (pocketEl && certEl) {
      var cr = certEl.getBoundingClientRect();
      var pr = pocketEl.getBoundingClientRect();
      if (pr.height > 0) {
        // 相对于 .cert__motes（top: -28px）的坐标
        pocketTopY = (pr.top - cr.top) + 28;
        pocketH = pr.height;
      }
    }

    var count = 22;
    for (var i = 0; i < count; i++) {
      var u = 0.08 + Math.random() * 0.84; // 横向分布在袋口 8% ~ 92%
      // 贴合袋口 V 型折边线：M0 55 -> L220 6 -> L440 55（比例 55/130 到 6/130）
      var vNorm = (6 + Math.abs(u - 0.5) * 2 * (55 - 6)) / 130;
      var spawnY = pocketTopY + vNorm * pocketH - 2 + (Math.random() - 0.5) * 6;
      motes.push({
        x: 12 + u * (mw - 24),
        y: spawnY,
        vy: -(0.28 + Math.random() * 0.34),
        vx: (u - 0.5) * 0.16 + (Math.random() - 0.5) * 0.12,
        phase: Math.random() * Math.PI * 2,
        r: Math.random() < 0.38 ? 0.85 : 0.55, // 更精致的极细两档半调圆点
        blue: Math.random() < 0.65,
        delay: Math.random() * 14,
        life: 0,
        maxLife: 54 + Math.random() * 28,
      });
    }
    if (!moteRaf) moteRaf = window.requestAnimationFrame(stepMotes);
  }

  function stepMotes() {
    if (!moteCtx || !motes.length) {
      if (moteCtx && mw && mh) moteCtx.clearRect(0, 0, mw, mh);
      moteRaf = 0;
      return;
    }
    moteCtx.clearRect(0, 0, mw, mh);

    var cs = getComputedStyle(document.documentElement);
    var dark = document.documentElement.getAttribute('data-theme') !== 'light';
    var blueCol = cs.getPropertyValue(dark ? '--accent-hover' : '--accent').trim() || (dark ? '#88ADDD' : '#1554A8');
    var inkCol = cs.getPropertyValue('--fg-mute').trim() || (dark ? '#9E9E9E' : '#7A8394');

    for (var i = motes.length - 1; i >= 0; i--) {
      var m = motes[i];
      if (m.delay > 0) {
        m.delay -= 1;
        continue;
      }
      m.life += 1;
      if (m.life >= m.maxLife) {
        motes.splice(i, 1);
        continue;
      }
      var p = m.life / m.maxLife;
      m.x += m.vx + Math.sin(m.phase + m.life * 0.09) * 0.14;
      m.y += m.vy * (1 - p * 0.45);

      // 起步微涨，末段半径收细至 0 自然消散（保持 100% 实色圆点，绝不糊边）
      var scale = p < 0.16 ? (p / 0.16) : (p > 0.62 ? Math.max(0, 1 - (p - 0.62) / 0.38) : 1);
      var rad = m.r * scale;
      if (rad < 0.15) continue;

      moteCtx.fillStyle = m.blue ? blueCol : inkCol;
      moteCtx.beginPath();
      moteCtx.arc(m.x, m.y, rad, 0, Math.PI * 2);
      moteCtx.fill();
    }

    if (motes.length) {
      moteRaf = window.requestAnimationFrame(stepMotes);
    } else {
      moteCtx.clearRect(0, 0, mw, mh);
      moteRaf = 0;
    }
  }


  /* ---------------------------------------------------------
     鼠标跟随流光边框（Spotlight Border）坐标更新
     --------------------------------------------------------- */
  var edgeTimer;
  function updatePaneSpotlight(clientX, clientY, visible) {
    var panes = document.querySelectorAll('.pane--entry, .pane--success');
    for (var i = 0; i < panes.length; i++) {
      var p = panes[i];
      if (p.hidden) continue;
      if (!visible) {
        p.style.setProperty('--spot-op', '0');
        p.style.removeProperty('--edge-shift');
        continue;
      }
      var r = p.getBoundingClientRect();
      // 鼠标进入卡片及外扩 90px 感应区时平滑点亮流光边框
      var near = clientX >= r.left - 90 && clientX <= r.right + 90 &&
                 clientY >= r.top - 90 && clientY <= r.bottom + 90;
      p.style.setProperty('--mx', ((clientX - r.left) * p.offsetWidth / r.width).toFixed(1) + 'px');
      p.style.setProperty('--my', ((clientY - r.top) * p.offsetHeight / r.height).toFixed(1) + 'px');
      p.style.setProperty('--spot-op', near ? '1' : '0');
      // 银光仅轻微跟随，停止移动后平滑回到中央。
      if (near && theme.dark && !reduced) {
        var offset = Math.max(-1, Math.min(1, 2 * (clientX - r.left) / r.width - 1));
        p.style.setProperty('--edge-shift', (offset * 12).toFixed(2) + '%');
        clearTimeout(edgeTimer);
        edgeTimer = setTimeout(function () {
          panes.forEach(function (pane) { pane.style.removeProperty('--edge-shift'); });
        }, 450);
      }
    }
  }

  function playClaim() {
    claimPulse = 1.25;
    setTimeout(spawnEnvelopeMotes, 140);
    var pane = document.getElementById('paneSuccess');
    if (pane) {
      pane.classList.remove('is-claim-pulse');
      void pane.offsetWidth;
      pane.classList.add('is-claim-pulse');
    }
    var accEl = document.getElementById('certAccount');
    var timeEl = document.getElementById('certTime');
    if (accEl) scrambleText(accEl, accEl.textContent, 460);
    if (timeEl) scrambleText(timeEl, timeEl.textContent, 560);
  }

  function onCountDone() {
    var pts = document.getElementById('certPoints');
    if (!pts) return;
    function finishSweep() {
      pts.classList.remove('is-locked');
      pts.removeEventListener('animationend', finishSweep);
      pts.removeEventListener('animationcancel', finishSweep);
    }
    pts.classList.add('is-locked');
    if (getComputedStyle(pts).animationName !== 'inkSweep') return finishSweep();
    pts.addEventListener('animationend', finishSweep);
    pts.addEventListener('animationcancel', finishSweep);
  }

  window.InkstoneWaveFX = {
    playClaim: playClaim,
    onCountDone: onCountDone,
  };

  /* ---------------- 事件绑定 ---------------- */
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', function (e) {
    ptr.x = e.clientX;
    ptr.y = e.clientY;
    ptr.inside = true;
    updatePaneSpotlight(e.clientX, e.clientY, true);
  }, { passive: true });
  window.addEventListener('pointerleave', function () {
    ptr.inside = false;
    updatePaneSpotlight(0, 0, false);
  }, { passive: true });
  window.addEventListener('pointerdown', function (e) {
    ptr.x = e.clientX;
    ptr.y = e.clientY;
    ptr.inside = true;
    ptr.pressed = true;
  }, { passive: true });
  window.addEventListener('pointerup', function () { ptr.pressed = false; }, { passive: true });
  window.addEventListener('pointercancel', function () { ptr.pressed = false; }, { passive: true });

  var themeObs = new MutationObserver(readTheme);
  themeObs.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  // 成功页点击墨点数字可再次触发折叠脉冲
  document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('#certPoints, .cert')) {
      claimPulse = 0.85;
      spawnEnvelopeMotes();
    }
  });

  readTheme();
  resize();
  window.requestAnimationFrame(frame);
})();
