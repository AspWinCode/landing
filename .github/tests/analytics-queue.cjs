const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const { setTimeout: wait } = require('node:timers/promises');
const source = fs.readFileSync('src/lib/analytics.ts', 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } });
const mod = { exports: {} };
new Function('exports', 'module', outputText)(mod.exports, mod);
const { trackEvent } = mod.exports;

(async () => {
  const ga = [], ym = [];
  global.window = { gtag: (...args) => ga.push(args) };
  trackEvent('trial_form_view', { surface: 'modal' });
  trackEvent('trial_form_start', { form: 'trial' });
  assert.deepEqual(ga.map(e => e[1]), ['trial_form_view', 'trial_form_start']);
  window.__YM_ID__ = '111805212';
  window.ym = (...args) => ym.push(args);
  await wait(300);
  assert.deepEqual(ym.map(e => e[2]), ['trial_form_view', 'trial_form_start']);
  assert.equal(ga.length, 2);
  window.gtag = () => { throw Error('analytics blocked'); };
  assert.doesNotThrow(() => trackEvent('trial_lead_submit', { form: 'trial' }));
  assert.equal(ym.at(-1)[2], 'trial_lead_submit');
  await wait(250);
  assert.equal(ym.length, 3);
  console.log('Analytics queue: late counter, order, no duplicate, isolated provider failure OK');
})().catch(err => { console.error(err); process.exitCode = 1; });
