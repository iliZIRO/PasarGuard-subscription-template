import test from 'node:test';
import assert from 'node:assert/strict';
import { APPS, pick, load } from '../src/lib/releases.ts';

const app = (id: string) => APPS.find((a) => a.id === id)!;
const rel = (id: string, tag: string, names: string[], prerelease = false) => ({ tag_name: tag, draft: false, prerelease,
  assets: names.map((name) => ({ name, state: 'uploaded', browser_download_url: `https://github.com/${app(id).repo}/releases/download/${tag}/${name}` })) });
const store: Record<string, string> = {};
Object.assign(globalThis, { localStorage: { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v; } } });
const reply = (body: unknown, ok = true) => { globalThis.fetch = (async () => ({ ok, status: ok ? 200 : 403, json: async () => body })) as unknown as typeof fetch; };

test('regression: every platform, Windows included, has two apps', () => {
  for (const p of ['android', 'ios', 'windows']) assert.equal(APPS.filter((a) => a.platform === p).length, 2, p);
});
test('android prefers universal and skips prereleases', () => {
  const r = pick(app('v2rayng'), [rel('v2rayng', '3.0', ['x_universal.apk'], true), rel('v2rayng', '2.0', ['x_arm64-v8a.apk', 'x-fdroid_universal.apk', 'x_universal.apk'])]);
  assert.equal(r?.version, '2.0'); assert.match(r!.url!, /\/x_universal\.apk$/);
});
test('v2RayTun uses the Windows track only', () => {
  const r = pick(app('v2raytun'), [rel('v2raytun', 'android-v9', ['a.apk']), rel('v2raytun', 'windows-v3.1', ['v2RayTun_Setup.exe'])]);
  assert.equal(r?.version, '3.1');
});
test('Happ Windows splits x64 and ARM64', () => {
  const r = pick(app('happ-windows'), [rel('happ-windows', '4.0', ['setup-Happ.arm64.exe', 'setup-Happ.x64.exe'])]);
  assert.match(r!.url!, /x64/); assert.match(r!.urlArm!, /arm64/);
});
test('empty reply, missing asset and errors', async () => {
  reply([]); assert.equal((await load(app('v2rayng'), true)).failed, true);
  reply([rel('v2rayng', '1', ['notes.txt'])]); assert.equal((await load(app('v2rayng'), true)).info.url, undefined);
  reply([rel('v2rayng', '2', ['a_universal.apk'])]); const good = await load(app('v2rayng'), true);
  reply({}, false); const after = await load(app('v2rayng'), true);
  assert.equal(after.info.url, good.info.url); assert.equal(after.failed, true);
});

test('a failing source does not remove the other Windows app', async () => {
  reply({}, false);
  const windows = APPS.filter((a) => a.platform === 'windows');
  const results = await Promise.all(windows.map((a) => load(a, true)));
  assert.equal(results.length, 2);
  assert.ok(results.every((r) => r.failed));
});
