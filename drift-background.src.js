import { background, drift, defineHover } from 'asciify-engine/kit';

// Asciify /backgrounds 的 Drift 选择。
// renderStyle/characters 为 original，因此不覆盖 look 或 charset；
// scene: flow 是 drift 预设自身场景；word 仅属于 wordField，不传入；
// scheme 是网站预览主题，页面仍沿用现有 data-theme 明暗切换；
// algorithm: bayer4 配合 ditherStrength: 0，对应公开选项 dither: 0。
export const DRIFT_SETTINGS = Object.freeze({
  palette: '#717171',
  cellSize: 9,
  speed: 1,
  opacity: 1,
  cursor: 'lantern',
  mark: 'glyph',
  dither: 0,
});

/* ---------------------------------------------------------
   零星品牌蓝
   ---------------------------------------------------------
   引擎没有「逐字符换色」的公开选项，但字段接受自定义 effect：
   每个格子每帧跑一段 GLSL，可以改写该格的 ink 与 inkAmount。
   这里按单元格做哈希抽签，命中的格子把字符换成品牌蓝。

   抽签只跟格子坐标有关（不掺时间）：掺了时间就要在两轮随机数之间插值，
   而两个均匀随机数插值后的分布不再是均匀的，命中率会在 0 到 2× 目标之间摆动。
   命中率由 --drift-accent-ratio 控制，落到「看得见的字符」上约 2%。

   kit 只把 effect 工厂导出成 defineHover（它就是 defineFieldEffect 的别名，
   指针只是它最常见的用法）；这里借来做一个与指针无关的常驻着色。
   --------------------------------------------------------- */
const SPECK_RATIO = 0.0114;

// drift 的字符集是 " .:-=+*#"（含空格共 8 个），所以第一个可见字形（'.'）的
// 色调档位就是 1/(8-1)。下面 shade 里的切分点必须与它对上，改字符集要一起改。
const FIRST_GLYPH_TONE = 1 / 7;

const brandSpecks = defineHover({
  name: 'brand-specks',
  // r/g/b 由主题 Token 写入，ratio 是命中率，first 是第一个可见字形的色调档位
  params: { r: 0.08, g: 0.33, b: 0.66, ratio: SPECK_RATIO, first: FIRST_GLYPH_TONE },
  animate: true,
  shade: `
    // 引擎挂上任何 effect 之后，着色器会把「有色调的格子」的字形索引下限抬到 1：
    //   if (tone > .008) index = clamp(index + floor(fxGlyph + .5), 1., uCount - 1.);
    // 原生会留白（index 0 = 空格）的暗格于是全被画成 '.'，实测覆盖率从 28% 翻到 57%，
    // 看起来就是「整屏铺满点」。
    //
    // 原生索引是 index = floor(tone * (uCount - 1))，所以 tone < 1/(uCount-1) 的格子
    // 本来就该是空格。这里按同一个档位切一刀：不够一个字形档的色调归零（留白），
    // 够的原样透过。密度、字形选择、以及指针光斑那圈渐隐全部回到不挂 effect 时的样子，
    // 不需要再对光斑做任何特殊处理 —— 抬升是引擎自己叠在 tone 上的，切分点一致性已经保住了它。
    tone *= step(params.first, tone);

    // 每格一次稳定抽签：命中的格子一直是蓝的，字符流过来就染蓝
    // （不做按时间的重新抽签：两轮随机数做插值会让命中率在 0 到 2×目标之间摆动）
    float roll = hash(cell + vec2(11.3, 4.7));
    float picked = step(roll, params.ratio);
    // 命中格再按各自的相位缓慢呼吸，浓淡在 0.86–1 之间，避免一片死蓝
    float phase = hash(cell + vec2(29.1, 71.3));
    float shimmer = mix(0.86, 1.0, 0.5 + 0.5 * sin(time * 0.35 + phase * 6.28318));
    ink = vec3(params.r, params.g, params.b);
    inkAmount = picked * shimmer;
  `,
});

