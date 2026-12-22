const { chromium } = require('playwright');
const base = (process.env.BASE || 'http://localhost:8090') + '/#';
const devices = {
  phone: { w: 400, h: 689, dsf: 2.7 },
  t7: { w: 600, h: 810, dsf: 2 },
  t10: { w: 1280, h: 680, dsf: 2 },
};
async function scrollTo(p, text, top) {
  await p.mouse.move(200, 300);
  for (let i = 0; i < 60; i++) {
    const el = p.getByText(text, { exact: true });
    let dy = 150;
    if (await el.count() > 0) {
      const box = await el.first().boundingBox();
      if (box) dy = Math.max(-150, Math.min(150, box.y - top));
    }
    if (Math.abs(dy) < 6) return;
    await p.mouse.wheel(0, dy); await p.waitForTimeout(500);
  }
}
const scenes = {
  mesa: { url: '/jogo/sala?cena=mesa&seed=1516', wait: 5000 },
  sala: { url: '/jogo/sala?cena=sala' },
  chave: { url: '/torneios/copa', run: async p => scrollTo(p, 'Quartas de final', 104) },
  torneios: { url: '/torneios' },
  treinar: { url: '/jogo/treinar', run: async p => {
    await p.getByText('A mais barata que ganha').click(); await p.waitForTimeout(2000);
    await p.getByText('Ver a mesa').click(); await p.waitForTimeout(1500);
    await p.getByRole('button', { name: '3', exact: true }).click(); await p.waitForTimeout(3500);
  } },
  ranking: { url: '/ranking' },
  placar: { url: '/marcador/partida?cena=placar' },
  inicio: { url: '/' },
};
(async () => {
  const [,, dev, only] = process.argv;
  const d = devices[dev];
  const b = await chromium.launch();
  for (const [name, s] of Object.entries(scenes)) {
    if (only && !only.split(',').includes(name)) continue;
    const p = await b.newPage({ viewport: { width: d.w, height: d.h }, deviceScaleFactor: d.dsf, hasTouch: true });
    await p.goto(base + s.url); await p.waitForTimeout(s.wait ?? 6000);
    await p.evaluate(() => document.querySelector('flt-semantics-placeholder')?.click());
    await p.waitForTimeout(800);
    if (s.run) await s.run(p);
    await p.screenshot({ path: `${process.env.RAW || 'raw'}/${dev}/${name}.png` });
    await p.close();
    console.log(dev, name);
  }
  await b.close();
})();
