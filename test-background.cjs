const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');

const ROOT = __dirname;
const RESULTS = path.join(ROOT, 'test-results');
const EXPECTED_SETTINGS = {
  palette: '#717171',
  cellSize: 9,
  speed: 1,
  opacity: 1,
  cursor: 'lantern',
  mark: 'glyph',
  dither: 0,
};
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.json': 'application/json; charset=utf-8',
};

function chromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ].filter(Boolean);
  const found = candidates.find((candidate) => fs.existsSync(candidate));
  if (!found) throw new Error('Set CHROME_PATH to a local Chrome or Edge executable.');
  return found;
}

function serve() {
  const server = http.createServer((request, response) => {
    const pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
    const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const file = path.resolve(ROOT, relative);
    if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      response.writeHead(404).end('Not found');
      return;
    }
    response.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, origin: `http://127.0.0.1:${server.address().port}` });
    });
  });
}

async function waitForDrift(page) {
  await page.waitForFunction(() => {
    const handle = window.InkstoneDrift?.getHandle();
    return handle?.supported && document.querySelector('.stage')?.dataset.backgroundReady === 'drift';
  }, null, { timeout: 20000 });
  await page.evaluate(() => document.fonts.ready);
}

function watchErrors(page, errors) {
  page.on('pageerror', (error) => errors.push(error.message));
}

// 光斑与点击涟漪：字符场挂在 pointer-events: none 的固定层上，引擎自带的 DOM 监听
// 收不到任何事件，所以脚本把 window 上的指针事件转发给 field.pointer()/pulse()。
// 这条链路只在 WebGL 路径存在（CPU 兜底没有 field），必须另起一个不关 GPU 的浏览器验。
async function assertPointerRelay(origin, results) {
  // 不带 --disable-gpu：默认 headless 走 SwiftShader，才拿得到 handle.field
  const browser = await chromium.launch({
    executablePath: chromePath(),
    headless: true,
  });
  const pageErrors = [];
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    watchErrors(page, pageErrors);
    await page.goto(`${origin}/index.html?theme=dark`, { waitUntil: 'load' });
    await waitForDrift(page);

    assert.equal(await page.evaluate(() => !!window.InkstoneDrift.getHandle()?.field), true,
      'Pointer relay needs the WebGL path; the CPU fallback has no field to drive');

    const count = () => page.evaluate(() => window.InkstoneDrift.getPointerEvents());
    const before = await count();
    await page.mouse.move(300, 240);
    await page.mouse.move(520, 420, { steps: 6 });
    await page.waitForTimeout(120);
    const afterHover = await count();
    assert(afterHover > before, `window pointermove must reach the field (before ${before}, after ${afterHover})`);

    // destroy 之后必须解绑，否则监听器会留在 window 上，页面切换还会继续往废掉的字段里写
    await page.evaluate(() => window.InkstoneDrift.destroy());
    await page.waitForTimeout(80);
    const atDestroy = await count();
    await page.mouse.move(760, 560);
    await page.mouse.move(840, 620, { steps: 3 });
    await page.waitForTimeout(120);
    assert.equal(await count(), atDestroy, 'destroy must unbind the pointer relay');

    results.push(`pointer: window pointermove is forwarded to the field (${before} → ${afterHover}) and stops after destroy`);
  } finally {
    await browser.close();
  }
  assert.deepEqual(pageErrors, [], `Unexpected WebGL-path errors: ${pageErrors.join('; ')}`);
}

async function earthriseSnapshot(page, expectedInk, expectedBlue) {
  return page.evaluate(({ ink, blue }) => {
    const canvas = document.querySelector('#earthriseCanvas');
    const context = canvas.getContext('2d');
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let paintedPixels = 0;
    let tokenPixels = 0;
    let blueEarthPixels = 0;
    let blueGroundPixels = 0;
    const matches = (index, target) => Math.abs(pixels[index] - target[0]) <= 12
      && Math.abs(pixels[index + 1] - target[1]) <= 12
      && Math.abs(pixels[index + 2] - target[2]) <= 12;
    for (let index = 0; index < pixels.length; index += 4) {
      if (pixels[index + 3] === 0) continue;
      paintedPixels += 1;
      // 官方 atlas 在分数像素边界重采样，RGB 可能有少量舍入偏差。
      if (matches(index, ink)) tokenPixels += 1;
      if (matches(index, blue)) {
        const pixel = index / 4;
        const x = pixel % canvas.width;
        const y = Math.floor(pixel / canvas.width);
        if (x / canvas.width > 0.55 && y / canvas.height < 0.6) blueEarthPixels += 1;
        if (y / canvas.height >= 0.6) blueGroundPixels += 1;
      }
    }
    const bounds = canvas.getBoundingClientRect();
    return {
      mounted: window.InkstoneEarthrise?.isMounted(),
      width: bounds.width,
      contentWidth: document.querySelector('.act').getBoundingClientRect().width,
      aspect: bounds.height / bounds.width,
      paintedPixels,
      tokenPixels,
      blueEarthPixels,
      blueGroundPixels,
      role: canvas.getAttribute('role'),
      pointerEvents: getComputedStyle(canvas).pointerEvents,
    };
  }, { ink: expectedInk, blue: expectedBlue });
}

