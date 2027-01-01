// Streamer Mode in FFXIV Timer: its timers against the page's own modules, and its page. The checks all trackers
// share are in streamer-shared.mjs.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { coreTests, fileTests, readmeTests, sourceTests } from './streamer-shared.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), require = createRequire(import.meta.url);
const Core = require('../js/streamer-core.js'), Source = require('../js/streamer-source.js'), E = require('../js/eorzea.js'), W = require('../js/weather.js'), G = require('../js/gathering.js'), R = require('../js/resets.js');
const DATA = require('../js/weather-data.js'), { nodes: NODES } = require('../js/gathering-data.js');
const file = (p) => readFileSync(join(ROOT, p), 'utf8');
const FROM = Date.parse('2026-12-28T00:00:03Z'), MOMENTS = Array.from({ length: 60 }, (_, i) => FROM + i * 5 * 3600000 + i * 401000);
const rows = (id, now, count = 1) => Source.rows(id, now, { options: {}, count }), one = (id, now) => rows(id, now)[0];

export function streamerTests(test) {
  fileTests(test, join(ROOT, 'js'));
  coreTests(test, Core);
  readmeTests(test, Core, Source, file('README.md'));
  sourceTests(test, Core, Source, { ids: JSON.parse(file('tests/fixtures/streamer-ids.json')), from: FROM, days: 3, step: 9 * 60000 + 7000 });

  test('Streamer Mode: the clock, the next weather period and sunrise and sunset are the page\'s own', () => {
    for (const now of MOMENTS) {
      const c = E.clock(now); assert.equal(one('eorzea-clock', now).text, E.formatEt(c.bell, c.minute)); assert.equal(one('weather-change', now).until, E.nextPeriod(now));
      const day = E.isDaytime(c.bell); assert.deepEqual([one('day-night', now).name, one('day-night', now).until], day ? ['Sunset', E.nextEtTime(now, 18)] : ['Sunrise', E.nextEtTime(now, 6)]);
    }
  });

  test('Streamer Mode: every reset is the page\'s own, and a time only community sources give says Unverified', () => {
    const unsure = R.RESETS.filter((r) => r.certainty === 'unverified'); assert.ok(unsure.length > 0 && unsure.length < R.RESETS.length);
    for (const r of R.RESETS) { const id = { daily: 'daily-reset', weekly: 'weekly-reset' }[r.id] || r.id; for (const now of MOMENTS) assert.deepEqual([one(id, now).until, one(id, now).tag], [R.nextStart(r, now), unsure.includes(r) ? 'Unverified' : ''], id); }
    for (const now of MOMENTS) { const p = R.lotteryPhase(now), row = one('housing-lottery', now); assert.deepEqual([row.until, row.detail], [p.end, p.phase === 'entry' ? 'Entry period' : 'Results period']); assert.equal(row.tag, R.byId('housing-entry').certainty === 'unverified' ? 'Unverified' : ''); }
  });

  test('Streamer Mode: every node is up when the page says, and the lists have what is up first, then the soonest', () => {
    for (const now of MOMENTS) {
      const all = NODES.map((n) => { const s = G.status(n, now), row = one(`node-${n.id}`, now); assert.deepEqual([row.state, row.until], s.up ? ['on', s.end] : ['next', s.start], `node ${n.id}`); return row; });
      const up = all.filter((r) => r.state === 'on').length, list = rows('all-nodes', now, 10), next = rows('next-nodes', now, 10);
      assert.equal(list.filter((r) => r.state === 'on').length, Math.min(10, up)); assert.ok(next.every((r) => r.state === 'next'));
      assert.equal(next[0].until, Math.min(...all.filter((r) => r.state === 'next').map((r) => r.until)));
      for (const l of [list, next]) for (let i = 1; i < l.length; i++) assert.ok(l[i - 1].state !== l[i].state || l[i - 1].until <= l[i].until);
    }
  });

  test('Streamer Mode: every zone has the page\'s weather, and the change it counts to is a real one', () => {
    for (const z of DATA.zones) for (const now of MOMENTS.slice(0, 12)) {
      const row = one(`weather-${z.key}`, now), is = W.weatherAt(z, now); assert.equal(row.name, `${z.name}: ${DATA.weathers[is]}`);
      if (row.until === undefined) assert.equal(row.text, 'Always'); else { assert.equal(W.weatherAt(z, row.until - 1000), is, z.key); assert.notEqual(W.weatherAt(z, row.until + 1000), is, z.key); assert.equal(row.detail, `Then ${DATA.weathers[W.weatherAt(z, row.until + 1000)]}`); }
    }
  });

  test('Streamer Mode: overlay.html stays out of search results and loads only this site\'s files', () => {
    const html = file('overlay.html');
    assert.match(html, /<meta name="robots" content="noindex">/);
    assert.match(html, /default-src 'none'; script-src 'self'; style-src 'self'; img-src data:; connect-src 'self'; base-uri 'none'; form-action 'none'/);
    assert.match(html, /<body><\/body>/);
    const files = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]).filter((x) => x !== 'data:,');
    for (const f of files) { assert.match(f, /^(js|css)\/[\w.-]+$/, f); assert.ok(existsSync(join(ROOT, f)), f); }
    assert.ok(!files.some((f) => /app|market|crafting|style|dialog/.test(f)));
    assert.equal(files.at(-1), 'js/overlay.js', 'the starter comes last');
  });

  test('Streamer Mode: the page names it in buttons, and its files wait in the lazy-scripts template until it is opened', () => {
    const html = file('index.html'), lazy = /<template id="lazy-scripts">([\s\S]*?)<\/template>/.exec(html)[1];
    assert.ok([...html.matchAll(/<button[^>]*data-streamer[^>]*aria-haspopup="dialog"/g)].length >= 2);
    assert.deepEqual([...lazy.matchAll(/<script src="([^"]+)" data-lazy="streamer">/g)].map((m) => m[1]), ['js/streamer-core.js', 'js/streamer-source.js', 'js/streamer-dialog.js']);
    assert.ok(!/src="js\/(streamer|overlay)/.test(html.replace(lazy, '')));
  });
}
