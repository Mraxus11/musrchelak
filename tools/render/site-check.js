const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  for (const [name,w,h] of [['d',1440,900],['m',390,844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const errs=[]; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
    await p.goto('file://' + require('path').resolve(__dirname, '../../index.html')); await p.waitForTimeout(2500);
    await p.screenshot({ path: 'site-'+name+'.png' });
    if (name==='d') {
      await p.click('button[aria-label="Grafit"]').catch(e=>errs.push('click '+e.message));
      await p.click('text=Ру').catch(e=>errs.push('ru '+e.message));
      await p.waitForTimeout(1500);
      await p.screenshot({ path: 'site-d2.png' });
      const ov = await p.evaluate(()=>document.documentElement.scrollWidth); console.log('sw',ov);
      await p.screenshot({ path: 'site-full.png', fullPage: true });
    } else { console.log('sw m', await p.evaluate(()=>document.documentElement.scrollWidth)); }
    console.log(name, 'errors', JSON.stringify(errs));
  }
  await b.close();
})();
