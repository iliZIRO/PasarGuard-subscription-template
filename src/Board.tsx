import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Copy, QrCode, Download, RefreshCw, ShieldCheck, House, Link2, LayoutGrid, ChartColumn, Headset, User, CalendarDays, Globe, Settings, Crown, Send, Clock, Star, Smartphone } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { toast } from 'sonner';
import { UpdateLinks } from '@/components/update-links';
import { Ambient, ShieldScene, CrownArt, useCountUp } from '@/components/scene';
import rocket from '@/assets/art/rocket.webp';
import cloud from '@/assets/art/cloud.webp';
import mountains from '@/assets/art/mountains.webp';
import iChart from '@/assets/art/i-chart.webp';
import iBolt from '@/assets/art/i-bolt.webp';
import iInfinity from '@/assets/art/i-infinity.webp';
import iShield from '@/assets/art/i-shield.webp';
import { Notice } from '@/components/states';
import { QRModal } from '@/components/qr-modal';
import { LanguageSwitcher } from '@/components/language-switcher';
import { ThemeToggle } from '@/components/theme-toggle';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { useApps } from '@/hooks/useUserData';
import { parseLink, type ParsedLink } from '@/lib/linkParser';
import { detectOS, mapOSToPlatform } from '@/lib/osDetector';

export interface BoardProps {
  name: string; used: ReactNode; total: ReactNode; expires: string; days: string; status: string; state: string; left: ReactNode; level: number;
 support: string | null; note?: ReactNode;
  links: string[]; usage: { total_traffic: number; period_start: string }[];
  range: string; setRange: (v: string) => void; size: (n: number) => ReactNode;
  usedN: number; leftN: number | null; lifetime: ReactNode; lastOnline: ReactNode; usageState: 'loading' | 'ready' | 'error'; onRefresh: () => Promise<unknown>; busy: boolean;
}

