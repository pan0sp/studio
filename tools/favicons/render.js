const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const shot = async (file, size, out) => {
    await p.setViewportSize({ width: size, height: size });
    await p.setContent(`<style>*{margin:0}body{background:transparent}</style><img src="data:image/svg+xml;base64,${fs.readFileSync(file).toString('base64')}" width="${size}" height="${size}" style="display:block">`);
    await p.screenshot({ path: out, omitBackground: true });
  };
  for (const k of ['studio','vsm','model']) {
    for (const n of [16, 32, 48]) await shot(`${k}.svg`, n, `${k}-${n}.png`);
    await shot(`${k}-touch.svg`, 180, `${k}-apple-touch-icon.png`);
  }
  await b.close();
})();
