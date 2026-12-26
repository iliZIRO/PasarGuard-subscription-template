import { useTranslation } from 'react-i18next';
import { RefreshCw, SearchX, WifiOff } from 'lucide-react';

export const DashboardSkeleton = () => {
  const { t } = useTranslation();
  return (
    <div className="skel" role="status" aria-label={t('fx.loading')}>
      {['nav', 'hero', 'stats', 'banner', 'trio'].map((k) => <span key={k} className={k} />)}
    </div>
  );
};

export function Notice({ kind, onRetry }: { kind: 'empty' | 'error'; onRetry?: () => void }) {
  const { t } = useTranslation();
  const Icon = kind === 'error' ? WifiOff : SearchX;
  return (
    <div className="notice" role={kind === 'error' ? 'alert' : 'status'}>
      <Icon aria-hidden="true" />
      <p>{t(kind === 'error' ? 'fx.failed' : 'fx.empty')}</p>
      {onRetry && <button onClick={onRetry}><RefreshCw />{t('fx.retry')}</button>}
    </div>
  );
}
