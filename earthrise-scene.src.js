/*! ascii.rest Earthrise + mount helpers
 * Copyright (c) 2026 bas3line (https://github.com/bas3line)
 * MIT License; see vendor/ascii-rest/LICENSE.
 */
import { mount } from './vendor/ascii-rest/mount.js';
import earthrise, { meta } from './vendor/ascii-rest/earthrise.js';

// 保留官方 Earthrise 帧算法，仅将海洋与大气层映射为品牌蓝，其余保持 text/Mute。
// 原作品的色彩索引 17–24 对应蓝色海洋、高光和大气边缘。
function tokenEarthrise(canvas) {
  const styles = getComputedStyle(canvas);
  const ink = styles.getPropertyValue('--earth-ink').trim();
  const blue = styles.getPropertyValue('--earth-blue').trim();
  const palette = meta.palette.map((color, index) => (index >= 17 && index <= 24 ? blue : ink));
  return {
    default: earthrise,
    meta: { ...meta, palette, ground: undefined },
  };
}

let stop = null;
let themeObserver = null;
let destroyed = false;

function mountScene() {
  if (stop || destroyed) return;
  const canvas = document.querySelector('#earthriseCanvas');
  const wrapper = canvas?.closest('.earthrise');
  if (!canvas || !wrapper) return;

  try {
    wrapper.classList.add('is-ready');
    stop = mount(canvas, tokenEarthrise(canvas));
  } catch (error) {
    wrapper.classList.remove('is-ready');
    console.warn('Earthrise could not be rendered; entry content remains available.', error);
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
  destroy,
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountScene, { once: true });
} else {
  mountScene();
}

// mount() 的调色板在挂载时确定；主题变化时通过同一生命周期重挂，避免残留旧色 atlas。
themeObserver = new MutationObserver(remountScene);
themeObserver.observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['data-theme'],
});

window.addEventListener('pagehide', (event) => {
  if (!event.persisted) destroy();
});
