import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useUserInfo, useConfigData, useChartData } from '@/hooks/useUserData';
import { useLanguage } from '@/hooks/useLanguage';
import { Layout } from '@/components/layout';
import { TriangleAlert } from 'lucide-react';
import { DashboardSkeleton } from '@/components/states';
import { Board } from '@/Board';
import { telegramSupport } from '@/lib/support';
import { formatRelativeExpiry, formatDate } from '@/lib/dateFormatter';
import type { UsageDataPoint } from '@/types/user';

const isUsageDataSeries = (value: unknown): value is UsageDataPoint[] => Array.isArray(value);

const getChartUsageData = (stats: unknown): UsageDataPoint[] => {
  if (!stats || typeof stats !== 'object' || Array.isArray(stats)) {
    return [];
  }

  return Object.values(stats).find(isUsageDataSeries) ?? [];
};

function App() {
  const { t, i18n } = useTranslation();
  useLanguage();
  const [timeRange, setTimeRange] = useState('7d');



  const { startTime, period } = useMemo(() => {
    const now = new Date();
    const start = new Date();
    let selectedPeriod = 'hour';

    switch (timeRange) {
      case "1h":
        start.setTime(now.getTime() - 1 * 60 * 60 * 1000);
        selectedPeriod = 'minute';
        break;
      case "12h":
        start.setTime(now.getTime() - 12 * 60 * 60 * 1000);
        selectedPeriod = 'hour';
        break;
      case "24h":
        start.setTime(now.getTime() - 24 * 60 * 60 * 1000);
        selectedPeriod = 'hour';
        break;
      case "7d":
        start.setTime(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        selectedPeriod = 'day';
        break;
      case "30d":
        start.setTime(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        selectedPeriod = 'day';
        break;
      case "90d":
        start.setTime(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        selectedPeriod = 'day';
        break;
      default:
        start.setTime(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        selectedPeriod = 'day';
    }

    return { startTime: start, period: selectedPeriod };
  }, [timeRange]);

  const { data, headers, error, isLoading, isValidating, refresh } = useUserInfo();
  const { data: configData } = useConfigData();

  // Check if we have initial/fallback data to use even if there's an error
  const hasInitialData = typeof window !== 'undefined' && window.__INITIAL_DATA__?.user;
  const hasData = data || hasInitialData;
  const effectiveData = data || (hasInitialData ? window.__INITIAL_DATA__?.user : undefined);

  // Get raw announce header value
  const rawAnnounceHeader = useMemo(() => {
    if (!headers) return null;
    return headers.announce ?? null;
  }, [headers]);

  // Decode announcement message (can be URL-encoded or base64)
  const announcementMessage = useMemo(() => {
    if (!rawAnnounceHeader || typeof rawAnnounceHeader !== 'string') return null;

    const announce = rawAnnounceHeader;

    // Check if it's base64 encoded (format: "base64:...")
    if (announce.startsWith('base64:')) {
      try {
        const base64Data = announce.substring(7).trim(); // Remove "base64:" prefix and trim whitespace
        if (!base64Data) return null;

        // Decode base64
        const decoded = decodeURIComponent(escape(atob(base64Data)));
        return decoded;
      } catch (error) {
        console.warn('Failed to decode base64 announcement:', error, 'Raw value:', announce);
        // If decoding fails, return the original value without the prefix
        return announce.substring(7);
      }
    }

    // Otherwise, try URL decoding
    try {
      return decodeURIComponent(announce);
    } catch {
      return announce;
    }
  }, [rawAnnounceHeader]);

  const announceUrl = useMemo(() => {
    const url = headers?.['announce-url'];
    return typeof url === 'string' && url.trim().length > 0 ? url : null;
  }, [headers]);

  const hasAnnouncement = useMemo(() => {
    const hasMessage = typeof announcementMessage === 'string' && announcementMessage.trim().length > 0;
    return hasMessage || !!announceUrl;
  }, [announcementMessage, announceUrl]);

  // Fetch chart data independently - don't wait for user info
  const { chartData, chartError } = useChartData(startTime, period, true);
  const normalizedStatus = useMemo(() => {
    if (!effectiveData?.status) return 'active';
    const status = String(effectiveData.status).toLowerCase();
    const validStatuses = ['active', 'disabled', 'limited', 'expired', 'on_hold'];
    return validStatuses.includes(status) ? status : 'active';
  }, [effectiveData?.status]);


  // Calculate usage percentage
  const usagePercentage = useMemo(() => {
    if (!effectiveData || !effectiveData.data_limit || effectiveData.data_limit === 0 || !effectiveData.used_traffic) return 0;
    const percentage = (effectiveData.used_traffic / effectiveData.data_limit) * 100;
    return Math.min(isNaN(percentage) ? 0 : percentage, 100);
  }, [effectiveData]);

  // Calculate expiry information
  const expiryInfo = useMemo(() => {
    if (!effectiveData) return { status: '', time: '', isExpired: false };

    // For on_hold status, show available duration instead of expiry
    if (effectiveData.status === 'on_hold') {
      if (!effectiveData.on_hold_expire_duration || effectiveData.on_hold_expire_duration === 0) {
        return {
          status: t('userInfo.available'),
          time: t('userInfo.noTimeLimit'),
          isExpired: false
        };
      }

      const days = Math.floor(effectiveData.on_hold_expire_duration / 86400); // Convert seconds to days
      const hours = Math.floor((effectiveData.on_hold_expire_duration % 86400) / 3600);

      let timeText = '';
      if (days > 0) {
        timeText = `${days} ${t(days === 1 ? 'time.day' : 'time.days')}`;
        if (hours > 0 && days < 30) {
          timeText += ` ${hours} ${t(hours === 1 ? 'time.hour' : 'time.hours')}`;
        }
      } else if (hours > 0) {
        timeText = `${hours} ${t(hours === 1 ? 'time.hour' : 'time.hours')}`;
      }

      return {
        status: t('userInfo.available'),
        time: timeText,
        isExpired: false
      };
    }

    return formatRelativeExpiry(effectiveData.expire, t);
  }, [effectiveData, t]);

  // Format bytes to human-readable
  const formatBytes = (bytes: number) => {
    if (!bytes || bytes === 0 || isNaN(bytes)) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    if (i < 0 || i >= sizes.length) return '0 B';
    const value = bytes / Math.pow(k, i);
    return `${value.toFixed(2)} ${sizes[i]}`;
  };

  // Show loading only if we have no data at all (not even initial data) and are still loading
  if (isLoading && !hasData) {
    return (
      <Layout>
        <DashboardSkeleton />
      </Layout>
    );
  }

  if (error && !hasData && !isLoading && !isValidating) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center space-y-6 animate-fadeIn p-8 rounded-3xl bg-card border shadow-lg max-w-md">
            <TriangleAlert className="mx-auto size-14" aria-hidden="true" />
            <p className="text-2xl font-bold text-destructive">{t('dashboard.error')}</p>
            <p className="text-muted-foreground">{error.message}</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!effectiveData) return null;

  const limit = effectiveData.data_limit || 0;
  const used = effectiveData.used_traffic || 0;
  const left = limit ? Math.max(0, limit - used) : null;
  const level = limit ? 100 - usagePercentage : 100;
  const support = telegramSupport(headers?.['support-url']);
  const usageData = getChartUsageData(chartData?.stats);
  const local = (v: string) => (i18n.language === 'fa' ? v.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[+d]).replace('.', '٫') : v);
  const size = (n: number) => <bdi dir="ltr">{local(formatBytes(n))}</bdi>;

  return (
    <Layout>
      <Board
        name={effectiveData.username} used={size(used)} total={limit ? size(limit) : t('userInfo.unlimited')}
        expires={effectiveData.expire ? formatDate(effectiveData.expire, i18n.language === 'fa' ? 'fa-IR' : i18n.language) : t('userInfo.noTimeLimit')}
        days={expiryInfo.time ? (normalizedStatus === 'expired' ? `${expiryInfo.status} ` : '') + local(expiryInfo.time) : ''} status={t(`status.${normalizedStatus}`)} state={normalizedStatus}
        left={left === null ? '∞' : size(left)} level={level} support={support}
        note={hasAnnouncement && <p className="note">{announcementMessage} {announceUrl && /^https?:/.test(announceUrl) && <a href={announceUrl} target="_blank" rel="noopener noreferrer">{t('userInfo.viewAnnouncement')}</a>}</p>}
        links={configData?.links ?? []} usage={chartError ? [] : usageData} usageState={chartError ? 'error' : chartData ? 'ready' : 'loading'} range={timeRange} setRange={setTimeRange}
        size={size} usedN={used} leftN={left} lifetime={size(effectiveData.lifetime_used_traffic || 0)}
        lastOnline={effectiveData.online_at ? formatDate(effectiveData.online_at, i18n.language === 'fa' ? 'fa-IR' : i18n.language) : t('notConnectedYet')}
        onRefresh={refresh} busy={isValidating}
      />
    </Layout>
  );
}

export default App;
