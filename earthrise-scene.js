(() => {
  // vendor/ascii-rest/width.js
  function cellWidth(code) {
    return code >= 4352 && (code <= 4447 || // Hangul Jamo initials
    code === 9001 || code === 9002 || code >= 11904 && code <= 42191 && code !== 12351 || // CJK radicals through Yi
    code >= 44032 && code <= 55203 || // Hangul syllables
    code >= 63744 && code <= 64255 || // CJK compatibility ideographs
    code >= 65040 && code <= 65049 || code >= 65072 && code <= 65135 || code >= 65280 && code <= 65376 || // fullwidth forms
    code >= 65504 && code <= 65510) ? 2 : 1;
  }

  // vendor/ascii-rest/mount.js
  function mount(el, piece, options = {}) {
    const make = typeof piece === "function" ? piece : piece.default;
    const meta2 = typeof piece === "function" ? {} : piece.meta;
    const { fps = meta2.fps ?? 30, motion = false, ...rest } = { ...meta2.options, ...options };
    const frame = make(rest);
    const { cols = 80, rows = 24, palette, ground, cell = 2 } = meta2;
    const canvas = el instanceof HTMLCanvasElement ? el : null;
    const color = palette && canvas ? new Uint8Array(cols * rows) : void 0;
    const rgb = (css) => css[0] === "#" ? [1, 3, 5].map((i) => parseInt(css.slice(i, i + 2), 16)) : (css.match(/[\d.]+/g) || []).map(Number);
    const dark = (css) => {
      const c = rgb(css);
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] < 128;
    };
    const env = () => ({ paper: canvas && ground ? !dark(ground) : dark(getComputedStyle(el).color), color });
    const reduced = !motion && typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t = reduced ? meta2.still ?? 0 : 0;
    let draw = () => {
      el.textContent = frame(t, env());
    };
    let ro;
    if (canvas) {
      const font = (px) => `${px}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      const ctx = canvas.getContext("2d");
      const atlas = document.createElement("canvas");
      const actx = atlas.getContext("2d");
      const slots = /* @__PURE__ */ new Map();
      let w = 0, h = 0, sw = 0, sh = 0, pw = 0, ph = 0, slotW = 0, width = -1, ink = "";
      let xs = new Int32Array(0), ys = new Int32Array(0), gx = new Int32Array(0), gy = new Int32Array(0);
      let full = true;
      const drawn = new Int32Array(cols * rows).fill(-1);
      const next = new Int32Array(cols * rows);
      const nextColor = color && new Uint8Array(cols * rows);
      const lastColor = color && new Uint8Array(cols * rows);
      canvas.style.display ||= "block";
      canvas.style.width ||= "100%";
      canvas.style.aspectRatio = `${cols} / ${rows * cell}`;
      const size = () => {
        width = canvas.clientWidth;
        w = width * (devicePixelRatio || 1) / cols;
        h = w * cell;
        sw = Math.ceil(w);
        sh = Math.ceil(h);
        pw = sw + 2;
        ph = sh + 2;
        slotW = 2 * pw;
        canvas.width = Math.round(w * cols);
        canvas.height = Math.round(h * rows);
        atlas.width = slotW * 32;
        atlas.height = ph * 32;
        xs = Int32Array.from({ length: cols + 1 }, (_, x) => Math.round(x * w));
        ys = Int32Array.from({ length: rows + 1 }, (_, y) => Math.round(y * h));
        gx = Int32Array.from({ length: cols }, (_, x) => Math.round(x * w + (w - sw) / 2));
        gy = Int32Array.from({ length: rows }, (_, y) => Math.round(y * h + (h - sh) / 2));
        slots.clear();
        full = true;
      };
      const glyph = (code, i) => {
        const cells = cellWidth(code);
        const key = code * 256 + i;
        let s = slots.get(key);
        if (s !== void 0)
          return s;
        if (slots.size === 1024) {
          actx.clearRect(0, 0, atlas.width, atlas.height);
          slots.clear();
        }
        s = slots.size;
        const x = s % 32 * slotW + 1, y = Math.floor(s / 32) * ph + 1;
        actx.font = font(cells === 1 ? w / 0.6 : w / 0.5);
        actx.textAlign = "center";
        actx.textBaseline = "middle";
        actx.fillStyle = palette ? palette[i] || palette[0] : ink;
        actx.save();
        actx.beginPath();
        actx.rect(x - 1, y - 1, cells * pw, ph);
        actx.clip();
        actx.fillText(String.fromCharCode(code), x + cells * sw / 2, y + sh / 2);
        actx.restore();
        slots.set(key, s);
        return s;
      };
      draw = () => {
        if (!palette && getComputedStyle(canvas).color !== ink) {
          ink = getComputedStyle(canvas).color;
          slots.clear();
          actx.clearRect(0, 0, atlas.width, atlas.height);
          full = true;
        }
        const text = frame(t, env());
        if (ground)
          ctx.fillStyle = ground;
        next.fill(-1);
        for (let k = 0, j = 0, x = 0, y = 0; k < text.length; k++) {
          const c = text.charCodeAt(k);
          if (c === 10) {
            x = j = 0;
            y++;
            continue;
          }
          const at = y * cols + j++;
          const cells = cellWidth(c);
          if (x >= cols) {
            x += cells;
            continue;
          }
          const span = Math.min(cells, cols - x);
          const base = y * cols + x;
          next[base] = c;
          for (let n = 1; n < span; n++)
            next[base + n] = -2;
          if (color && nextColor)
            nextColor[base] = color[at];
          x += cells;
        }
        if (full) {
          if (ground)
            ctx.fillRect(0, 0, canvas.width, canvas.height);
          else
            ctx.clearRect(0, 0, canvas.width, canvas.height);
          drawn.fill(-1);
        }
        for (let i = 0, y = 0, x = 0; i < next.length; i++, ++x === cols && (x = 0, y++)) {
          const c = next[i];
          if (c === -2)
            continue;
          if (!full && c === drawn[i] && (!color || nextColor[i] === lastColor[i]))
            continue;
          const x0 = xs[x], y0 = ys[y];
          const cells = c === -1 ? 1 : cellWidth(c);
          const span = Math.min(cells, cols - x);
          const cw = xs[x + span] - x0, ch = ys[y + 1] - y0;
          if (ground)
            ctx.fillRect(x0, y0, cw, ch);
          else
            ctx.clearRect(x0, y0, cw, ch);
          if (c > 32) {
            const s = glyph(c, color ? nextColor[i] : 0);
            ctx.drawImage(atlas, s % 32 * slotW + 1 + x0 - gx[x], Math.floor(s / 32) * ph + 1 + y0 - gy[y], cw, ch, x0, y0, cw, ch);
          }
        }
        drawn.set(next);
        if (color && nextColor && lastColor)
          lastColor.set(nextColor);
        full = false;
      };
      size();
      ro = new ResizeObserver(() => {
        if (canvas.clientWidth !== width) {
          size();
          draw();
        }
      });
      ro.observe(canvas);
    }
    draw();
    if (!fps)
      return () => ro?.disconnect();
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let last = 0;
    let seen = false;
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = now - last;
      if (dt < 1e3 / fps - 2)
        return;
      last = now;
      t += Math.min(dt, 100) / 1e3;
      draw();
    };
    const run = () => {
      const go = seen && !document.hidden && (motion || !still.matches);
      if (go && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      } else if (!go && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    const io = new IntersectionObserver((entries) => {
      seen = entries[entries.length - 1].isIntersecting;
      run();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", run);
    still.addEventListener("change", run);
    return () => {
      io.disconnect();
      ro?.disconnect();
      cancelAnimationFrame(raf);
      raf = 0;
      document.removeEventListener("visibilitychange", run);
      still.removeEventListener("change", run);
    };
  }

  // vendor/ascii-rest/earthrise.js
  var meta = {
    name: "earthrise",
    category: "scenes",
    note: "the earth rising over a cratered lunar horizon in long low sunlight",
    cols: 200,
    rows: 100,
    cell: 1,
    fps: 15,
    ground: "#030408",
    palette: [
      "#18181b",
      "#232326",
      "#303033",
      "#414143",
      "#555556",
      "#6b6a69",
      "#83817d",
      "#9c9993",
      "#b6b2aa",
      "#cfcac1",
      "#e6e1d8",
      "#f7f4ee",
      "#0c1120",
      "#131a2e",
      "#1b2540",
      "#262f4a",
      "#dfe9ff",
      "#0a2259",
      "#0f2f72",
      "#15408c",
      "#1d53a6",
      "#2a69bf",
      "#4386d3",
      "#6eaeea",
      "#a8d3f6",
      "#e8f0fa",
      "#c2d0e3",
      "#8b9fbc",
      "#2f4a26",
      "#3b5a2c",
      "#5b7238",
      "#7a9150",
      "#77783f",
      "#8f8550",
      "#a8955e",
      "#6b5634",
      "#b9774a",
      "#8a4838"
    ]
  };
  var W = 200;
  var H = 100;
  var EYE = 37;
  var F = 112;
  var CAM_H = 20;
  var RM = 1500;
  var ZMAX = 520;
  var EC = [141, 32];
  var ER = 22;
  var LON0 = 3.5;
  var RISE = 5;
  var RISE_T = 150;
  var DOTS = " \xB7\u2022\u25CF";
  var COVER = [0, 0.3, 0.6, 1];
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => v / 16 - 0.47);
  var BRIGHT = [[24, 9, 1, 4.6], [67, 27, 0.85, 3.4], [99, 12, 0.95, 5.8], [189, 7, 0.8, 4.1]];
  var SUN = (() => {
    const v = [0.94, 0.14, -0.3];
    const l = Math.hypot(...v);
    return v.map((c) => c / l);
  })();
  function hash(x, y) {
    let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
    h = Math.imul(h ^ h >>> 13, 1274126177);
    return ((h ^ h >>> 16) >>> 0) / 4294967296;
  }
  function noise(x, y, period) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const fx = x - xi, fy = y - yi;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    let x0 = xi, x1 = xi + 1;
    if (period) {
      x0 = (xi % period + period) % period;
      x1 = (x0 + 1) % period;
    }
    const a = hash(x0, yi), b = hash(x1, yi), c = hash(x0, yi + 1), d = hash(x1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function fbm(x, y, octaves, period) {
    let s = 0, n = 0, amp = 0.5, f = 1;
    for (let i = 0; i < octaves; i++) {
      s += amp * noise(x * f, y * f, period * f);
      n += amp;
      amp *= 0.5;
      f *= 2;
    }
    return s / n;
  }
  var clamp = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
  var smooth = (a, b, v) => {
    const k = clamp((v - a) / (b - a));
    return k * k * (3 - 2 * k);
  };
  var mix = (a, b, k) => a + (b - a) * k;
  var hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16) / 255);
  var bowl = (q, r) => r * ((q < 1 ? -0.36 * (1 - q * q) : 0) + 0.14 * Math.exp(-(((q - 1) / 0.25) ** 2)));
  function craters(X, Z, cell, salt, r0, r1, p) {
    const ci = Math.floor(X / cell), cj = Math.floor(Z / cell);
    let h = 0;
    for (let j = cj - 1; j <= cj + 1; j++) {
      for (let i = ci - 1; i <= ci + 1; i++) {
        if (hash(i + salt, j - salt) > p)
          continue;
        const cx = (i + hash(i, j + salt * 3)) * cell, cz = (j + hash(i + salt * 5, j)) * cell;
        const e = hash(j + salt, i - salt * 7);
        const r = cell * (r0 + (r1 - r0) * e * e);
        const dx = X - cx, dz = Z - cz, d2 = dx * dx + dz * dz;
        if (d2 > 4 * r * r)
          continue;
        h += bowl(Math.sqrt(d2) / r, r) * 0.95;
      }
    }
    return h;
  }
  var ROCKS = [[30, 50, 2.4], [62, 63, 1.8], [12, 70, 1.3], [-4, 45, 1.2], [90, 55, 1.6], [46, 90, 1.4]];
  function height(X, Z) {
    let h = 6 * fbm(X * 6e-3 + 50, Z * 6e-3 + 50, 3, 0) + 0.6 * fbm(X * 0.04, Z * 0.04, 2, 0);
    if (Z > 150) {
      const lift = smooth(150, 300, Z);
      const m = 1 - Math.abs(2 * fbm(X * 6e-3 + 7, Z * 6e-3, 4, 0) - 1);
      h += lift * (28 * Math.exp(-(((X + 260) / 230) ** 2)) + 45 * (m * m - 0.35));
      const ridge = Math.exp(-(((Z - 205) / 20) ** 2)) * Math.exp(-(((X + 140) / 130) ** 2));
      h += ridge * 22 * (0.35 + fbm(X * 0.018 + 3, Z * 0.01, 3, 0));
    }
    if (Z > 90)
      h += craters(X, Z, 110, 11, 0.14, 0.34, 0.55) * smooth(90, 150, Z);
    if (Z < 300)
      h += craters(X, Z, 34, 23, 0.12, 0.36, 0.85);
    if (Z < 170)
      h += craters(X, Z, 10, 37, 0.12, 0.34, 0.85) * smooth(170, 110, Z);
    {
      const dx = X + 24, dz = Z - 58;
      const q = Math.sqrt(dx * dx + dz * dz) / 16;
      if (q < 2)
        h += bowl(q, 16);
    }
    if (Z < 90) {
      const c = 5, ci = Math.floor(X / c), cj = Math.floor(Z / c);
      if (hash(ci + 91, cj) < 0.14) {
        const bx = (ci + 0.2 + 0.6 * hash(ci, cj + 92)) * c, bz = (cj + 0.2 + 0.6 * hash(ci + 93, cj)) * c;
        const br = 0.3 + 0.5 * hash(ci + 94, cj + 95) ** 2;
        const d2 = ((X - bx) ** 2 + (Z - bz) ** 2) / (br * br);
        if (d2 < 4)
          h += br * 0.9 * Math.exp(-d2 * 1.4);
      }
      for (const [bx, bz, br] of ROCKS) {
        const d2 = ((X - bx) ** 2 + (Z - bz) ** 2) / (br * br);
        if (d2 < 1)
          h += br * (0.85 + 0.3 * noise(X * 1.3, Z * 1.3, 0)) * Math.sqrt(1 - d2);
      }
    }
    return h;
  }
  function earthrise() {
    const P = meta.palette.map(hex);
    const N = W * H;
    const lut = new Uint8Array(32768).fill(255);
    const nearest = (r, g, b) => {
      const k = Math.min(31, r * 31.99 | 0) << 10 | Math.min(31, g * 31.99 | 0) << 5 | Math.min(31, b * 31.99 | 0);
      if (lut[k] !== 255)
        return lut[k];
      let best = 0, bd = 1e9;
      for (let i = 0; i < P.length; i++) {
        const dr = P[i][0] - r, dg = P[i][1] - g, db = P[i][2] - b;
        const d = 0.3 * dr * dr + 0.5 * dg * dg + 0.2 * db * db;
        if (d < bd)
          bd = d, best = i;
      }
      return lut[k] = best;
    };
    const chars = new Array(N).fill(" ");
    const cols = new Uint8Array(N);
    const dot = (k, x, r, cr, cg, cb, floor, cap) => {
      const peak = Math.max(cr, cg, cb, 1e-4);
      const level = clamp(floor + (1 - floor) * Math.pow(peak, 0.85) * 0.95);
      const step = Math.max(0, Math.min(3, Math.round(level * 3 + BAYER[(r & 3) * 4 + (x & 3)])));
      chars[k] = DOTS[step];
      const want = step ? Math.min(1, (level + 0.06) / COVER[step]) : 0;
      const s = Math.min(cap, 0.3 + 0.7 * want) / peak;
      cols[k] = nearest(clamp(cr * s), clamp(cg * s), clamp(cb * s));
    };
    const ground = new Uint8Array(N);
    const top = new Int16Array(W).fill(H);
    const gx = new Float32Array(N), gz = new Float32Array(N), gy = new Float32Array(N);
    const camY = height(0, 7) + CAM_H;
    for (let c = 0; c < W; c++) {
      const dir = (c + 0.5 - W / 2) / F;
      let topR = H, Z = 26, prevY = 0, prevZ = 0, prevF = 1e9;
      while (Z < ZMAX && topR > 0) {
        const X = dir * Z;
        const hy = height(X, Z);
        const Y = hy - Z * Z / (2 * RM);
        const yf = EYE - F * (Y - camY) / Z;
        let r0 = Math.max(0, Math.ceil(yf - 0.5));
        for (let r = r0; r < topR; r++) {
          const a = prevF > yf + 1e-6 ? clamp((prevF - (r + 0.5)) / (prevF - yf)) : 1;
          const k = r * W + c;
          ground[k] = 1;
          gz[k] = prevZ ? mix(prevZ, Z, a) : Z;
          gx[k] = dir * gz[k];
          gy[k] = prevZ ? mix(prevY, hy, a) : hy;
        }
        if (r0 < topR)
          topR = r0;
        prevF = yf, prevY = hy, prevZ = Z;
        Z += 0.03 + Z * 0.012;
      }
      top[c] = topR;
    }
    const sr = new Float32Array(N), sg = new Float32Array(N), sb = new Float32Array(N), sf = new Float32Array(N), scap = new Float32Array(N).fill(1);
    for (let r = 0; r < H; r++) {
      for (let x = 0; x < W; x++) {
        const k = r * W + x;
        if (!ground[k])
          continue;
        const X = gx[k], Z = gz[k], Y = gy[k];
        const e = 0.1 + Z * 4e-3;
        const hx = (height(X + e, Z) - height(X - e, Z)) / (2 * e);
        const hz = (height(X, Z + e) - height(X, Z - e)) / (2 * e);
        const nl = Math.hypot(hx, 1, hz);
        const lam = (-hx * SUN[0] + SUN[1] - hz * SUN[2]) / nl;
        const vx = -X, vy = camY - Y, vz = -Z, vl = Math.hypot(vx, vy, vz);
        const mu = Math.max(0.02, (-hx * vx + vy - hz * vz) / (nl * vl));
        let lit = 0;
        if (lam > 0) {
          lit = 1;
          let s = 0.1 + Z * 3e-3;
          while (s < 120) {
            const px = X + SUN[0] * s, pz = Z + SUN[2] * s, py = Y + SUN[1] * s;
            const d = py - height(px, pz);
            if (d < 0) {
              lit = 0;
              break;
            }
            lit = Math.min(lit, d * 30 / s);
            s += 0.05 + s * 0.2;
          }
          lit = smooth(0, 1, lit);
        }
        const albedo = 0.5 + 0.9 * fbm(X * 0.025 + 3, Z * 0.025, 3, 0) + 0.3 * (fbm(X * 0.35, Z * 0.35, 2, 0) - 0.5) - 0.22 * smooth(0.46, 0.64, fbm(X * 35e-4, Z * 35e-4 + 20, 3, 0));
        const ls = lam > 0 ? (0.2 * lam / (lam + mu) + 2.6 * lam) * lit : 0;
        const vig = 1 - 0.3 * smooth(84, 102, r) * smooth(30, 100, Math.abs(x - 100));
        let b = Math.pow((1 - Math.exp(-ls * 1.5)) * albedo, 1) * vig;
        const crest = r - top[x];
        if (crest < 2 && lit > 0.2)
          b = Math.max(b, (crest ? 0.55 : 0.85) * albedo);
        const fill = lit > 0.02 || b > 0.03 ? 8e-3 + 7e-3 * clamp(-hz / nl + 0.5) : 0;
        sr[k] = b * 1 + fill * 0.75;
        sg[k] = b * 0.95 + fill * 0.85;
        sb[k] = b * 0.86 + fill * 1.2;
        sf[k] = 0;
        scap[k] = 0.42 + 0.62 * b;
      }
    }
    const near = (x, r) => Math.hypot(x + 0.5 - EC[0], r + 0.5 - (EC[1] - RISE / 2)) < 2 * ER;
    for (let r = 0; r < H; r++) {
      for (let x = 0; x < W; x++) {
        const k = r * W + x;
        if (ground[k])
          continue;
        const bandD = (r - (4 + x * 0.32)) / 1.05;
        const band = Math.exp(-((bandD / 10) ** 2)) * smooth(0.35, 0.65, fbm(x * 0.05, r * 0.08, 3, 0)) * smooth(120, 70, x);
        let cr = 0, cg = 0, cb = 0, cap = 1;
        const hs = hash(x * 3 + 1, r * 7 + 2);
        if (hs > 0.994 - 0.05 * band && !near(x, r)) {
          const m = Math.pow(hash(x + 17, r + 29), 3);
          const s = 0.2 + 0.5 * m;
          const tint = hash(x + 5, r + 77);
          const [tr2, tg2, tb2] = tint < 0.3 ? [0.84, 0.9, 1] : tint > 0.88 ? [1, 0.93, 0.84] : [0.96, 0.96, 0.98];
          cr = s * tr2, cg = s * tg2, cb = s * tb2;
        }
        sr[k] = cr, sg[k] = cg, sb[k] = cb, sf[k] = 0, scap[k] = cap;
      }
    }
    for (let k = 0; k < N; k++)
      dot(k, k % W, k / W | 0, sr[k], sg[k], sb[k], sf[k], scap[k]);
    const TW = 192, TH = 96;
    const tr = new Float32Array(TW * TH), tg = new Float32Array(TW * TH), tb = new Float32Array(TW * TH), sea = new Float32Array(TW * TH);
    const cloud = new Float32Array(TW * TH);
    const storms = [[0.9, 0.8, 1], [3.1, -0.85, -1], [4.6, 0.62, 1], [1.9, 0.25, 1], [5.6, -0.55, -1]];
    const elev = new Float32Array(TW * TH);
    for (let j = 0; j < TH; j++) {
      const v = (j + 0.5) / TH, lat = (0.5 - v) * Math.PI, al = Math.abs(lat);
      for (let i = 0; i < TW; i++) {
        const u = i / TW, lon = u * Math.PI * 2, t = j * TW + i;
        const wx = fbm(u * 6, v * 3 + 9, 3, 6);
        elev[t] = fbm(u * 8 + 1.6 * wx, v * 4, 5, 8) - 0.04 * smooth(1.2, 1.5, al);
        let cx = u * 14, cy = v * 7;
        for (const [slon, slat, spin] of storms) {
          let dl = lon - slon;
          dl -= Math.round(dl / (Math.PI * 2)) * Math.PI * 2;
          const lx = dl * Math.cos(lat), ly = lat - slat;
          const dd = Math.hypot(lx, ly);
          const a = spin * 5 * Math.exp(-dd / 0.2);
          if (a * spin > 0.02) {
            const ca = Math.cos(a), sa = Math.sin(a);
            cx += (lx * ca - ly * sa - lx) / (Math.PI * 2) * 14;
            cy -= (lx * sa + ly * ca - ly) / Math.PI * 7;
          }
        }
        const q = fbm(cx * 0.5 + 3, cy * 1.2, 3, 7);
        const n0 = fbm(cx + 1.6 * q, cy * 1.3 + 0.5 * q, 5, 14);
        const n = 0.4 * n0 + 0.6 * (1 - Math.abs(2 * fbm(cx * 1.5 + 2.2 * q, cy * 1.6 + 9, 4, 21) - 1));
        const belt = 0.05 * Math.exp(-((lat / 0.12) ** 2)) - 0.07 * Math.exp(-(((al - 0.42) / 0.16) ** 2)) + 0.05 * Math.exp(-(((al - 0.95) / 0.25) ** 2));
        cloud[t] = n + belt;
      }
    }
    const quantile = (A, p) => {
      const s = Float32Array.from(A).sort();
      return s[Math.floor(p * (s.length - 1))];
    };
    const shore = quantile(elev, 0.7), c0 = quantile(cloud, 0.6), c1 = quantile(cloud, 0.86);
    for (let j = 0; j < TH; j++) {
      const v = (j + 0.5) / TH, lat = (0.5 - v) * Math.PI, al = Math.abs(lat);
      for (let i = 0; i < TW; i++) {
        const u = i / TW, t = j * TW + i, e = elev[t];
        const land = smooth(shore - 4e-3, shore + 6e-3, e);
        const ice = smooth(1.22, 1.32, al + 0.12 * fbm(u * 12, v * 6, 2, 12));
        const grain = fbm(u * 36 + 2, v * 18, 3, 36) - 0.5;
        const arid = clamp(Math.exp(-(((al - 0.4) / 0.22) ** 2)) * (0.1 + 1.2 * fbm(u * 10 + 4, v * 5, 3, 10)) + (e - shore - 0.04) * 4 + 0.8 * grain);
        const relief = 1 + 1.2 * grain - 2.5 * Math.max(0, e - shore - 0.08);
        let r = mix(0.13, 0.4, arid) * relief, g = mix(0.25, 0.34, arid) * relief, b = mix(0.08, 0.19, arid) * relief;
        const shelf = smooth(shore - 0.06, shore, e);
        const or = mix(0.025, 0.07, shelf), og = mix(0.11, 0.3, shelf), ob = mix(0.38, 0.62, shelf);
        r = mix(or, r, land), g = mix(og, g, land), b = mix(ob, b, land);
        r = mix(r, 0.92, ice), g = mix(g, 0.95, ice), b = mix(b, 0.99, ice);
        tr[t] = r, tg[t] = g, tb[t] = b, sea[t] = (1 - land) * (1 - ice);
        cloud[t] = smooth(c0, c1, cloud[t]);
      }
    }
    const sample = (A, lon, vy) => {
      const fx = (lon / (Math.PI * 2) % 1 + 1) % 1 * TW;
      const x0 = Math.floor(fx), ax = fx - x0, x1 = (x0 + 1) % TW;
      const y0 = Math.max(0, Math.min(TH - 2, Math.floor(vy))), ay = clamp(vy - y0);
      const a = A[y0 * TW + x0], b = A[y0 * TW + x1], c = A[y0 * TW + TW + x0], d = A[y0 * TW + TW + x1];
      return a + (b - a) * ax + (c - a) * ay + (a - b - c + d) * ax * ay;
    };
    const L = [SUN[0], SUN[1], -SUN[2]];
    const HV = (() => {
      const v = [L[0], L[1], L[2] + 1];
      const l = Math.hypot(...v);
      return v.map((c) => c / l);
    })();
    const tilt = 0.4, nod = 0.22;
    const ct = Math.cos(tilt), st = Math.sin(tilt), cn = Math.cos(nod), sn = Math.sin(nod);
    const box = [];
    for (let r = Math.max(0, EC[1] - RISE - ER - 13); r <= Math.min(H - 1, EC[1] + ER + 2); r++) {
      for (let x = EC[0] - ER - 13; x <= EC[0] + ER + 13; x++)
        if (!ground[r * W + x])
          box.push(r * W + x);
    }
    const twinkle = [];
    for (const [x, r, s, p] of BRIGHT) {
      for (const [ox, oy, w] of [[0, 0, 1], [-1, 0, 0.2], [1, 0, 0.2], [0, -1, 0.2], [0, 1, 0.2]]) {
        const k = (r + oy) * W + x + ox;
        if (!ground[k])
          twinkle.push([k, x + ox, r + oy, s * w, p, hash(x, r) * 6.28, w === 1]);
      }
    }
    const dirty = new Uint8Array(H);
    for (const k of box)
      dirty[k / W | 0] = 1;
    for (const [k] of twinkle)
      dirty[k / W | 0] = 1;
    const lines = [];
    for (let r = 0; r < H; r++)
      lines.push(chars.slice(r * W, (r + 1) * W).join(""));
    return (t, { color } = {}) => {
      const spin = t * 0.045;
      const drift = t * 0.012;
      const ey = EC[1] - RISE * (0.5 - 0.5 * Math.cos(t / RISE_T * Math.PI * 2));
      for (const k of box) {
        const x = k % W, r = k / W | 0;
        let cr = sr[k], cg = sg[k], cb = sb[k], cap = scap[k], floor = 0;
        const dx = x + 0.5 - EC[0], dy = r + 0.5 - ey;
        const d = Math.hypot(dx, dy);
        if (d >= ER - 1 && d < ER + 12) {
          const side = smooth(-0.3, 0.75, (dx * L[0] - dy * L[1]) / d);
          let g = Math.exp(-Math.max(0, d - ER) / 1.2) * 0.55 * side;
          if (g < 0.05)
            g = 0;
          cr += 0.25 * g, cg += 0.52 * g, cb += 1 * g;
          if (g > 0)
            cap = 1;
        }
        if (d < ER) {
          const nx = dx / ER, ny = -dy / ER, q2 = nx * nx + ny * ny;
          const nz = Math.sqrt(1 - q2);
          const ax = nx * ct + ny * st;
          const ay0 = -nx * st + ny * ct;
          const ay = ay0 * cn - nz * sn;
          const az = ay0 * sn + nz * cn;
          const lat = Math.asin(Math.max(-1, Math.min(1, ay)));
          const lon = Math.atan2(ax, az) + LON0 + spin;
          const vy = (0.5 - lat / Math.PI) * TH - 0.5;
          const ndl = nx * L[0] + ny * L[1] + nz * L[2];
          const day = smooth(-5e-3, 0.06, ndl) * (0.45 + 0.8 * Math.sqrt(clamp(ndl)));
          const dusk = Math.exp(-(((ndl - 0.02) / 0.035) ** 2));
          const cl = sample(cloud, lon + drift, vy);
          const sh = sample(cloud, lon + drift - 0.03, vy + 0.4);
          const sw = sample(sea, lon, vy);
          let er = sample(tr, lon, vy), eg = sample(tg, lon, vy), eb = sample(tb, lon, vy);
          const shade = 1 - 0.45 * sh * (1 - cl);
          er *= shade, eg *= shade, eb *= shade;
          er = mix(er, 0.95, cl), eg = mix(eg, 0.97, cl), eb = mix(eb, 1, cl);
          er *= day * (1 + 0.06 * dusk), eg *= day * (1 - 0.03 * dusk), eb *= day * (1 - 0.1 * dusk);
          const glint = Math.pow(Math.max(0, nx * HV[0] + ny * HV[1] + nz * HV[2]), 70) * 0.8 * sw * (1 - cl);
          const rim = Math.pow(1 - nz, 2.2) * smooth(0, 0.3, ndl);
          er += glint * 0.95 + rim * 0.2;
          eg += glint * 0.92 + rim * 0.42;
          eb += glint * 0.85 + rim * 0.85;
          const edge = smooth(1, 0.95, Math.sqrt(q2));
          cr = mix(cr, er, edge), cg = mix(cg, eg, edge), cb = mix(cb, eb, edge);
          cap = mix(1, 0.66, (1 - sw) * (1 - cl) * smooth(0.95, 0.85, Math.abs(ay)));
          floor = 0.15 * Math.min(1, day) * edge;
        }
        dot(k, x, r, cr, cg, cb, floor, cap);
      }
      for (const [k, x, r, s, p, ph, core] of twinkle) {
        const v = s * (0.86 + 0.14 * Math.sin(t / p * Math.PI * 2 + ph));
        if (core)
          dot(k, x, r, v * 0.97, v * 0.98, v, 0, 1);
        else
          dot(k, x, r, Math.max(sr[k], v * 0.95), Math.max(sg[k], v), Math.max(sb[k], v * 1.15), 0, 0.6);
      }
      for (let r = 0; r < H; r++)
        if (dirty[r])
          lines[r] = chars.slice(r * W, (r + 1) * W).join("");
      if (color)
        color.set(cols);
      return lines.join("\n");
    };
  }

  // earthrise-scene.src.js
  function tokenEarthrise(canvas) {
    const styles = getComputedStyle(canvas);
    const ink = styles.getPropertyValue("--earth-ink").trim();
    const blue = styles.getPropertyValue("--earth-blue").trim();
    const palette = meta.palette.map((color, index) => index >= 17 && index <= 24 ? blue : ink);
    return {
      default: earthrise,
      meta: { ...meta, palette, ground: void 0 }
    };
  }
  var stop = null;
  var themeObserver = null;
  var destroyed = false;
  function mountScene() {
    if (stop || destroyed) return;
    const canvas = document.querySelector("#earthriseCanvas");
    const wrapper = canvas?.closest(".earthrise");
    if (!canvas || !wrapper) return;
    try {
      wrapper.classList.add("is-ready");
      stop = mount(canvas, tokenEarthrise(canvas));
    } catch (error) {
      wrapper.classList.remove("is-ready");
      console.warn("Earthrise could not be rendered; entry content remains available.", error);
    }
  }
  function remountScene() {
    if (!stop || destroyed) return;
    stop();
    stop = null;
    mountScene();
  }
  function destroy() {
    if (destroyed) return;
    destroyed = true;
    if (themeObserver) themeObserver.disconnect();
    themeObserver = null;
    if (stop) stop();
    stop = null;
  }
  window.InkstoneEarthrise = {
    isMounted: () => Boolean(stop),
    destroy
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountScene, { once: true });
  } else {
    mountScene();
  }
  themeObserver = new MutationObserver(remountScene);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"]
  });
  window.addEventListener("pagehide", (event) => {
    if (!event.persisted) destroy();
  });
})();
/*! ascii.rest Earthrise + mount helpers
 * Copyright (c) 2026 bas3line (https://github.com/bas3line)
 * MIT License; see vendor/ascii-rest/LICENSE.
 */
