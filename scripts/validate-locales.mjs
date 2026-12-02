#!/usr/bin/env node
/**
 * Zero-dependency validator for Split-Kontrola-Public-Contributions locales.
 * Requires Node.js 22+.
 *
 * Usage:
 *   node scripts/validate-locales.mjs
 *   node scripts/validate-locales.mjs --self-test
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = path.resolve(__dirname, '..');

export const ISO_CODE_RE = /^[a-z]{2}(-[A-Z]{2})?$/;
export const ALLOWED_PLURAL_SUFFIXES = ['_zero', '_one', '_two', '_few', '_many', '_other'];
export const ALLOWED_STATUSES = new Set(['official', 'complete', 'draft']);
export const ALLOWED_DIRS = new Set(['ltr', 'rtl']);

export const FORBIDDEN_SECTIONS = new Set([
  'admin',
  'diagnostics',
  'overviewAccess',
  'privacy',
]);

export const FORBIDDEN_DEV_KEYS = new Set([
  'vehicle.apiId',
  'vehicle.mapMarker',
  'vehicle.detailNote',
  'reports.manualLocation',
  'reports.manualLocationToggle',
  'brand.prototype',
  'footer.prototype',
  'stats.fixture',
  'stats.fixtureDetail',
  'map.simulatedPositions',
]);

// Brand, meta, or unit strings that may legitimately match English verbatim.
export const ALLOW_SAME_AS_EN = new Set([
  'stats.live',
  'vehicle.idFallback',
]);

const XSS_PATTERNS = [
  /<script\b/i,
  /javascript:/i,
  /\bonerror\s*=/i,
  /\bonload\s*=/i,
];

// ASCII control characters excluding tab (\x09), LF (\x0A), CR (\x0D).
const CONTROL_CHAR_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F]/;

export function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function readJsonNoBom(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
    throw new Error('File must be UTF-8 without BOM');
  }
  let text;
  try {
    const decoder = new TextDecoder('utf-8', { fatal: true });
    text = decoder.decode(buf);
  } catch {
    throw new Error('File is not valid UTF-8');
  }
  try {
    return JSON.parse(text);
  } catch (err) {
    throw new Error(`Invalid JSON: ${err.message}`);
  }
}

export function flattenObject(obj, prefix = '', leaves = new Map(), containers = new Set()) {
  for (const [key, value] of Object.entries(obj)) {
    const keyPath = prefix ? `${prefix}.${key}` : key;
    if (isPlainObject(value)) {
      containers.add(keyPath);
      flattenObject(value, keyPath, leaves, containers);
    } else {
      leaves.set(keyPath, value);
    }
  }
  return { leaves, containers };
}

export function extractPlaceholders(str) {
  const set = new Set();
  for (const match of str.matchAll(/\{\{([^{}]+)\}\}/g)) {
    set.add(match[0]);
  }
  return set;
}

function setsEqual(a, b) {
  if (a.size !== b.size) return false;
  for (const item of a) {
    if (!b.has(item)) return false;
  }
  return true;
}

export function checkSafety(str) {
  for (const pattern of XSS_PATTERNS) {
    if (pattern.test(str)) {
      return `contains disallowed markup/script pattern (${pattern})`;
    }
  }
  if (CONTROL_CHAR_RE.test(str)) {
    return 'contains disallowed ASCII control character';
  }
  return null;
}

export function stripPluralSuffix(keyPath) {
  for (const suffix of ALLOWED_PLURAL_SUFFIXES) {
    if (keyPath.endsWith(suffix)) {
      return {
        base: keyPath.slice(0, -suffix.length),
        suffix,
      };
    }
  }
  return null;
}

export function buildPluralContext(enLeaves) {
  const pluralBases = new Map();
  for (const [keyPath, value] of enLeaves.entries()) {
    if (typeof value !== 'string') continue;
    const stripped = stripPluralSuffix(keyPath);
    if (stripped) {
      if (!pluralBases.has(stripped.base)) {
        pluralBases.set(stripped.base, new Map());
      }
      pluralBases.get(stripped.base).set(stripped.suffix, value);
    } else if (value.includes('{{count}}')) {
      if (!pluralBases.has(keyPath)) {
        pluralBases.set(keyPath, new Map());
      }
      pluralBases.get(keyPath).set('', value);
    }
  }
  return pluralBases;
}

function resolvePluralReference(base, suffix, pluralBases) {
  const forms = pluralBases.get(base);
  if (!forms) return null;
  if (suffix === '_one') {
    return forms.get('_one') ?? forms.get('_other') ?? forms.get('') ?? null;
  }
  return forms.get('_other') ?? forms.get('') ?? forms.get('_one') ?? null;
}

export function validateForbiddenContent(data, fileLabel, errors) {
  if (!isPlainObject(data)) {
    errors.push(`${fileLabel}: root must be a JSON object`);
    return;
  }
  for (const section of Object.keys(data)) {
    if (FORBIDDEN_SECTIONS.has(section)) {
      errors.push(`${fileLabel}: forbidden top-level section "${section}"`);
    }
  }
  const { leaves, containers } = flattenObject(data);
  for (const keyPath of [...leaves.keys(), ...containers]) {
    const top = keyPath.split('.')[0];
    if (FORBIDDEN_SECTIONS.has(top)) continue;
    if (FORBIDDEN_DEV_KEYS.has(keyPath)) {
      errors.push(`${fileLabel}: forbidden dev-only key "${keyPath}"`);
    }
  }
}

export function validateRegistry(registryPath, localeFiles) {
  const errors = [];
  let registry;
  try {
    registry = readJsonNoBom(registryPath);
  } catch (err) {
    return { errors: [`locales/registry.json: ${err.message}`], registry: null };
  }

  if (!isPlainObject(registry)) {
    return { errors: ['locales/registry.json: root must be a JSON object'], registry: null };
  }

  if (registry.schemaVersion !== 1) {
    errors.push(`locales/registry.json: schemaVersion must be 1 (got ${JSON.stringify(registry.schemaVersion)})`);
  }
  if (registry.defaultLanguage !== 'hr') {
    errors.push(`locales/registry.json: defaultLanguage must be "hr"`);
  }
  if (registry.referenceLanguage !== 'en') {
    errors.push(`locales/registry.json: referenceLanguage must be "en"`);
  }
  if (!Array.isArray(registry.languages)) {
    errors.push('locales/registry.json: "languages" must be an array');
    return { errors, registry: null };
  }

  const seenCodes = new Set();
  const entriesByCode = new Map();

  for (let i = 0; i < registry.languages.length; i++) {
    const entry = registry.languages[i];
    const label = `locales/registry.json languages[${i}]`;
    if (!isPlainObject(entry)) {
      errors.push(`${label}: entry must be an object`);
      continue;
    }

    const { code, name, nativeName, dir, status, maintainers } = entry;
    if (typeof code !== 'string' || !ISO_CODE_RE.test(code)) {
      errors.push(`${label}: invalid ISO/BCP 47 code "${code}" (expected /^[a-z]{2}(-[A-Z]{2})?$/)`);
    } else if (seenCodes.has(code)) {
      errors.push(`${label}: duplicate language code "${code}"`);
    } else {
      seenCodes.add(code);
      entriesByCode.set(code, entry);
    }

    if (typeof name !== 'string' || name.trim().length === 0) {
      errors.push(`${label} (${code ?? '?'}): "name" must be a non-empty string`);
    }
    if (typeof nativeName !== 'string' || nativeName.trim().length === 0) {
      errors.push(`${label} (${code ?? '?'}): "nativeName" must be a non-empty string`);
    }
    if (!ALLOWED_DIRS.has(dir)) {
      errors.push(`${label} (${code ?? '?'}): "dir" must be "ltr" or "rtl"`);
    }
    if (!ALLOWED_STATUSES.has(status)) {
      errors.push(`${label} (${code ?? '?'}): "status" must be "official", "complete", or "draft"`);
    }
    if (!Array.isArray(maintainers) || maintainers.length === 0) {
      errors.push(`${label} (${code ?? '?'}): "maintainers" must be a non-empty array`);
    } else {
      for (const m of maintainers) {
        if (typeof m !== 'string' || m.trim().length === 0 || m.startsWith('@')) {
          errors.push(`${label} (${code ?? '?'}): invalid maintainer "${m}" (must be non-empty GitHub username without "@")`);
        }
      }
    }
  }

  for (const officialCode of ['hr', 'en']) {
    const entry = entriesByCode.get(officialCode);
    if (!entry) {
      errors.push(`locales/registry.json: missing official language "${officialCode}"`);
    } else if (entry.status !== 'official') {
      errors.push(`locales/registry.json: "${officialCode}" must have status "official"`);
    }
  }

  const fileSet = new Set(localeFiles);
  for (const file of localeFiles) {
    if (!file.endsWith('.json')) continue;
    const code = file.slice(0, -'.json'.length);
    if (!ISO_CODE_RE.test(code)) {
      errors.push(`locales/${file}: filename code "${code}" does not match /^[a-z]{2}(-[A-Z]{2})?$/`);
    }
    if (!entriesByCode.has(code)) {
      errors.push(`locales/${file}: unregistered locale file (missing from locales/registry.json)`);
    }
  }

  for (const code of entriesByCode.keys()) {
    const expectedFile = `${code}.json`;
    if (!fileSet.has(expectedFile)) {
      errors.push(`locales/registry.json: registered code "${code}" has no matching file locales/${expectedFile}`);
    }
  }

  return { errors, registry, entriesByCode };
}

export function validateLocales(localesDir) {
  const errors = [];
  const warnings = [];
  const summaries = [];

  if (!fs.existsSync(localesDir)) {
    return {
      ok: false,
      errors: [`Locales directory not found: ${localesDir}`],
      warnings,
      summaries,
    };
  }

  const allEntries = fs.readdirSync(localesDir, { withFileTypes: true });
  const localeFiles = allEntries
    .filter((d) => d.isFile() && d.name.endsWith('.json') && d.name !== 'registry.json')
    .map((d) => d.name)
    .sort();

  const registryPath = path.join(localesDir, 'registry.json');
  const regResult = validateRegistry(registryPath, localeFiles);
  errors.push(...regResult.errors);

  const enPath = path.join(localesDir, 'en.json');
  if (!fs.existsSync(enPath)) {
    errors.push('locales/en.json: missing reference locale file');
    return { ok: false, errors, warnings, summaries };
  }

  let enData;
  try {
    enData = readJsonNoBom(enPath);
  } catch (err) {
    errors.push(`locales/en.json: ${err.message}`);
    return { ok: false, errors, warnings, summaries };
  }

  validateForbiddenContent(enData, 'locales/en.json', errors);
  const { leaves: enLeaves, containers: enContainers } = flattenObject(enData);

  for (const [keyPath, value] of enLeaves.entries()) {
    if (typeof value !== 'string' || value.trim().length === 0) {
      errors.push(`locales/en.json: key "${keyPath}" must be a non-empty string`);
      continue;
    }
    const safetyIssue = checkSafety(value);
    if (safetyIssue) {
      errors.push(`locales/en.json: key "${keyPath}" ${safetyIssue}`);
    }
  }

  const pluralBases = buildPluralContext(enLeaves);
  const entriesByCode = regResult.entriesByCode ?? new Map();

  for (const file of localeFiles) {
    const code = file.slice(0, -'.json'.length);
    const fileLabel = `locales/${file}`;
    const filePath = path.join(localesDir, file);
    const status = entriesByCode.get(code)?.status ?? 'unregistered';

    if (code === 'en') {
      summaries.push({
        code: 'en',
        translated: enLeaves.size,
        total: enLeaves.size,
        pct: 100,
        status,
      });
      continue;
    }

    let data;
    try {
      data = readJsonNoBom(filePath);
    } catch (err) {
      errors.push(`${fileLabel}: ${err.message}`);
      continue;
    }

    validateForbiddenContent(data, fileLabel, errors);
    if (!isPlainObject(data)) continue;

    const { leaves, containers } = flattenObject(data);

    // Ensure structural container parity (no scalar where object expected, or vice versa).
    for (const containerPath of enContainers) {
      if (leaves.has(containerPath)) {
        errors.push(`${fileLabel}: "${containerPath}" must be a nested object, not a scalar value`);
      }
    }
    for (const containerPath of containers) {
      if (enLeaves.has(containerPath)) {
        errors.push(`${fileLabel}: "${containerPath}" must be a string, not a nested object`);
      }
    }

    let translatedCount = 0;
    const untranslatedKeys = [];
    let validExtraPlurals = 0;

    // 1. Check required English keys.
    for (const [keyPath, enValue] of enLeaves.entries()) {
      if (!leaves.has(keyPath)) {
        errors.push(`${fileLabel}: missing key "${keyPath}"`);
        continue;
      }
      const targetValue = leaves.get(keyPath);
      if (typeof targetValue !== 'string' || targetValue.trim().length === 0) {
        errors.push(`${fileLabel}: key "${keyPath}" must be a non-empty string`);
        continue;
      }

      const safetyIssue = checkSafety(targetValue);
      if (safetyIssue) {
        errors.push(`${fileLabel}: key "${keyPath}" ${safetyIssue}`);
        continue;
      }

      if (typeof enValue === 'string') {
        const expectedPh = extractPlaceholders(enValue);
        const actualPh = extractPlaceholders(targetValue);
        if (!setsEqual(expectedPh, actualPh)) {
          errors.push(
            `${fileLabel}: placeholder mismatch at "${keyPath}" (expected [${[...expectedPh].sort().join(', ')}], got [${[...actualPh].sort().join(', ')}])`
          );
          continue;
        }

        if (targetValue === enValue && !ALLOW_SAME_AS_EN.has(keyPath)) {
          if (status === 'official') {
            // Official languages may share short universal terms (e.g., "Problem").
            translatedCount += 1;
          } else {
            untranslatedKeys.push(keyPath);
          }
        } else {
          translatedCount += 1;
        }
      }
    }

    // 2. Check extra keys (CLDR plurals only).
    for (const [keyPath, targetValue] of leaves.entries()) {
      if (enLeaves.has(keyPath)) continue;

      const top = keyPath.split('.')[0];
      if (FORBIDDEN_SECTIONS.has(top) || FORBIDDEN_DEV_KEYS.has(keyPath)) {
        // Already reported by validateForbiddenContent.
        continue;
      }

      const stripped = stripPluralSuffix(keyPath);
      if (!stripped || !pluralBases.has(stripped.base)) {
        errors.push(`${fileLabel}: unexpected extra key "${keyPath}" (not in en.json and not a CLDR plural of a pluralizable key)`);
        continue;
      }

      if (typeof targetValue !== 'string' || targetValue.trim().length === 0) {
        errors.push(`${fileLabel}: CLDR plural key "${keyPath}" must be a non-empty string`);
        continue;
      }

      const safetyIssue = checkSafety(targetValue);
      if (safetyIssue) {
        errors.push(`${fileLabel}: key "${keyPath}" ${safetyIssue}`);
        continue;
      }

      const refValue = resolvePluralReference(stripped.base, stripped.suffix, pluralBases);
      if (typeof refValue === 'string') {
        const expectedPh = extractPlaceholders(refValue);
        const actualPh = extractPlaceholders(targetValue);
        if (!setsEqual(expectedPh, actualPh)) {
          errors.push(
            `${fileLabel}: placeholder mismatch at "${keyPath}" (expected [${[...expectedPh].sort().join(', ')}], got [${[...actualPh].sort().join(', ')}])`
          );
          continue;
        }
      }

      validExtraPlurals += 1;
      translatedCount += 1;
    }

    if (untranslatedKeys.length > 0) {
      const preview = untranslatedKeys.slice(0, 10).join(', ');
      const suffix = untranslatedKeys.length > 10 ? ` (+${untranslatedKeys.length - 10} more)` : '';
      warnings.push(`${fileLabel}: ${untranslatedKeys.length} value(s) match en.json verbatim: ${preview}${suffix}`);
    }

    const totalForLocale = enLeaves.size + validExtraPlurals;
    const pct = totalForLocale === 0 ? 100 : Math.round((translatedCount / totalForLocale) * 100);
    summaries.push({
      code,
      translated: translatedCount,
      total: totalForLocale,
      pct,
      status,
    });
  }

  return {
    ok: errors.length === 0,
    errors,
    warnings,
    summaries,
  };
}

function makeFixtureBase(tmpDir, enObj) {
  const localesDir = path.join(tmpDir, 'locales');
  fs.mkdirSync(localesDir, { recursive: true });
  fs.writeFileSync(path.join(localesDir, 'en.json'), JSON.stringify(enObj, null, 2) + '\n', 'utf8');
  return localesDir;
}

function writeRegistry(localesDir, languages) {
  const reg = {
    schemaVersion: 1,
    defaultLanguage: 'hr',
    referenceLanguage: 'en',
    languages,
  };
  fs.writeFileSync(path.join(localesDir, 'registry.json'), JSON.stringify(reg, null, 2) + '\n', 'utf8');
}

function runSelfTest() {
  const enSample = {
    meta: { title: 'Split Kontrola' },
    stats: { live: 'Promet Split' },
    map: {
      vehicleCount_one: '{{count}} vehicle',
      vehicleCount_other: '{{count}} vehicles',
      routeLabel: 'Route {{route}}, bus {{bus}}',
    },
  };

  const hrSample = {
    meta: { title: 'Split Kontrola · Uživo' },
    stats: { live: 'Promet Split' },
    map: {
      vehicleCount_one: '{{count}} vozilo',
      vehicleCount_few: '{{count}} vozila',
      vehicleCount_other: '{{count}} vozila',
      routeLabel: 'Linija {{route}}, autobus {{bus}}',
    },
  };

  const ptBrSample = {
    meta: { title: 'Split Kontrola · Ao vivo' },
    stats: { live: 'Promet Split' },
    map: {
      vehicleCount_one: '{{count}} veículo',
      vehicleCount_few: '{{count}} veículos',
      vehicleCount_other: '{{count}} veículos',
      routeLabel: 'Linha {{route}}, ônibus {{bus}}',
    },
  };

  const baseLanguages = [
    { code: 'hr', name: 'Croatian', nativeName: 'Hrvatski', dir: 'ltr', status: 'official', maintainers: ['jizzy002'] },
    { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr', status: 'official', maintainers: ['jizzy002'] },
  ];

  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'sk-validate-selftest-'));
  try {
    // 1. PASS: valid regional pt-BR + CLDR plural _few
    {
      const dir = makeFixtureBase(path.join(tmpRoot, 'pass-pt-br'), enSample);
      fs.writeFileSync(path.join(dir, 'hr.json'), JSON.stringify(hrSample, null, 2) + '\n', 'utf8');
      fs.writeFileSync(path.join(dir, 'pt-BR.json'), JSON.stringify(ptBrSample, null, 2) + '\n', 'utf8');
      writeRegistry(dir, [
        ...baseLanguages,
        { code: 'pt-BR', name: 'Portuguese (Brazil)', nativeName: 'Português (Brasil)', dir: 'ltr', status: 'draft', maintainers: ['tester'] },
      ]);
      const res = validateLocales(dir);
      assert.equal(res.ok, true, `Expected PASS for valid pt-BR + _few, got errors: ${res.errors.join('; ')}`);
    }

    // 2. FAIL: missing key
    {
      const dir = makeFixtureBase(path.join(tmpRoot, 'fail-missing-key'), enSample);
      fs.writeFileSync(path.join(dir, 'hr.json'), JSON.stringify(hrSample, null, 2) + '\n', 'utf8');
      const broken = structuredClone(ptBrSample);
      delete broken.map.routeLabel;
      fs.writeFileSync(path.join(dir, 'de.json'), JSON.stringify(broken, null, 2) + '\n', 'utf8');
      writeRegistry(dir, [
        ...baseLanguages,
        { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr', status: 'draft', maintainers: ['tester'] },
      ]);
      const res = validateLocales(dir);
      assert.equal(res.ok, false, 'Expected FAIL on missing key');
      assert.ok(res.errors.some((e) => e.includes('missing key "map.routeLabel"')), `Unexpected errors: ${res.errors.join('; ')}`);
    }

    // 3. FAIL: forbidden admin and privacy keys
    {
      const dir = makeFixtureBase(path.join(tmpRoot, 'fail-forbidden'), enSample);
      fs.writeFileSync(path.join(dir, 'hr.json'), JSON.stringify(hrSample, null, 2) + '\n', 'utf8');
      const withForbidden = { ...structuredClone(ptBrSample), admin: { title: 'Admin' }, privacy: { title: 'Privacy' } };
      fs.writeFileSync(path.join(dir, 'de.json'), JSON.stringify(withForbidden, null, 2) + '\n', 'utf8');
      writeRegistry(dir, [
        ...baseLanguages,
        { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr', status: 'draft', maintainers: ['tester'] },
      ]);
      const res = validateLocales(dir);
      assert.equal(res.ok, false, 'Expected FAIL on forbidden admin/privacy keys');
      assert.ok(res.errors.some((e) => e.includes('forbidden top-level section "admin"')));
      assert.ok(res.errors.some((e) => e.includes('forbidden top-level section "privacy"')));
    }

    // 4. FAIL: placeholder mismatch
    {
      const dir = makeFixtureBase(path.join(tmpRoot, 'fail-placeholder'), enSample);
      fs.writeFileSync(path.join(dir, 'hr.json'), JSON.stringify(hrSample, null, 2) + '\n', 'utf8');
      const badPh = structuredClone(ptBrSample);
      badPh.map.routeLabel = 'Linie {{linie}}, Bus {{bus}}';
      fs.writeFileSync(path.join(dir, 'de.json'), JSON.stringify(badPh, null, 2) + '\n', 'utf8');
      writeRegistry(dir, [
        ...baseLanguages,
        { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr', status: 'draft', maintainers: ['tester'] },
      ]);
      const res = validateLocales(dir);
      assert.equal(res.ok, false, 'Expected FAIL on placeholder mismatch');
      assert.ok(res.errors.some((e) => e.includes('placeholder mismatch at "map.routeLabel"')));
    }

    // 5. FAIL: invalid ISO codes (eng and pt_br)
    for (const badCode of ['eng', 'pt_br']) {
      const dir = makeFixtureBase(path.join(tmpRoot, `fail-iso-${badCode}`), enSample);
      fs.writeFileSync(path.join(dir, 'hr.json'), JSON.stringify(hrSample, null, 2) + '\n', 'utf8');
      fs.writeFileSync(path.join(dir, `${badCode}.json`), JSON.stringify(ptBrSample, null, 2) + '\n', 'utf8');
      writeRegistry(dir, [
        ...baseLanguages,
        { code: badCode, name: 'Bad', nativeName: 'Bad', dir: 'ltr', status: 'draft', maintainers: ['tester'] },
      ]);
      const res = validateLocales(dir);
      assert.equal(res.ok, false, `Expected FAIL on invalid ISO code ${badCode}`);
      assert.ok(res.errors.some((e) => e.includes('invalid ISO/BCP 47 code')));
    }

    // 6. FAIL: XSS string
    {
      const dir = makeFixtureBase(path.join(tmpRoot, 'fail-xss'), enSample);
      fs.writeFileSync(path.join(dir, 'hr.json'), JSON.stringify(hrSample, null, 2) + '\n', 'utf8');
      const xss = structuredClone(ptBrSample);
      xss.meta.title = '<script>alert(1)</script>';
      fs.writeFileSync(path.join(dir, 'de.json'), JSON.stringify(xss, null, 2) + '\n', 'utf8');
      writeRegistry(dir, [
        ...baseLanguages,
        { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr', status: 'draft', maintainers: ['tester'] },
      ]);
      const res = validateLocales(dir);
      assert.equal(res.ok, false, 'Expected FAIL on XSS string');
      assert.ok(res.errors.some((e) => e.includes('disallowed markup/script pattern')));
    }

    // 7. FAIL: unregistered file
    {
      const dir = makeFixtureBase(path.join(tmpRoot, 'fail-unregistered'), enSample);
      fs.writeFileSync(path.join(dir, 'hr.json'), JSON.stringify(hrSample, null, 2) + '\n', 'utf8');
      fs.writeFileSync(path.join(dir, 'it.json'), JSON.stringify(ptBrSample, null, 2) + '\n', 'utf8');
      writeRegistry(dir, baseLanguages);
      const res = validateLocales(dir);
      assert.equal(res.ok, false, 'Expected FAIL on unregistered locale file');
      assert.ok(res.errors.some((e) => e.includes('unregistered locale file')));
    }

    console.log('Self-test PASS: all 8 locale validation fixture checks succeeded.');
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes('--self-test')) {
    runSelfTest();
    return;
  }

  let rootDir = DEFAULT_ROOT;
  const rootFlagIdx = args.indexOf('--root');
  if (rootFlagIdx !== -1 && args[rootFlagIdx + 1]) {
    rootDir = path.resolve(args[rootFlagIdx + 1]);
  }

  const localesDir = path.join(rootDir, 'locales');
  const result = validateLocales(localesDir);

  for (const summary of result.summaries) {
    console.log(`${summary.code}: ${summary.translated}/${summary.total} (${summary.pct}%) [${summary.status}]`);
  }

  for (const warning of result.warnings) {
    console.warn(`WARN: ${warning}`);
  }

  for (const error of result.errors) {
    console.error(`ERROR: ${error}`);
  }

  if (!result.ok) {
    console.error(`Validation FAILED with ${result.errors.length} error(s).`);
    process.exit(1);
  }

  console.log(`Validation PASS (${result.summaries.length} locale(s), ${result.warnings.length} warning(s)).`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