// #rrggbb / rgb() 都收，统一折成 0–1 的 GLSL 分量
function toUnitRgb(css) {
  const text = String(css || '').trim();
  const hex = text.match(/^#([\da-f]{3}|[\da-f]{6})$/i);
  if (hex) {
    const value = hex[1].length === 3
      ? hex[1].split('').map((c) => c + c).join('')
      : hex[1];
    return [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255);
  }
  const rgb = text.match(/^rgba?\(([^)]+)\)$/i);
  if (rgb) {
    const parts = rgb[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    if (parts.length >= 3 && parts.slice(0, 3).every(Number.isFinite)) {
      return parts.slice(0, 3).map((n) => Math.min(1, Math.max(0, n / 255)));
    }
  }
  return null;
}

function readToken(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function speckRatio() {
  const value = parseFloat(readToken('--drift-accent-ratio'));
  return Number.isFinite(value) && value > 0 && value < 1 ? value : SPECK_RATIO;
}

// 把当前主题的品牌蓝写进 effect 参数；返回是否真的改了（没改就不触发重绘）
function applySpeckInk() {
  const rgb = toUnitRgb(readToken('--drift-accent'));
  if (!rgb) return false;
  const { r, g, b, ratio } = brandSpecks.params;
  const next = { ratio: speckRatio() };
  [next.r, next.g, next.b] = rgb;
  if (r === next.r && g === next.g && b === next.b && ratio === next.ratio) return false;
  Object.assign(brandSpecks.params, next);
  return true;
}


function driftPalette() {
  return getComputedStyle(document.documentElement).getPropertyValue('--drift-ink').trim()
    || DRIFT_SETTINGS.palette;
}

let handle = null;
let clearObserver = null;
let themeObserver = null;
let sizeObserver = null;
let clearFrame = 0;
let readyTimer = null;
let cpuReadyTimer = null;
let destroyed = false;
let host = null;    // 报告就绪状态的 .stage
let layer = null;   // 字符场实际挂载的固定背景层
let narrowBound = false;
let clearRect = null;
let clearRects = [];

const CLEAR_VERTICAL_INSET = 96;

// 窄屏阈值与样式表断点一致（639px）
const narrowQuery = window.matchMedia('(max-width: 639px)');

function activeCopy() {
  return document.querySelector('.main .pane:not([hidden])') || document.querySelector('.main');
}

// 取布局视口宽度判断，与 CSS 媒体查询同源（clientWidth 不含滚动条）。
// 不用缓存的 MediaQueryList.matches：部分环境下窗口缩放后它不刷新，
// 会让字符场一直停在窄屏那套参数上。
function isNarrow() {
  return document.documentElement.clientWidth <= 639;
}

// 窄屏压暗程度的取值：走主题 Token（--drift-narrow-opacity），
// 浅色底上同样的灰点更扎眼，所以浅色比深色低一档
function narrowOpacity() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--drift-narrow-opacity').trim();
  const value = parseFloat(raw);
  return Number.isFinite(value) && value > 0 ? value : 0.4;
}

// 只收紧纵向净空：上下各内收 96px，让 Drift 在面板顶部和底部露出。
// background() 只把函数/数组识别为 rects，因此必须直接传函数，不能包成 { rects }。
function readClearRects() {
  const bounds = activeCopy().getBoundingClientRect();
  const height = Math.max(1, bounds.height - CLEAR_VERTICAL_INSET * 2);
  const next = {
    left: bounds.left,
    top: bounds.top + (bounds.height - height) / 2,
    width: bounds.width,
    height,
  };
  if (!clearRect
    || clearRect.left !== next.left
    || clearRect.top !== next.top
    || clearRect.width !== next.width
    || clearRect.height !== next.height) {
    clearRect = next;
    clearRects = [next];
  }
  return clearRects;
}

// 字符场的两种垫底方式：
// - 宽屏：净空区 = 面板上下各内收一段的矩形，字符退到版心两侧，正文保持干净
// - 窄屏：面板几乎占满视口，内收后只剩内容区上下两窄条字符，
//   读起来像「动效在内容下方独占了一块」；因此窄屏不挖净空，
//   改为整体压低不透明度，让字符场真正垫在内容下面铺满全屏
function ink() {
  return isNarrow()
    ? { clear: false, opacity: narrowOpacity() }
    : { clear: readClearRects, opacity: 1 };
}

// 净空区尺寸同步：.main 的高度跟随内容，字体加载完成或切换领取态都会改变 .pane 的高度。
// 这类纯尺寸变化不产生 DOM mutation，MutationObserver 捕捉不到，
// 净空框会停留在首帧尺寸上，与内容块错位，所以单独补一个 ResizeObserver。
function syncClear() {
  clearFrame = 0;
  if (handle && !destroyed) handle.update(ink());
}

function scheduleClear() {
  if (clearFrame || !handle || destroyed) return;
  clearFrame = requestAnimationFrame(syncClear);
}

// 断点切换：只改净空与不透明度，不重挂渲染器
// 除了 matchMedia 的 change 事件，窗口尺寸本身也兜一层（拖拽缩放时事件未必按序触发）
let resizeTimer = 0;

function onNarrowChange() {
  if (handle && !destroyed) handle.update(ink());
}

function onWindowResize() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(onNarrowChange, 120);
}

