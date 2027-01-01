// The timers Streamer Mode offers in FFXIV Timer, and what each one says at a moment. Every time comes from the
// page's own modules (eorzea.js, weather.js, gathering.js, resets.js); nothing is worked out a second time here.
//
// The ids are part of overlay addresses people keep in OBS: add to them, never rename one.
(function (root) {
  'use strict';

  const node = typeof module === 'object' && module.exports;
  const E = node ? require('./eorzea.js') : root.Eorzea;
  const W = node ? require('./weather.js') : root.XivWeather;
  const G = node ? require('./gathering.js') : root.XivGathering;
  const R = node ? require('./resets.js') : root.XivResets;
  const DATA = node ? require('./weather-data.js') : root.FFXIV_WEATHER_DATA;
  const NODES = (node ? require('./gathering-data.js') : root.FFXIV_GATHERING_DATA).nodes;

  const KIND = { unspoiled: 'Unspoiled', legendary: 'Legendary' };
  const ICON = { Miner: 'pick', Botanist: 'leaf' };
  // Overlay ids that are not the reset's own id, so that every tracker calls its daily and weekly reset the same.
  const RESET_ID = { daily: 'daily-reset', weekly: 'weekly-reset' };

  // ---- The timers ----

  const resets = new Map(R.RESETS.map((r) => [RESET_ID[r.id] || r.id, r]));
  const nodes = new Map(NODES.map((n) => [`node-${n.id}`, n]));
  const zones = new Map(DATA.zones.map((z) => [`weather-${z.key}`, z]));
  const LISTS = new Map([['all-nodes', () => true], ['all-unspoiled', (n) => n.kind === 'unspoiled'], ['all-legendary', (n) => n.kind === 'legendary'], ['all-miner', (n) => n.job === 'Miner'], ['all-botanist', (n) => n.job === 'Botanist'], ['next-nodes', () => true]]);
  const LIST_NAME = { 'all-nodes': 'All nodes', 'all-unspoiled': 'Unspoiled nodes', 'all-legendary': 'Legendary nodes', 'all-miner': 'Miner nodes', 'all-botanist': 'Botanist nodes' };

  const groups = [
    { id: 'time', name: 'Eorzea', items: [
      { id: 'eorzea-clock', name: 'Eorzea Time', icon: 'clock', live: true }, { id: 'day-night', name: 'Sunrise and sunset', icon: 'sun' }, { id: 'weather-change', name: 'Next weather period', icon: 'weather' } ] },
    { id: 'resets', name: 'Resets, Cactpot and housing', items: [
      ...[...resets].map(([id, r]) => ({ id, name: r.name, icon: r.group === 'housing' ? 'flag' : 'reset' })), { id: 'housing-lottery', name: 'Housing lottery: this period', icon: 'flag' } ] },
    { id: 'nodes', name: 'Gathering: now, then next', items: [
      ...Object.entries(LIST_NAME).map(([id, name]) => ({ id, name, icon: id === 'all-botanist' ? 'leaf' : 'pick', list: true })), { id: 'next-nodes', name: 'All nodes, only those still to appear', icon: 'pick', list: true } ] },
    ...DATA.expansions.filter((x) => NODES.some((n) => n.expansion === x)).map((x) => ({
      id: `nodes-${x.toLowerCase().replace(/[^a-z]+/g, '-')}`, name: `Gathering nodes: ${x}`,
      items: [...nodes].filter(([, n]) => n.expansion === x).map(([id, n]) => ({ id, name: n.items.map((i) => i.name).join(', '), note: `${KIND[n.kind]} ${n.job.toLowerCase()} node, level ${n.level}, ${n.zone}`, icon: ICON[n.job] })) })),
    { id: 'weather', name: 'Weather by zone', items: [...zones].map(([id, z]) => ({ id, name: z.name, note: z.region, icon: 'weather' })) },
  ];

  // ---- What they say ----

  const sure = (r) => (r.certainty === 'unverified' ? 'Unverified' : '');
  function gathering(n, now) {
    const s = G.status(n, now), more = n.items.length - 1;
    return { name: more ? `${n.items[0].name} +${more}` : n.items[0].name, detail: `${n.job}, ${n.zone} (${n.coords.join(', ')})`, icon: ICON[n.job], state: s.up ? 'on' : 'next', until: s.up ? s.end : s.start };
  }
  function weather(z, now) {
    const name = `${z.name}: ${DATA.weathers[W.weatherAt(z, now)]}`, next = W.nextChange(z, now);
    return next ? { name, detail: `Then ${DATA.weathers[next.to]}`, state: 'info', word: 'changes in', until: next.at } : { name, state: 'info', text: 'Always' };
  }

  function rows(id, now, { count }) {
    if (id === 'eorzea-clock') { const c = E.clock(now), day = E.isDaytime(c.bell); return [{ detail: E.dateName(c), icon: day ? 'sun' : 'moon', state: 'info', text: E.formatEt(c.bell, c.minute) }]; }
    if (id === 'day-night') { const day = E.isDaytime(E.clock(now).bell), bell = day ? 18 : 6; return [{ name: day ? 'Sunset' : 'Sunrise', detail: `${E.formatEt(bell, 0)} ET`, icon: day ? 'moon' : 'sun', state: 'next', until: E.nextEtTime(now, bell) }]; }
    if (id === 'weather-change') { const at = E.nextPeriod(now), c = E.clock(at); return [{ detail: `${E.formatEt(c.bell, c.minute)} ET`, state: 'next', until: at }]; }
    if (id === 'housing-lottery') {
      const p = R.lotteryPhase(now), entry = p.phase === 'entry';
      return [{ name: 'Housing lottery', detail: entry ? 'Entry period' : 'Results period', tag: sure(R.byId('housing-entry')), state: 'on', until: p.end }];
    }
    if (resets.has(id)) { const r = resets.get(id); return [{ tag: sure(r), state: 'next', until: R.nextStart(r, now) }]; }
    if (nodes.has(id)) return [gathering(nodes.get(id), now)];
    if (zones.has(id)) return [weather(zones.get(id), now)];
    const upLast = (r) => (r.state === 'on' ? 0 : 1);
    return NODES.filter(LISTS.get(id)).map((n) => gathering(n, now)).filter((r) => id !== 'next-nodes' || r.state !== 'on')
      .sort((a, b) => upLast(a) - upLast(b) || a.until - b.until || (a.name < b.name ? -1 : 1)).slice(0, count);
  }

  const Source = {
    id: 'ffxiv', name: 'FFXIV Timer', accent: 'e6c46e',
    defaults: ['eorzea-clock', 'daily-reset', 'weekly-reset', 'next-nodes'],
    groups, rows,
    theme: { surface: 'var(--panel)', raised: 'var(--panel-2)', line: 'var(--line-2)', text: 'var(--text)', dim: 'var(--muted)', accent: 'var(--accent)', ink: 'var(--bg)', focus: 'var(--focus)' },
  };
  if (node) module.exports = Source;
  else root.StreamerSource = Source;
})(typeof globalThis !== 'undefined' ? globalThis : this);
