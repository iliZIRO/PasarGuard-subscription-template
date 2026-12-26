import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, RefreshCw } from 'lucide-react';
import { detectOS, mapOSToPlatform } from '@/lib/osDetector';
import { APPS, load, loadIcon, page, read, type App, type Platform } from '@/lib/releases';

const PLATFORMS: [Platform, string][] = [['android', 'Android'], ['ios', 'iOS'], ['windows', 'Windows']];
const TAB = 'ziro:platform';

function initial(): Platform {
  try {
    const saved = localStorage.getItem(TAB);
    if (PLATFORMS.some(([id]) => id === saved)) return saved as Platform;
  } catch { /* storage blocked */ }
  if (/Windows/i.test(navigator.userAgent)) return 'windows';
  return String(mapOSToPlatform(detectOS())).toLowerCase() === 'ios' ? 'ios' : 'android';
}

function useArm() {
  const [arm, setArm] = useState(false);
  useEffect(() => {
    const ua = (navigator as { userAgentData?: { getHighEntropyValues(k: string[]): Promise<{ architecture?: string }> } }).userAgentData;
    ua?.getHighEntropyValues(['architecture']).then((v) => setArm(v.architecture === 'arm'), () => {});
  }, []);
  return arm;
}

function Card({ app, arm }: { app: App; arm: boolean }) {
  const { t } = useTranslation();
  const [state, setState] = useState(() => ({ info: read(app), failed: false, busy: true }));
  const [broken, setBroken] = useState(false);
  const run = useCallback((force = false) => {
    setState((s) => ({ ...s, busy: true }));
    load(app, force).then((r) => setState({ ...r, busy: false }));
  }, [app]);
  useEffect(() => run(), [run]);
  const { info, failed, busy } = state;
  const direct = arm && info.urlArm ? info.urlArm : info.url;
  // Official store artwork; a letter is shown where none is verified.
  const [art, setArt] = useState<string>();
  useEffect(() => { loadIcon(app).then(setArt); }, [app]);
  const icon = info.icon ?? art;
  const marks: Record<string, string> = { v2rayng: 'V2', 'happ-android': 'H', v2box: 'VB', 'happ-ios': 'H', v2raytun: 'VT', 'happ-windows': 'H' };
  return (
    <article className="app-card">
      {icon && !broken ? <img src={icon} alt={`${app.name} app icon`} width={48} height={48} onError={() => setBroken(true)} /> : <span className={`app-mark app-mark-${app.id}`} role="img" aria-label={`${app.name} icon placeholder`}>{marks[app.id] ?? app.name.slice(0, 2).toUpperCase()}</span>}
      <b><bdi>{app.name}</bdi></b>
      <small>{info.version ? <bdi>{info.version}</bdi> : t(busy ? 'updates.loading' : 'updates.noVersion')}</small>
      <a href={direct ?? page(app)} target="_blank" rel="noopener noreferrer">{t(app.store ? 'updates.store' : direct ? 'updates.download' : 'updates.page')}</a>
      {failed && !busy && (
        <div className="app-error" role="status">
          <small>{t('updates.failed')}</small>
          <button onClick={() => run(true)}><RefreshCw aria-hidden="true" />{t('updates.retry')}</button>
        </div>
      )}
    </article>
  );
}

export function UpdateLinks() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<Platform>(initial);
  const arm = useArm();
  const choose = (id: Platform) => { setTab(id); try { localStorage.setItem(TAB, id); } catch { /* ignore */ } };
  return (
    <section className="card" id="updates">
      <h2><Download />{t('updates.title')}</h2>
      <div className="pick">{PLATFORMS.map(([id, label]) => <button key={id} aria-pressed={tab === id} onClick={() => choose(id)}>{label}</button>)}</div>
      <div className="app-grid">{APPS.filter((a) => a.platform === tab).map((a) => <Card key={a.id} app={a} arm={arm} />)}</div>
    </section>
  );
}
