import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v003');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="en"[^>]*\bdata-region="NZ"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msMaxBondVal"/);
  assert.match(html, /id="msExcessVal"/);
  assert.match(html, /id="msUpfrontVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Bilingual en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(zhKeys, enKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T2-MEDIUM statutory regression guards: disability assist dog $0 pet bond exemption & 23 working days lodgement', () => {
  const assistDog = calc.computeNzRentalBond({
    ...BASE_DEFAULTS,
    weeklyRentNzd: '600.00',
    hasConsentedPet: 'yes',
    isDisabilityAssistDog: 'yes',
    proposedBondNzd: '3600.00'
  }, { evaluationDate: '2026-06-01' });
  assert.equal(assistDog.ok, true);
  assert.equal(assistDog.maxPetBondNzd, 0, 'Disability assist dog must be exempt ($0 pet bond)');
  assert.equal(assistDog.maxTotalBondNzd, 240000, 'Max total bond remains 4 weeks ($2,400)');
  assert.equal(assistDog.unlawfulExcessNzd, 120000, 'Demanding $3,600 for assist dog overcharges by $1,200');
  assert.equal(assistDog.petBondExemptAssistDog, true);
  assert.equal(assistDog.bondCompliant, false);
  assert.equal(assistDog.lodgementDeadlineWorkingDays, 23, 'Mandatory lodgement deadline must be 23 working days');
});

test('All 34 independent-hand-calculation Oracles match BOTH computeNzRentalBond AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeNzRentalBond(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/3-decimal NZD, and invalid enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, weeklyRentNzd: '0.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, weeklyRentNzd: '-10.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, weeklyRentNzd: '50000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, weeklyRentNzd: '1,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, weeklyRentNzd: '600.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, proposedBondNzd: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, proposedBondNzd: '2,400.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, proposedAdvanceNzd: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, proposedAdvanceNzd: '1,200.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, hasConsentedPet: 'true' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, isDisabilityAssistDog: 'guide' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2025-12-31'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeNzRentalBond(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('nz-rental-bond', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/nz-rental-bond/');
  assert.equal(shell.getCleanShareUrl('nz-rental-bond', { protocol: 'https:', origin: 'https://example.test', pathname: '/nz-rental-bond/' }), 'https://example.test/nz-rental-bond/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, hasConsentedPet: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeNzRentalBond(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