function assertEarthrise(scene) {
  assert.equal(scene.mounted, true);
  assert(Math.abs(scene.width - scene.contentWidth) <= 1, 'Earthrise should match the form content width');
  assert(Math.abs(scene.aspect - 0.5) <= 0.01, 'Earthrise should preserve its original 2:1 aspect ratio');
  assert(scene.paintedPixels > 100, 'Earthrise must contain actual painted pixels');
  assert(scene.tokenPixels > 50, 'Earthrise neutral pixels must use text/Mute');
  assert(scene.blueEarthPixels > 10, 'Earthrise Earth must use the active brand blue');
  assert.equal(scene.blueGroundPixels, 0, 'Earthrise blue must stay out of the lunar ground');
  assert.equal(scene.role, 'img');
  assert.equal(scene.pointerEvents, 'none');
}

(async () => {
  fs.mkdirSync(RESULTS, { recursive: true });
  const { server, origin } = await serve();
  const browser = await chromium.launch({
    executablePath: chromePath(),
    headless: true,
    args: ['--disable-gpu'],
  });
  const results = [];
  const errors = [];

  try {
    const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const page = await desktop.newPage();
    watchErrors(page, errors);
    await page.goto(`${origin}/index.html?theme=dark`, { waitUntil: 'load' });
    await waitForDrift(page);
    await page.waitForFunction(() => window.InkstoneEarthrise?.isMounted());

    const initial = await page.evaluate(() => ({
      settings: window.InkstoneDrift.settings,
      fallbackActive: window.InkstoneDottedGlow.isActive(),
      mainZ: getComputedStyle(document.querySelector('.main')).zIndex,
      orgStyle: (() => {
        const org = document.querySelector('.offer__org');
        const style = getComputedStyle(org);
        return {
          fontSize: style.fontSize,
          fontFamily: style.fontFamily,
          borderStyle: style.borderStyle,
          cornerImage: getComputedStyle(org, '::before').backgroundImage,
        };
      })(),
      clearRect: window.InkstoneDrift.getClearRect(),
      paneRect: (() => {
        const rect = document.querySelector('.pane--entry').getBoundingClientRect();
        return { top: rect.top, bottom: rect.bottom, height: rect.height };
      })(),
      artwork: Array.from(document.querySelectorAll('canvas[data-ascii-kit]')).map((canvas) => {
        let paintedPixels = null;
        const context = canvas.getContext('2d');
        if (context) {
          const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
          paintedPixels = 0;
          for (let index = 3; index < pixels.length; index += 4) {
            if (pixels[index] > 0) paintedPixels += 1;
          }
        }
        return {
          ariaHidden: canvas.getAttribute('aria-hidden'),
          pointerEvents: getComputedStyle(canvas).pointerEvents,
          paintedPixels,
        };
      }),
    }));
    assert.deepEqual(initial.settings, EXPECTED_SETTINGS);
    assert.equal(await page.locator('#code').inputValue(), 'LABBN6R2', 'Demo invitation code should be prefilled by default');
    assert.equal(initial.fallbackActive, false);
    assert.equal(initial.mainZ, '2');
    assert.equal(initial.orgStyle.fontSize, '20px', 'Organization nameplate should use 20px type');
    assert(!initial.orgStyle.fontFamily.includes('Fusion Pixel'), 'Organization nameplate should use the sans-serif stack');
    assert.equal(initial.orgStyle.borderStyle, 'solid', 'Organization nameplate should have a visible frame');
    assert.notEqual(initial.orgStyle.cornerImage, 'none', 'Organization nameplate should render its four technical corner marks');
    assert(Math.abs(initial.clearRect.top - initial.paneRect.top - 96) <= 1,
      'Drift clear zone should start 96px inside the entry pane');
    assert(Math.abs(initial.paneRect.bottom - (initial.clearRect.top + initial.clearRect.height) - 96) <= 1,
      'Drift clear zone should end 96px inside the entry pane');
    assert(initial.clearRect.height < initial.paneRect.height,
      'Drift clear zone must be shorter than the entry pane');
    assert(initial.artwork.length > 0);
    assert(initial.artwork.every((canvas) => canvas.ariaHidden === 'true' && canvas.pointerEvents === 'none'));
    assert(initial.artwork.some((canvas) => canvas.paintedPixels > 100), 'Drift must contain actual painted pixels');
    assertEarthrise(await earthriseSnapshot(page, [158, 158, 158], [136, 173, 221]));
    // 零星品牌蓝：暗色取 brand/blue-5（#6495D6），命中率来自 --drift-accent-ratio
    const specksDark = await page.evaluate(() => window.InkstoneDrift.getSpecks());
    assert(Math.abs(specksDark.r * 255 - 0x64) <= 2 && Math.abs(specksDark.g * 255 - 0x95) <= 2
      && Math.abs(specksDark.b * 255 - 0xD6) <= 2, 'Dark specks should use brand/blue-5');
    assert(Math.abs(specksDark.ratio - 0.0114) < 1e-6, 'Speck ratio should come from the token');
    // 密度必须与「不挂 effect」时一致：按第一个可见字形的色调档位补偿，
    // 低于该档位的格子继续留白，避免 effect 把整屏暗格都抬成可见字符。
    assert(Math.abs(specksDark.first - 1 / 7) < 1e-6, 'Speck threshold should match the first visible glyph tone');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(RESULTS, 'drift-desktop-dark.png') });
    results.push('desktop dark: Drift ready; Earthrise uses text/Mute and matches the 360px content width');

    await page.click('#themeBtn');
    await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
    await page.waitForFunction(() => window.InkstoneDrift.getPalette() === '#C2C2BF');
    await page.waitForTimeout(400);
    assertEarthrise(await earthriseSnapshot(page, [122, 131, 148], [21, 84, 168]));
    // 浅色散点改取 brand/blue-6（#1554A8）
    const specksLight = await page.evaluate(() => window.InkstoneDrift.getSpecks());
    assert(Math.abs(specksLight.r * 255 - 0x15) <= 2 && Math.abs(specksLight.g * 255 - 0x54) <= 2
      && Math.abs(specksLight.b * 255 - 0xA8) <= 2, 'Light specks should use brand/blue-6');
    assert(Math.abs(specksLight.ratio - specksDark.ratio) < 1e-6, 'Speck ratio should not change with the theme');
    await page.screenshot({ path: path.join(RESULTS, 'drift-desktop-light.png') });
    results.push('theme switch: Drift and Earthrise both update to their light-theme tokens');

    // 登录态：账号信息、主按钮、换号弹窗、焦点返回与当前账号直接领取。
    await page.click('[data-ver="account"]');
    assert.equal(await page.locator('#accountInfo').isVisible(), true);
    assert.equal(await page.locator('#claimLabel').textContent(), '激活并领取到当前账号');
    assert.equal(await page.locator('#actCode').isVisible(), false);
    assert.equal(await page.locator('#standardStates').isVisible(), false);
    assert.equal(await page.locator('#accountStates').isVisible(), true);
    assert.deepEqual(await page.locator('#accountStates .dot').allTextContents(), ['直接领取', '邮箱验证', '邮箱验证未通过']);
    assert.equal(await page.locator('.account__notice').count(), 0);
    assert.match(await page.locator('#accountInfo').textContent(), /书生小李/);
    assert.match(await page.locator('#accountInfo').textContent(), /138\*{4}8001/);
    assert.match(await page.locator('#accountInfo').textContent(), /512300772/);
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(RESULTS, 'account-desktop-light.png') });
    await page.click('#themeBtn');
    await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(RESULTS, 'account-desktop-dark.png') });
    await page.click('#themeBtn');
    await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
    await page.waitForTimeout(300);

    await page.click('#changePhoneBtn');
    await page.waitForFunction(() => !document.querySelector('#modalRoot').hidden);
    await page.waitForTimeout(180);
    assert.equal(await page.locator('#modalTitle').textContent(), '领取专属礼遇');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'phone');
    await page.screenshot({ path: path.join(RESULTS, 'account-change-phone-modal.png') });
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#modalRoot').isVisible(), false);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'changePhoneBtn');

    await page.click('#claimBtn');
    assert.equal(await page.locator('#claimBtn').isDisabled(), true, 'Claim must prevent duplicate submission while busy');
    await page.waitForSelector('#paneSuccess:not([hidden])');
    assert.equal(await page.locator('#certAccount').textContent(), '138****8001');
    assert.equal(await page.locator('#modalRoot').isVisible(), false, 'Logged-in claim must not require another login');
    const paneChrome = await page.evaluate(() => {
      function readPane(selector) {
        const style = getComputedStyle(document.querySelector(selector));
        const corners = getComputedStyle(document.querySelector(selector), '::before');
        return {
          maxWidth: style.maxWidth,
          border: style.borderTopWidth + ' ' + style.borderTopStyle + ' ' + style.borderTopColor,
          radius: style.borderRadius,
          paddingLeft: style.paddingLeft,
          paddingRight: style.paddingRight,
          backdrop: style.backdropFilter,
          cornerContent: corners.content,
          cornerImage: corners.backgroundImage,
        };
      }
      return { entry: readPane('#paneEntry'), success: readPane('#paneSuccess') };
    });
    assert.deepEqual(paneChrome.success, paneChrome.entry, 'Success and entry panes must share width, frame, backdrop, padding, and corner marks');
    assert.notEqual(paneChrome.success.cornerContent, 'none', 'Success pane must render the same corner marks as entry');
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(RESULTS, 'account-success-framed-light.png') });
    results.push('account: login card, exact CTA, change-phone modal, keyboard focus return, direct account claim, and matching success-pane chrome');

    await page.click('[data-ver="direct"]');
    assert.equal(await page.locator('#accountInfo').isVisible(), false);
    assert.equal(await page.locator('#claimLabel').textContent(), '领取专属墨点');
    await page.click('[data-ver="code"]');
    assert.equal(await page.locator('#actCode').isVisible(), true);
    assert.equal(await page.locator('#actDirect').isVisible(), false);
    results.push('versions: code/direct/account switches preserve the original two flows');

    // 登录态与原异常状态隔离；机构邮箱在同一模块分两步验证。
    await page.click('[data-ex="soldout"]');
    // 需邀请码方案不再先摆输入框：和免邀请码一样直接给结论，只多一个「返回」
    assert.equal(await page.locator('#actHalt').isVisible(), true, 'Code flow now gives the verdict first, same as the no-code flow');
    assert.equal(await page.locator('#actCode').isVisible(), false);
    assert.equal(await page.locator('#haltBackBtn').isVisible(), true, 'Code flow must offer a way back to the invite field');
    assert.equal(await page.locator('#actNote').isVisible(), false, 'The caption row yields its slot to the back action');
    // 返回才回到输入框，原值仍在，验证完再回到结论
    await page.click('#haltBackBtn');
    assert.equal(await page.locator('#actCode').isVisible(), true);
    assert.equal(await page.locator('#haltBackBtn').isVisible(), false);
    assert.equal(await page.locator('#code').inputValue(), 'LABBN6R2');
    await page.click('#verifyBtn');
    await page.waitForSelector('#actHalt:not([hidden])');
    assert.equal(await page.locator('#haltBackBtn').isVisible(), true);
    await page.click('[data-ver="account"]');
    assert.equal(await page.locator('#actHalt').isVisible(), false);
    assert.equal(await page.locator('#standardStates').isVisible(), false);
    await page.click('[data-account-state="email"]');
    assert.equal(await page.locator('#emailVerify').isVisible(), true);
    assert.equal(await page.locator('#claimBtn').isDisabled(), true);
    assert.equal(await page.locator('#emailStep1').isVisible(), true);
    assert.equal(await page.locator('#emailSendBtn').isVisible(), true);
    assert.equal(await page.locator('#emailBackBtn').isVisible(), false);
    assert.equal(await page.locator('#emailVerifyBtn').count(), 0, 'The separate verification button should be removed');
    assert.equal(await page.evaluate(() => document.querySelector('#accountInfo').contains(document.querySelector('#emailVerify'))), true, 'Account and email verification should share one card');
    assert.equal(await page.locator('#emailVerifyStatus, #emailVerifyDesc, #emailSuffix, #emailDemo, #emailResendBtn, #emailSuccess').count(), 0);

    // 演示邮箱预填；箭头与输入框同排，贴在输入框右侧并垂直居中
    assert.equal(await page.locator('#orgEmail').inputValue(), 'xiaoshu@sjtu.edu.cn', 'Demo email should be prefilled');
    const mailRow = await page.evaluate(() => {
      const input = document.querySelector('#orgEmail').getBoundingClientRect();
      const next = document.querySelector('#emailSendBtn').getBoundingClientRect();
      const title = document.querySelector('#emailVerifyTitle').getBoundingClientRect();
      return {
        inputRight: input.right, inputCenter: input.top + input.height / 2,
        nextLeft: next.left, nextCenter: next.top + next.height / 2,
        titleBottom: title.bottom, inputTop: input.top,
      };
    });
    assert.equal(mailRow.nextLeft > mailRow.inputRight, true, 'Next arrow should sit beside the input, not in the title row');
    assert.equal(Math.abs(mailRow.nextCenter - mailRow.inputCenter) <= 1.5, true, 'Next arrow should be vertically centered with the input');
    assert.equal(mailRow.inputTop > mailRow.titleBottom, true, 'Input row should sit below the title');

    // 禁用主按钮要保形：surface/White 卡片上不能用与卡片同色的 color.muted
    // 底色是 160ms 过渡出来的，先等过渡结束再取色，否则会读到中间值（#CFD0D0 这类）
    await page.waitForTimeout(240);
    const disabledCta = await page.evaluate(() => {
      const btn = document.querySelector('#claimBtn');
      const style = getComputedStyle(btn);
      return { bg: style.backgroundColor, fg: style.color, card: getComputedStyle(document.querySelector('#accountInfo')).backgroundColor };
    });
    assert.equal(disabledCta.bg, 'rgb(238, 238, 235)', 'Disabled primary should use surface/Deep on light cards');
    assert.equal(disabledCta.fg, 'rgb(122, 131, 148)', 'Disabled primary label should stay readable');
    assert.equal(disabledCta.bg !== disabledCta.card, true, 'Disabled primary must not blend into the card');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(RESULTS, 'account-email-step1-light.png') });

    // 邮箱已绑定其他账号：选择卡片 + 单选框 + 取消/确认，默认焦点落在取消
    await page.fill('#orgEmail', 'conflict@sjtu.edu.cn');
    await page.press('#orgEmail', 'Enter');
    await page.waitForSelector('#conflictRoot:not([hidden])');
    await page.waitForTimeout(180);
    assert.equal(await page.locator('#conflictTitle').textContent(), '邮箱未通过验证');
    assert.match(await page.locator('#conflictDesc').textContent(), /285700222/);
    assert.equal(await page.locator('#conflictChoices').getAttribute('role'), 'radiogroup');
    assert.equal(await page.locator('.choice__card').count(), 2);
    assert.equal(await page.locator('#conflictConfirm').isDisabled(), true, 'Confirm stays disabled until a choice is made');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'conflictCancel', 'Destructive dialog should focus Cancel by default');
    assert.equal(await page.locator('#emailStep2').isVisible(), false, 'Conflict must not advance to the OTP step');
    await page.screenshot({ path: path.join(RESULTS, 'account-email-conflict-light.png') });

    await page.click('.choice__card:nth-child(2)');
    assert.equal(await page.locator('.choice__card.is-on').count(), 1);
    assert.equal(await page.locator('#conflictConfirm').isDisabled(), false);
    for (let i = 0; i < 10; i += 1) await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.querySelector('#conflictPanel').contains(document.activeElement)), true, 'Focus must stay inside the conflict dialog');

    await page.click('#conflictConfirm');
    await page.waitForSelector('#conflictRoot', { state: 'hidden' });
    assert.equal(await page.locator('#orgEmail').inputValue(), '', 'Choosing another email clears the bound address');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'orgEmail');

    // 注销分支只给反馈；Esc 关闭后焦点回到触发位置
    await page.fill('#orgEmail', 'conflict@sjtu.edu.cn');
    await page.press('#orgEmail', 'Enter');
    await page.waitForSelector('#conflictRoot:not([hidden])');
    await page.click('.choice__card:nth-child(1)');
    await page.click('#conflictConfirm');
    await page.waitForSelector('#conflictRoot', { state: 'hidden' });
    assert.match(await page.locator('.toast:last-child').textContent(), /注销申请/);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'orgEmail');

    await page.press('#orgEmail', 'Enter');
    await page.waitForSelector('#conflictRoot:not([hidden])');
    assert.equal(await page.locator('#conflictConfirm').isDisabled(), true, 'Reopening resets the choice');
    await page.keyboard.press('Escape');
    await page.waitForSelector('#conflictRoot', { state: 'hidden' });
    assert.equal(await page.evaluate(() => document.activeElement.id), 'orgEmail', 'Esc returns focus to the trigger');
    results.push('conflict: bound-email dialog uses choice cards, blocks confirm until a choice, traps focus, and restores it on Esc');

    // 独立演示状态：紧跟“邮箱验证”，选中即打开弹窗；Esc 只关闭弹窗、不离开该状态
    await page.click('[data-account-state="emailFailed"]');
    await page.waitForSelector('#conflictRoot:not([hidden])');
    await page.waitForTimeout(180);
    assert.equal(await page.locator('[data-account-state="emailFailed"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('#emailVerify').isVisible(), true);
    assert.equal(await page.locator('#emailStep1').isVisible(), true);
    assert.equal(await page.locator('#claimBtn').isDisabled(), true);
    await page.screenshot({ path: path.join(RESULTS, 'account-email-failed-state-light.png') });
    await page.keyboard.press('Escape');
    await page.waitForSelector('#conflictRoot', { state: 'hidden' });
    assert.equal(await page.locator('[data-account-state="emailFailed"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.evaluate(() => document.activeElement.dataset.accountState), 'emailFailed');

    // 再次点击可重开；选择“更换其他邮箱”后回到普通邮箱验证状态
    await page.click('[data-account-state="emailFailed"]');
    await page.waitForSelector('#conflictRoot:not([hidden])');
    await page.click('.choice__card:nth-child(2)');
    await page.click('#conflictConfirm');
    await page.waitForSelector('#conflictRoot', { state: 'hidden' });
    assert.equal(await page.locator('[data-account-state="email"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('[data-account-state="emailFailed"]').getAttribute('aria-pressed'), 'false');
    assert.equal(await page.locator('#orgEmail').inputValue(), '');
    results.push('email failed state: third switcher option opens the dialog, survives Esc, and returns to email flow after changing address');

    await page.fill('#orgEmail', 'newpartner@gmail.com');
    await page.click('#emailSendBtn');
    assert.equal(await page.locator('#emailError').isVisible(), true);
    assert.match(await page.locator('#emailError').textContent(), /认可后缀/);
    assert.equal(await page.locator('#orgEmail').getAttribute('aria-invalid'), 'true');
    assert.equal(await page.locator('#orgEmail').evaluate((input) => input.parentNode.classList.contains('is-err')), true);
    await page.fill('#orgEmail', 'newpartner@sjtu.edu.cn');
    await page.press('#orgEmail', 'Enter');
    await page.waitForSelector('#emailStep2:not([hidden])');
    assert.equal(await page.locator('#emailBackBtn').isVisible(), true);
    assert.equal(await page.locator('#emailSendBtn').isVisible(), false);
    assert.equal(await page.locator('#emailOtp').inputValue(), '246810', 'Demo email OTP should be prefilled');
    assert.equal(await page.locator('#claimBtn').isDisabled(), false, 'Prefilled six-digit OTP enables immediate primary-action verification');
    const backRow = await page.evaluate(() => {
      const input = document.querySelector('#emailOtp').getBoundingClientRect();
      const back = document.querySelector('#emailBackBtn').getBoundingClientRect();
      return { inputRight: input.right, inputCenter: input.top + input.height / 2,
        backLeft: back.left, backCenter: back.top + back.height / 2 };
    });
    assert.equal(backRow.backLeft > backRow.inputRight, true, 'Back arrow should sit beside the OTP input');
    assert.equal(Math.abs(backRow.backCenter - backRow.inputCenter) <= 1.5, true, 'Back arrow should be vertically centered with the OTP input');
    await page.screenshot({ path: path.join(RESULTS, 'account-email-step2-light.png') });

    await page.click('#emailBackBtn');
    await page.waitForSelector('#emailStep1:not([hidden])');
    assert.equal(await page.locator('#orgEmail').inputValue(), 'newpartner@sjtu.edu.cn');
    await page.click('#emailSendBtn');
    await page.waitForSelector('#emailStep2:not([hidden])');

    await page.fill('#emailOtp', '123');
    assert.equal(await page.locator('#claimBtn').isDisabled(), true, 'Partial OTP keeps the primary action disabled');
    await page.fill('#emailOtp', '123456');
    assert.equal(await page.locator('#claimBtn').isDisabled(), false, 'Six OTP digits enable the primary action');
    await page.click('#claimBtn');
    assert.match(await page.locator('#emailError').textContent(), /验证码有误/);
    await page.fill('#emailOtp', '246810');
    await page.click('#claimBtn');
    await page.waitForSelector('#paneSuccess:not([hidden])');
    assert.equal(await page.locator('#paneEntry').isVisible(), false, 'Successful email verification should replace the entry pane immediately');
    assert.equal(await page.locator('#certAccount').textContent(), '138****8001');
    assert.equal(await page.locator('#emailVerifyTitle').textContent(), '机构邮箱已验证');
    await page.screenshot({ path: path.join(RESULTS, 'account-email-claim-success-light.png') });
    results.push('email: account-only two-step validation covers domain and OTP errors, then enters the claim result directly after verification');

    await page.click('[data-ver="code"]');
    assert.equal(await page.locator('#standardStates').isVisible(), true);
    assert.equal(await page.locator('#accountStates').isVisible(), false);

    // Exercise lazy/off-screen release and return without remounting the page.
    await page.evaluate(() => {
      const spacer = document.createElement('div');
      spacer.id = 'test-scroll-space';
      spacer.style.height = '2400px';
      document.body.appendChild(spacer);
      window.scrollTo(0, 2400);
    });
    await page.waitForTimeout(500);
    await page.evaluate(() => {
      window.scrollTo(0, 0);
      document.querySelector('#test-scroll-space')?.remove();
    });
    await page.waitForTimeout(500);
    assert.equal(await page.evaluate(() => window.InkstoneDrift.getHandle().supported), true);
    results.push('offscreen: leaves and re-enters viewport without losing the handle');

    // Headless Chrome does not mark background tabs hidden. Simulate the standard event
    // and assert the actual rendered pixels stop, then resume, rather than checking a flag.
    await page.evaluate(() => {
      window.__testDocumentHidden = true;
      Object.defineProperty(document, 'hidden', {
        configurable: true,
        get: () => window.__testDocumentHidden,
      });
      Object.defineProperty(document, 'visibilityState', {
        configurable: true,
        get: () => (window.__testDocumentHidden ? 'hidden' : 'visible'),
      });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await page.waitForTimeout(250);
    const hiddenA = await page.screenshot();
    await page.waitForTimeout(400);
    const hiddenB = await page.screenshot();
    assert.equal(hiddenA.equals(hiddenB), true, 'Hidden-document frames should stop changing');
    await page.evaluate(() => {
      window.__testDocumentHidden = false;
      document.dispatchEvent(new Event('visibilitychange'));
      delete document.hidden;
      delete document.visibilityState;
    });
    await page.waitForTimeout(500);
    const resumed = await page.screenshot();
    assert.equal(resumed.equals(hiddenB), false, 'Visible-document frames should resume changing');
    results.push('visibility: simulated hidden document freezes pixels and visibility restoration resumes motion');

    await page.evaluate(() => window.InkstoneDrift.destroy());
    const cleaned = await page.evaluate(() => ({
      handle: window.InkstoneDrift.getHandle(),
      fallbackActive: window.InkstoneDottedGlow.isActive(),
      ready: document.querySelector('.stage').dataset.backgroundReady || '',
      artworkCount: document.querySelectorAll('canvas[data-ascii-kit]').length,
    }));
    assert.equal(cleaned.handle, null);
    assert.equal(cleaned.fallbackActive, true);
    assert.equal(cleaned.ready, '');
    assert.equal(cleaned.artworkCount, 0);
    await page.evaluate(() => window.InkstoneDrift.destroy());
    results.push('cleanup: Drift destroy removes artwork/observers, restores fallback, and is idempotent');
    await page.evaluate(() => window.InkstoneEarthrise.destroy());
    assert.equal(await page.evaluate(() => window.InkstoneEarthrise.isMounted()), false);
    await page.evaluate(() => window.InkstoneEarthrise.destroy());
    results.push('cleanup: Earthrise stops its official renderer and destroy is idempotent');
    await desktop.close();

    const mobile = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 2,
    });
    const mobilePage = await mobile.newPage();
    watchErrors(mobilePage, errors);
    await mobilePage.goto(`${origin}/index.html?theme=light&v=account&ex=email`, { waitUntil: 'load' });
    await waitForDrift(mobilePage);
    await mobilePage.waitForFunction(() => window.InkstoneEarthrise?.isMounted());
    assert.equal(await mobilePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    assert.equal(await mobilePage.locator('#accountInfo').isVisible(), true);
    assert.equal(await mobilePage.locator('#claimLabel').textContent(), '激活并领取到当前账号');
    assert.equal(await mobilePage.locator('#emailVerify').isVisible(), true);
    assert.equal(await mobilePage.locator('#claimBtn').isDisabled(), true);
    assertEarthrise(await earthriseSnapshot(mobilePage, [122, 131, 148], [21, 84, 168]));
    await mobilePage.waitForTimeout(500);
    await mobilePage.screenshot({ path: path.join(RESULTS, 'account-mobile-light.png') });
    await mobilePage.setViewportSize({ width: 320, height: 720 });
    await mobilePage.waitForTimeout(250);
    assert.equal(await mobilePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    await mobilePage.screenshot({ path: path.join(RESULTS, 'account-mobile-320-light.png'), fullPage: true });
    await mobilePage.click('#changePhoneBtn');
    await mobilePage.waitForFunction(() => !document.querySelector('#modalRoot').hidden);
    await mobilePage.click('#modalClose');
    await mobilePage.fill('#orgEmail', 'conflict@stu.sjtu.edu.cn');
    await mobilePage.press('#orgEmail', 'Enter');
    await mobilePage.waitForSelector('#conflictRoot:not([hidden])');
    await mobilePage.waitForTimeout(180);
    assert.equal(await mobilePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
    assert.equal(await mobilePage.evaluate(() => {
      const box = document.querySelector('#conflictPanel').getBoundingClientRect();
      return box.width <= window.innerWidth && box.height <= window.innerHeight;
    }), true, 'Conflict dialog must fit a 320px viewport');
    await mobilePage.screenshot({ path: path.join(RESULTS, 'account-email-conflict-320-light.png') });
    await mobilePage.click('.choice__card:nth-child(2)');
    await mobilePage.click('#conflictConfirm');
    await mobilePage.waitForSelector('#conflictRoot', { state: 'hidden' });
    assert.equal(await mobilePage.locator('#orgEmail').inputValue(), '');
    await mobilePage.fill('#orgEmail', 'mobile@stu.sjtu.edu.cn');
    await mobilePage.click('#emailSendBtn');
    await mobilePage.waitForSelector('#emailStep2:not([hidden])');
    await mobilePage.fill('#emailOtp', '246810');
    assert.equal(await mobilePage.locator('#claimBtn').isDisabled(), false);
    await mobilePage.click('#claimBtn');
    await mobilePage.waitForSelector('#paneSuccess:not([hidden])');
    assert.equal(await mobilePage.locator('#paneEntry').isVisible(), false, 'Mobile verification should also enter the result without a second claim click');
    assert.equal(await mobilePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true, 'Framed success pane must not overflow a 320px viewport');
    assert.equal(await mobilePage.locator('#paneSuccess').evaluate((pane) => getComputedStyle(pane).paddingLeft), '24px', 'Mobile success pane keeps the same horizontal padding as entry');
    results.push('mobile: email steps fit 390×844 and 320×720; change-phone works and successful verification enters the framed claim result directly');
    await mobile.close();

    const reduced = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      reducedMotion: 'reduce',
    });
    const reducedPage = await reduced.newPage();
    watchErrors(reducedPage, errors);
    await reducedPage.goto(`${origin}/index.html?theme=dark`, { waitUntil: 'load' });
    await waitForDrift(reducedPage);
    await reducedPage.waitForTimeout(400);
    const stillA = await reducedPage.screenshot({ path: path.join(RESULTS, 'drift-reduced-a.png') });
    await reducedPage.waitForTimeout(400);
    const stillB = await reducedPage.screenshot({ path: path.join(RESULTS, 'drift-reduced-b.png') });
    assert.equal(stillA.equals(stillB), true, 'Reduced-motion frames should remain identical');
    await reducedPage.click('#themeBtn');
    await reducedPage.waitForFunction(() => document.documentElement.dataset.theme === 'light');
    await reducedPage.waitForTimeout(250);
    assertEarthrise(await earthriseSnapshot(reducedPage, [122, 131, 148], [21, 84, 168]));
    results.push('reduced motion: both scenes hold still; Earthrise still updates its token on theme switch');
    await reduced.close();

    const delayed = await browser.newContext({ viewport: { width: 1100, height: 760 } });
    const delayedPage = await delayed.newPage();
    watchErrors(delayedPage, errors);
    let releaseDrift;
    const driftGate = new Promise((resolve) => { releaseDrift = resolve; });
    await delayedPage.route('**/drift-background.js', async (route) => {
      await driftGate;
      await route.continue();
    });
    const delayedNavigation = delayedPage.goto(`${origin}/index.html?theme=dark`, { waitUntil: 'load' });
    await delayedPage.waitForFunction(() => window.InkstoneDottedGlow?.isActive());
    assert.equal(await delayedPage.evaluate(() => window.InkstoneDrift?.getHandle() || null), null);
    await delayedPage.waitForTimeout(1200);
    releaseDrift();
    await delayedNavigation;
    await waitForDrift(delayedPage);
    assert.equal(await delayedPage.evaluate(() => window.InkstoneDottedGlow.isActive()), false);
    results.push('delayed load: fallback runs for 1.2 s, then yields to Drift');
    await delayed.close();

    const failed = await browser.newContext({ viewport: { width: 1100, height: 760 } });
    const failedPage = await failed.newPage();
    await failedPage.route('**/drift-background.js', (route) => route.abort());
    await failedPage.goto(`${origin}/index.html?theme=dark`, { waitUntil: 'load' });
    await failedPage.waitForFunction(() => window.InkstoneDottedGlow?.isActive());
    assert.equal(await failedPage.evaluate(() => window.InkstoneDrift?.getHandle() || null), null);
    assert.equal(await failedPage.evaluate(() => document.querySelector('#dottedGlow').style.opacity !== '0'), true);
    assert.equal(await failedPage.locator('#verifyBtn').isVisible(), true);
    results.push('failed load: script abort keeps animated fallback and accessible controls');
    await failed.close();

    // 指针链路只在 GPU/WebGL 上下文里能验：上面的浏览器带 --disable-gpu，
    // 走 CPU 2D 兜底（handle.field 为空），光斑与涟漪本来就不存在。
    await assertPointerRelay(origin, results);

    assert.deepEqual(errors, [], `Unexpected browser errors: ${errors.join('; ')}`);
    console.log(JSON.stringify({ ok: true, results, screenshots: RESULTS }, null, 2));
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