export function Board(p: BoardProps) {
  const { t, i18n } = useTranslation();
  const { copyToClipboard } = useCopyToClipboard();
  const { apps } = useApps();
  const [qr, setQr] = useState<ParsedLink | null>(null);
  const [os, setOs] = useState<string>();
  const url = window.location.origin + window.location.pathname.replace(/\/info$/, '');
  const list = apps ?? [];
  const platforms = [...new Set(list.map((a) => a.platform))];
  const mine = mapOSToPlatform(detectOS());
  const current = os ?? platforms.find((x) => x.toLowerCase() === mine) ?? platforms[0];
  const [proto, setProto] = useState('all');
  const parsed = p.links.map((raw, i) => parseLink(raw, i));
  const protos = ['all', ...new Set(parsed.map((l) => l.protocol))];
  const active = protos.includes(proto) ? proto : 'all';
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const pct = useCountUp(100 - p.level);
  const usedNow = useCountUp(p.usedN);
  const leftNow = useCountUp(p.leftN ?? 0);
  const max = Math.max(1, ...p.usage.map((u) => u.total_traffic));
  const download = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([p.links.join('\n')], { type: 'text/plain' }));
    a.download = 'subscription.txt';
    a.click();
    URL.revokeObjectURL(a.href);
    toast.success(t('configActions.downloadStarted'));
  };
  const refresh = () => p.onRefresh().then(() => toast.success(t('actions.refreshed')), () => toast.error(t('common.error')));
  const sub: ParsedLink = { protocol: 'unknown', name: t('config.subscriptionLink'), raw: url };

  const nav = [
    { id: 'top', icon: House, label: t('ui.dashboard') },
    { id: 'links', icon: Link2, label: t('ui.connection') },
    { id: 'apps', icon: LayoutGrid, label: t('apps.title') },
    { id: 'usage', icon: ChartColumn, label: t('usage.title') },
    ...(p.support ? [{ id: 'help', icon: Headset, label: t('userInfo.supportUrl') }] : []),
    { id: 'settings', icon: Settings, label: t('catalog.settings') },
  ];

  return (
    <div className="shell">
      <Ambient />
      <aside>
        <div className="brand"><ShieldCheck /><div><b>PasarGuard</b><small>SUBSCRIPTION</small></div></div>
        <nav>{nav.map(({ id, icon: Icon, label }) => <button key={id} onClick={() => go(id)}><Icon /><span>{label}</span></button>)}</nav>
        <img className="peaks" src={mountains} alt="" />
      </aside>
      <main className="board" id="top">
        <div className="top">
          <nav className="pill">
            <button className="on" onClick={() => go('top')}><House />{t('ui.dashboard')}</button>
            <button onClick={() => go('links')}><Link2 />{t('ui.connection')}</button>
            {p.support && <button onClick={() => go('help')}><Headset />{t('userInfo.supportUrl')}</button>}
          </nav>
          <div className="tools"><LanguageSwitcher /><span className="user"><User /><bdi>{p.name}</bdi></span></div>
        </div>
        {p.note}

        <div className="hero">
          <div className="intro">
            <header><h1>{t('neo.hello')} <bdi>{p.name}</bdi></h1><p>{t('neo.welcome')}</p></header>
            <section className="pass">
              <div>
                <span className="badge" data-state={p.state}>{p.status}</span>
                <h2><Crown />{t('neo.pass')}</h2>
                <div className="duo">
                  <div><small><Clock />{t('neo.left')}</small><b>{p.days || t('userInfo.noTimeLimit')}</b></div>
                  <div><small><CalendarDays />{t('userInfo.expiryDate')}</small><b>{p.expires}</b></div>
                </div>
              </div>
              <CrownArt />
            </section>
          </div>
          <ShieldScene />
        </div>

        <div className="stats">
          <section className="card">
            <h2><ChartColumn />{t('neo.usage')}</h2>
            <div className="usage">
              <div className="donut" style={{ '--p': `${pct}%` } as React.CSSProperties}><b>{new Intl.NumberFormat(i18n.language, { style: 'percent' }).format(pct / 100)}</b><small>{t('userInfo.usedTraffic')}</small></div>
              <ul><li><b>{p.size(usedNow)}</b><small>{t('userInfo.usedTraffic')}</small></li><li><b>{p.leftN === null ? p.left : p.size(leftNow)}</b><small>{t('remaining')}</small></li></ul>
            </div>
          </section>
          <section className="card">
            <h2><Crown />{t('neo.info')}</h2>
            <div className="tiles">
              {([[iInfinity, t('userInfo.totalLimit'), p.total], [iChart, t('userInfo.lifetimeTraffic'), p.lifetime], [iShield, t('userInfo.lastOnline'), p.lastOnline], [iBolt, t('config.title'), new Intl.NumberFormat(i18n.language).format(p.links.length)]] as [string, string, ReactNode][]).map(([icon, k, v]) => (
                <div key={k}><img src={icon} alt="" /><b>{v}</b><small>{k}</small></div>
              ))}
            </div>
          </section>
        </div>

        <section className="renew">
          <span className="launch" aria-hidden="true"><img className="smoke" src={cloud} alt="" /><img className="rocket" src={rocket} alt="" /></span>
          <div><h2>{t('neo.renew')}</h2><p>{t(p.support ? 'neo.renewText' : 'neo.renewNone')}</p></div>
          {p.support && <a href={p.support} target="_blank" rel="noopener noreferrer"><Send />{t('neo.renewBtn')}</a>}
        </section>

        <UpdateLinks />

        <div className="trio">
          <section className="card light" id="settings"><h2><Settings />{t('neo.mode')}</h2><p>{t('neo.modeText')}</p><ThemeToggle /></section>
          <section className="card light" id="help"><h2><Headset />{t('userInfo.supportUrl')}</h2><p>{t(p.support ? 'ui.helpText' : 'neo.noSupport')}</p>{p.support && <a className="btn" href={p.support} target="_blank" rel="noopener noreferrer"><Send />{t('neo.contact')}</a>}</section>
          <section className="card light quick">
            <div><h2><Smartphone />{t('neo.quick')}</h2><p>{t('neo.scan')}</p>
              <div className="acts"><button onClick={() => copyToClipboard(url)}><Copy />{t('qr.copy')}</button><button onClick={refresh} disabled={p.busy}><RefreshCw className={p.busy ? 'animate-spin' : ''} />{t('actions.refresh')}</button></div></div>
            <button className="qr" aria-label={t('qr.show')} onClick={() => setQr(sub)}><QRCodeCanvas value={url} size={96} marginSize={2} /></button>
          </section>
        </div>

        <div className="cols">
          <section className="card" id="links">
            <div className="title"><h2><Link2 />{t('config.title')}</h2><button onClick={download} disabled={!p.links.length}><Download />{t('actions.download')}</button></div>
            {!p.links.length && <Notice kind="empty" onRetry={refresh} />}
            <div className="pick">{protos.map((x) => <button key={x} aria-pressed={x === active} onClick={() => setProto(x)}>{x === 'all' ? t('ui.all') : x.toUpperCase()}</button>)}</div>
            {parsed.filter((l) => active === 'all' || l.protocol === active).map((l, i) => (
              <div className="row" key={i}>
                <Globe />
                <div><b><bdi>{l.name}</bdi></b></div>
                <button aria-label={t('qr.copy')} onClick={() => copyToClipboard(l.raw)}><Copy /></button>
                <button aria-label={t('qr.show')} onClick={() => setQr(l)}><QrCode /></button>
              </div>
            ))}
          </section>
          <section className="card" id="apps">
            <div className="title"><h2><Download />{t('apps.title')}</h2></div>
          <div className="pick">{platforms.map((x) => <button key={x} aria-pressed={x === current} onClick={() => setOs(x)}>{t(`apps.platform.${x.toLowerCase()}`, { defaultValue: x })}</button>)}</div>
          {list.filter((a) => a.platform === current).sort((a, b) => Number(b.recommended) - Number(a.recommended)).map((a) => (
            <div className="row" key={a.name}>
              {a.icon_url && <img src={a.icon_url} alt="" />}
              <div><b>{a.name}</b><small>{a.recommended && <Star />}{a.description?.[i18n.language] || a.description?.en}</small></div>
              {a.download_links?.map((d) => <a key={d.url} href={d.url} target="_blank" rel="noopener noreferrer">{d.name}</a>)}
              {a.import_url && <a className="go" href={a.import_url}>{t('apps.import')}</a>}
            </div>
          ))}
          </section>
        </div>

        <section className="card" id="usage">
        <h2>{t('usage.title')}</h2>
        <div className="pick">{['1h', '12h', '24h', '7d', '30d', '90d'].map((r) => <button key={r} aria-pressed={p.range === r} onClick={() => p.setRange(r)}><bdi>{r}</bdi></button>)}</div>
        {p.usage.length ? (
          <ul className="bars" dir="ltr">{p.usage.map((u) => <li key={u.period_start} tabIndex={0}><i style={{ transform: `scaleY(${u.total_traffic / max})` }} /><span>{new Date(u.period_start).toLocaleString(i18n.language, { month: 'short', day: 'numeric', hour: 'numeric' })} {p.size(u.total_traffic)}</span></li>)}</ul>
        ) : p.usageState === 'loading' ? <div className="shimmer chart" /> : <Notice kind={p.usageState === 'error' ? 'error' : 'empty'} onRetry={p.usageState === 'error' ? refresh : undefined} />}

        </section>

        <QRModal open={!!qr} onOpenChange={(o) => !o && setQr(null)} link={qr ?? sub} />
      </main>
    </div>
  );
}
