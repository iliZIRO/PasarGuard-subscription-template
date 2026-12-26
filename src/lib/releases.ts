export type Platform = 'android' | 'ios' | 'windows';
type Asset = { name: string; state: string; browser_download_url: string };
type Release = { tag_name: string; draft: boolean; prerelease: boolean; assets: Asset[] };
export type App = { id: string; name: string; platform: Platform; repo?: string; store?: string; art?: string; tag?: RegExp; meta?: string };
export type Info = { at: number; tried: number; version?: string; url?: string; urlArm?: string; icon?: string };

export const APPS: App[] = [
  { id: 'v2rayng', name: 'v2rayNG', platform: 'android', repo: '2dust/v2rayNG' },
  { id: 'happ-android', name: 'Happ', platform: 'android', repo: 'Happ-proxy/happ-android', art: '6504287215' },
  { id: 'v2box', name: 'V2Box', platform: 'ios', store: '6446814690' },
  { id: 'happ-ios', name: 'Happ', platform: 'ios', store: '6504287215' },
  // v2RayTun publishes each platform as its own release track, so "latest" may not be Windows.
  { id: 'v2raytun', name: 'v2RayTun', platform: 'windows', repo: 'LXST-CODE/v2RayTun', tag: /^windows-/i, art: '6476628951' },
  { id: 'happ-windows', name: 'Happ', platform: 'windows', repo: 'Happ-proxy/happ-desktop', meta: 'https://raw.githubusercontent.com/Happ-proxy/happ-desktop/main/release', art: '6504287215' },
];

const TTL = 6 * 3600e3;
const RETRY = 15 * 60e3;
const UNSTABLE = /beta|alpha|preview|nightly|debug|fdroid|[-_.]rc\d/i;
const base = (a: App) => `https://github.com/${a.repo}/releases/download/`;
const key = (a: App) => `ziro:app:v2:${a.id}`;

export const page = (a: App) => (a.store ? `https://apps.apple.com/app/id${a.store}` : `https://github.com/${a.repo}/releases`);
const valid = (a: App, u: unknown): u is string => typeof u === 'string' && u.startsWith(base(a)) && !/[\s"<>]/.test(u);

export function pick(a: App, releases: Release[]): Pick<Info, 'version' | 'url' | 'urlArm'> | null {
  for (const r of releases) {
    if (r.draft || r.prerelease || (a.tag && !a.tag.test(r.tag_name))) continue;
    const files = r.assets.filter((f) => f.state === 'uploaded' && valid(a, f.browser_download_url) && !UNSTABLE.test(f.name)
      && (a.platform === 'android' ? /\.apk$/i : /\.exe$/i).test(f.name));
    const arm = (f: Asset) => /arm64|aarch64/i.test(f.name);
    const best = a.platform === 'android'
      ? files.find((f) => /universal/i.test(f.name)) ?? files.find((f) => /arm64/i.test(f.name)) ?? files.find((f) => !/x86|armeabi/i.test(f.name))
      : files.filter((f) => !arm(f)).sort((x, y) => Number(/setup/i.test(y.name)) - Number(/setup/i.test(x.name)))[0];
    if (!best) continue;
    return { version: r.tag_name.replace(/^[a-z]*-?v/i, ''), url: best.browser_download_url, urlArm: a.platform === 'windows' ? files.find(arm)?.browser_download_url : undefined };
  }
  return null;
}

export function read(a: App): Info {
  try {
    const v = JSON.parse(localStorage.getItem(key(a)) || 'null');
    if (v && typeof v.at === 'number') {
      if (a.repo && !valid(a, v.url)) delete v.url;
      if (a.repo && !valid(a, v.urlArm)) delete v.urlArm;
      return v;
    }
  } catch { /* storage blocked or damaged */ }
  return { at: 0, tried: 0 };
}
const save = (a: App, v: Info) => { try { localStorage.setItem(key(a), JSON.stringify(v)); } catch { /* ignore */ } };

async function json(url: string) {
  const res = await fetch(url, { signal: AbortSignal.timeout?.(10000) });
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
}

const pending = new Map<string, Promise<{ version: string; artworkUrl100?: string }>>();

// Apple's lookup service is called as JSONP, because it cannot be relied on to allow cross-origin fetch.
function request(id: string): Promise<{ version: string; artworkUrl100?: string }> {
  return new Promise((resolve, reject) => {
    const name = `__ziro${id}`;
    const w = window as unknown as Record<string, unknown>;
    const s = document.createElement('script');
    const done = () => { clearTimeout(timer); s.remove(); delete w[name]; };
    const fail = () => { done(); reject(new Error('lookup failed')); };
    const timer = setTimeout(fail, 10000);
    w[name] = (d: { results?: { version: string; artworkUrl100?: string }[] }) => { done(); if (d.results?.[0]) resolve(d.results[0]); else reject(new Error('not listed')); };
    s.onerror = fail;
    s.src = `https://itunes.apple.com/lookup?id=${id}&callback=${name}`;
    document.head.appendChild(s);
  });
}

// Two cards can need the same listing at once, so they share one request.
function lookup(id: string) {
  let p = pending.get(id);
  if (!p) {
    p = request(id).finally(() => pending.delete(id));
    pending.set(id, p);
  }
  return p;
}

const artwork = (u?: string) => (u && /^https:\/\/[a-z0-9-]+\.mzstatic\.com\//i.test(u) ? u.replace(/100x100bb/, '256x256bb') : undefined);

export async function loadIcon(a: App): Promise<string | undefined> {
  if (!a.art) return undefined;
  const k = `ziro:icon:${a.art}`;
  try { const v = artwork(localStorage.getItem(k) ?? undefined); if (v) return v; } catch { /* storage blocked */ }
  try {
    const icon = artwork((await lookup(a.art)).artworkUrl100);
    if (icon) try { localStorage.setItem(k, icon); } catch { /* ignore */ }
    return icon;
  } catch {
    return undefined;
  }
}

// Happ Desktop's own updater file, used when the GitHub API is unavailable.
export function fromMeta(a: App, m: { windows?: { stable?: { version?: string; link?: string }; stable_arm?: { link?: string } } }) {
  const s = m.windows?.stable;
  if (!s || !valid(a, s.link)) throw new Error('bad metadata');
  const arm = m.windows?.stable_arm?.link;
  return { version: s.version, url: s.link, urlArm: valid(a, arm) ? arm : undefined };
}

export async function load(a: App, force = false): Promise<{ info: Info; failed: boolean }> {
  const old = read(a);
  const now = Date.now();
  const fresh = now - old.at < TTL;
  if (!force && (fresh || now - old.tried < RETRY)) return { info: old, failed: !fresh };
  try {
    let found: Partial<Info>;
    if (a.store) {
      const r = await lookup(a.store);
      found = { version: String(r.version), icon: artwork(r.artworkUrl100) };
    } else {
      try {
        const r = pick(a, await json(`https://api.github.com/repos/${a.repo}/releases?per_page=30`));
        if (!r) throw new Error('no stable asset');
        found = r;
      } catch (e) {
        if (!a.meta) throw e;
        found = fromMeta(a, await json(a.meta));
      }
    }
    const info = { ...found, at: now, tried: now } as Info;
    save(a, info);
    return { info, failed: false };
  } catch {
    const info = { ...old, tried: now };
    save(a, info);
    return { info, failed: true };
  }
}
