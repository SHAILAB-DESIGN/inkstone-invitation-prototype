const { chromium } = require('playwright-core');
const sizes = [[1470,956],[1470,880],[1470,868],[1470,852],[1536,864],[1440,900],[1366,768],[1280,800],[1280,720],[1024,768],[375,667],[390,844],[414,896]];
(async () => {
  const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  const rows = [];
  for (const [w,h] of sizes) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.goto('http://127.0.0.1:8817/', { waitUntil: 'load' });
    await p.waitForTimeout(900);
    const entry = await p.evaluate(() => {
      const btn = document.getElementById('verifyBtn').getBoundingClientRect();
      const f = document.querySelector('.foot').getBoundingClientRect();
      return { b: Math.round(btn.bottom), f: Math.round(f.top), pane: Math.round(document.getElementById('paneEntry').getBoundingClientRect().height) };
    });
    await p.evaluate(() => { document.querySelector('.stage').dataset.state='success'; document.getElementById('paneEntry').hidden=true; document.getElementById('paneSuccess').hidden=false; });
    await p.waitForTimeout(400);
    const succ = await p.evaluate(() => {
      const btn = document.getElementById('exploreBtn').getBoundingClientRect();
      const f = document.querySelector('.foot').getBoundingClientRect();
      return { b: Math.round(btn.bottom), f: Math.round(f.top), pane: Math.round(document.getElementById('paneSuccess').getBoundingClientRect().height) };
    });
    rows.push({ size:`${w}x${h}`, '入口按钮底':entry.b, '页脚上沿':entry.f, '入口OK': entry.b <= entry.f ? 'Y':'N', '入口pane':entry.pane, '成功按钮底':succ.b, '成功OK': succ.b <= succ.f ? 'Y':'N' });
    await p.close();
  }
  console.table(rows);
  await b.close();
})();
