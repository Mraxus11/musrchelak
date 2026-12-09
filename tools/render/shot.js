const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 800, height: 800 } });
  p.on('console', m => console.log('console', m.text()));
  await p.goto('file://' + require('path').resolve(__dirname, 'test.html'));
  console.log('ready', await p.evaluate(() => window.ready));
  const cases = JSON.parse(process.argv[2] || '[{"name":"a","yaw":-0.5}]');
  for (const c of cases) { await p.evaluate((c) => window.shot(c), c); await p.screenshot({ path: c.name + '.png' }); }
  await b.close();
})();