/* ---------------------------------------------------------
   指针：悬浮光斑与点击涟漪
   ---------------------------------------------------------
   引擎自带一套 DOM 监听，但它挂在字符场自己的元素上；这里的字符场是
   pointer-events: none 的固定背景层，事件永远到不了它，pointerOn 一直是 0，
   光斑与点击涟漪就一起消失了（实测 hover 有感度 0%）。
   与其改层的命中规则（那会挡住正文的点击），不如由这里把 window 上的
   指针事件转给 field.pointer() / field.pulse()。
   坐标按引擎文档：CSS 像素，相对 canvas 左上角。
   --------------------------------------------------------- */
function canvasOffset(event) {
  const canvas = handle?.field?.canvas;
  if (!canvas) return null;
  const rect = canvas.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

// 转发次数，供验收断言确认指针确实进了字段（也给不了别的可观察状态）
let pointerCount = 0;

function onPointerMove(event) {
  if (!handle?.field) return;
  const at = canvasOffset(event);
  if (at) { handle.field.pointer(at.x, at.y); pointerCount += 1; }
}

// 指针离开文档（或窗口失焦）时把光斑收掉，否则它会停在原地
function onPointerLeave() {
  if (handle?.field) handle.field.pointer(null);
}

// 点击：一圈涟漪从落点荡开（reduced motion 下引擎会自行忽略）
function onPointerDown(event) {
  if (!handle?.field || event.button > 0) return;
  const at = canvasOffset(event);
  if (at) { handle.field.pulse({ x: at.x, y: at.y, strength: 0.6 }); pointerCount += 1; }
}

let pointerBound = false;

function bindPointer() {
  if (pointerBound) return;
  window.addEventListener('pointermove', onPointerMove, { passive: true, capture: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true, capture: true });
  document.addEventListener('pointerleave', onPointerLeave);
  document.addEventListener('pointercancel', onPointerLeave);
  pointerBound = true;
}

function unbindPointer() {
  if (!pointerBound) return;
  window.removeEventListener('pointermove', onPointerMove, { capture: true });
  window.removeEventListener('pointerdown', onPointerDown, { capture: true });
  document.removeEventListener('pointerleave', onPointerLeave);
  document.removeEventListener('pointercancel', onPointerLeave);
  pointerBound = false;
}

function clearPending() {
  clearTimeout(readyTimer);
  clearTimeout(cpuReadyTimer);
  readyTimer = null;
  cpuReadyTimer = null;
}

function cleanupRenderer() {
  clearPending();
  if (clearFrame) cancelAnimationFrame(clearFrame);
  clearFrame = 0;
  clearTimeout(resizeTimer);
  window.removeEventListener('resize', onWindowResize);
  if (narrowBound) {
    if (narrowQuery.removeEventListener) narrowQuery.removeEventListener('change', onNarrowChange);
    else if (narrowQuery.removeListener) narrowQuery.removeListener(onNarrowChange);
    narrowBound = false;
  }
  if (clearObserver) clearObserver.disconnect();
  clearObserver = null;
  if (themeObserver) themeObserver.disconnect();
  themeObserver = null;
  if (sizeObserver) sizeObserver.disconnect();
  sizeObserver = null;
  unbindPointer();
  if (handle) handle.destroy();
  handle = null;
  clearRect = null;
  clearRects = [];
  if (host) delete host.dataset.backgroundReady;
}

function fail(error) {
  if (destroyed) return;
  console.warn('Drift background unavailable; keeping the dotted fallback.', error);
  cleanupRenderer();
  window.InkstoneDottedGlow?.resume();
}

function ready() {
  if (!handle || destroyed) return;
  clearPending();
  host.dataset.backgroundReady = 'drift';
  window.InkstoneDottedGlow?.pause();
}

function mount() {
  if (handle || destroyed) return;
  host = document.querySelector('.stage');
  layer = document.querySelector('#driftField');
  const main = document.querySelector('.main');
  if (!host || !main) return;

  try {
    applySpeckInk();
    handle = background(layer || host, {
      preset: drift,
      ...DRIFT_SETTINGS,
      ...ink(),
      palette: driftPalette(),
      // look 会叠在预设自己的 tune 之上：只带 effects，不覆盖 drift 的
      // scale / brightness / blend / lantern 调校
      look: { effects: [brandSpecks] },
      globalLook: false,
      cpuFallback: true,
    });

    if (!handle.supported) {
      cleanupRenderer();
      return;
    }

    // 光斑与点击涟漪由我们自己转发（见 bindPointer 的说明）
    bindPointer();

    // 领取态切换时，让净空区跟随当前可见面板，不重挂渲染器。
    clearObserver = new MutationObserver(() => {
      if (handle) handle.update(ink());
    });
    clearObserver.observe(main, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['hidden'],
    });

    // 尺寸变化：字体换行、窗口缩放、领取态面板高低不同，都会改 .pane 的高度
    if (window.ResizeObserver) {
      sizeObserver = new ResizeObserver(scheduleClear);
      document.querySelectorAll('.main .pane').forEach((pane) => sizeObserver.observe(pane));
    }
    // 字体加载会整体改变行高，且可能晚于首帧，加载完成后重新对齐一次
    document.fonts?.ready.then(scheduleClear).catch(() => {});
    document.fonts?.addEventListener?.('loadingdone', scheduleClear);

    themeObserver = new MutationObserver(() => {
      if (!handle) return;
      handle.update({ palette: driftPalette(), opacity: isNarrow() ? narrowOpacity() : 1 });
      // 散点的品牌蓝也随主题换档（浅色更压得住、暗色更亮一档）
      applySpeckInk();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    // 跨过 639px 断点时切换垫底方式：宽屏挖净空、窄屏整体压暗铺满
    window.addEventListener('resize', onWindowResize);
    if (narrowQuery.addEventListener) {
      narrowQuery.addEventListener('change', onNarrowChange);
      narrowBound = true;
    } else if (narrowQuery.addListener) {
      narrowQuery.addListener(onNarrowChange);
      narrowBound = true;
    }

    // GPU 等公开首帧 Promise；CPU 没有 field.ready，等待其 12fps 路径完成首帧。
    // 超时或编译失败都保留旧点阵，绝不把页面切成空白背景。
    readyTimer = setTimeout(() => fail(new Error('Drift first frame timed out.')), 8000);
    if (handle.field) {
      handle.field.ready.then(ready).catch(fail);
    } else {
      cpuReadyTimer = setTimeout(ready, 180);
    }
  } catch (error) {
    fail(error);
  }
}

function destroy() {
  if (destroyed) return;
  destroyed = true;
  cleanupRenderer();
  window.InkstoneDottedGlow?.resume();
}

// 暴露句柄只用于原型验收与清理；页面离开时必须释放渲染器和观察器。
window.InkstoneDrift = {
  settings: DRIFT_SETTINGS,
  getPalette: driftPalette,
  // 散点着色参数（品牌蓝 + 命中率），供验收断言与调试
  getSpecks: () => ({ ...brandSpecks.params }),
  specks: brandSpecks,
  getClearRect: () => {
    readClearRects();
    return clearRect ? { ...clearRect } : null;
  },
  getHandle: () => handle,
  // 已转发的指针事件数：验收断言用它确认光斑链路是通的（0 就是又断了）
  getPointerEvents: () => pointerCount,
  destroy,
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mount, { once: true });
} else {
  mount();
}

window.addEventListener('pagehide', (event) => {
  if (!event.persisted) destroy();
});
