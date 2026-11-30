// Acceptance checks from the Blackout Station handoff, run with: node --test game/tests
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Combat, loadouts, reticleRects, reticlePresets } from '../src/combat.mjs';
import { Director, Run, wavePlan, monsters } from '../src/survival.mjs';

const seq = (...v) => { let i = 0; return () => v[i++ % v.length]; };

test('stationary focus is tighter than moving, bloom grows then settles', () => {
  const c = new Combat(loadouts.pulse, seq(0.5));
  assert.ok(c.dispersion({ movement: 0, focused: true }) < c.dispersion({ movement: 1, focused: false }));
  const before = c.dispersion({});
  c.fire({}); c.step(0.2); c.fire({});
  assert.ok(c.dispersion({}) > before);
  c.step(5);
  assert.ok(c.dispersion({}) - before < 1e-4);
});

test('cooldown, empty magazine and reload gate shots the same at any frame rate', () => {
  for (const dt of [1 / 30, 1 / 144]) {
    const c = new Combat(loadouts.arc, seq(0.3));
    let shots = 0;
    for (let t = 0; t < 10; t += dt) { if (c.fire({})) shots++; c.step(dt); }
    assert.equal(shots, loadouts.arc.magazine); // no auto reload inside the module
    assert.ok(c.reload());
    let steps = 0; while (c.reloadLeft) { assert.equal(c.fire({}), null); c.step(dt); steps++; }
    assert.equal(c.magazine, loadouts.arc.magazine);
  }
});

test('ammo transfer never exceeds reserve', () => {
  const c = new Combat(loadouts.arc);
  c.reserve = 5; c.magazine = 0; c.reload(); c.step(10);
  assert.equal(c.magazine, 5); assert.equal(c.reserve, 0);
  assert.equal(c.reload(), false);
});

test('rejected spawn stays queued, live cap holds, duplicate deaths pay once', () => {
  const d = new Director({ activeCap: 3 });
  d.step(3, () => false);
  assert.equal(d.pending.length, wavePlan(1).length);
  let ids = [];
  for (let i = 0; i < 50; i++) d.step(1, t => { ids.push(t.id); return true; });
  assert.equal(d.active.size, 3);
  assert.equal(d.resolve(ids[0], true), monsters.husk.reward);
  assert.equal(d.resolve(ids[0], true), 0);
  assert.equal(d.resolve(ids[1], false), 0);
});

test('terminal rules: funds, full health, full reserve, single overcharge', () => {
  const r = new Run(); const c = new Combat(loadouts.arc);
  assert.equal(r.purchase('repair', c), false);
  r.credits = 1000;
  assert.equal(r.purchase('repair', c), false);       // already full health
  assert.equal(r.purchase('supplies', c), false);     // reserve already full
  assert.ok(r.purchase('overcharge', c));
  assert.equal(r.purchase('overcharge', c), false);
  r.damage(60); assert.ok(r.purchase('repair', c)); assert.equal(r.health, 85);
});

test('reticle T-shape drops the top arm; dynamic gap widens with spread', () => {
  assert.equal(reticleRects(reticlePresets.Harbor).length, 3);
  const a = reticleRects(reticlePresets.Signal, 0)[1][0], b = reticleRects(reticlePresets.Signal, 12)[1][0];
  assert.equal(b - a, 12);
});

test('the game page embeds these exact modules', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const f of ['combat', 'survival']) {
    const code = readFileSync(new URL(`../src/${f}.mjs`, import.meta.url), 'utf8').replace(/^export /gm, '');
    assert.ok(html.includes(code.trim()), `${f}.mjs is out of sync with index.html`);
  }
});
