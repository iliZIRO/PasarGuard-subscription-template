// Value of the panel's `support_url` (admin's own, else subscription settings).
export function telegramSupport(value?: string): string | null {
  const v = value?.trim();
  if (!v) return null;
  const name = v.match(/^(?:@|(?:https?:\/\/)?(?:t|telegram)\.me\/)?([A-Za-z][A-Za-z0-9_]{3,31})\/?$/)?.[1];
  if (name) return `https://t.me/${name}`;
  // Invite links, tg:// and other https pages pass through; the empty default "https://t.me/" does not.
  return /^(tg:\/\/|https:\/\/)/.test(v) && !/^https:\/\/(t|telegram)\.me\/?$/.test(v) ? v : null;
}
