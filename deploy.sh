#!/usr/bin/env bash
# Usage: bash deploy.sh [--lang fa|en|ru|zh] [source.zip]  (without a zip: this folder)   |   bash deploy.sh --rollback
set -euo pipefail
ZIP=""   # empty: build the folder this script is in
SRC=$(cd "$(dirname "$0")" && pwd)
LANG_CODE=""
TEMPLATES="${TEMPLATES:-/var/lib/pasarguard/templates}"
ENV_FILE="${ENV_FILE:-/opt/pasarguard/.env}"
BACKUPS="${BACKUPS:-/root/ziro-backups}"
DEST="$TEMPLATES/subscription/index.html"
die() { echo "خطا: $*" >&2; exit 1; }
restart() {
  # pasarguard restart follows the logs afterwards, so stop waiting after 2 minutes.
  local code=0
  timeout 120 pasarguard restart </dev/null || code=$?
  [ "$code" = 0 ] || [ "$code" = 124 ] || die "restart ناموفق بود (کد $code)"
}

while [ $# -gt 0 ]; do
  case "$1" in
    --lang) [ $# -ge 2 ] || die "بعد از --lang کد زبان را بنویسید"; LANG_CODE="$2"; shift 2 ;;
    *) ZIP="$1"; shift ;;
  esac
done
# Without --lang, ask; with no terminal, use Persian.
if [ "$ZIP" != "--rollback" ] && [ -z "$LANG_CODE" ]; then
  if [ -t 0 ]; then
    echo "زبان پیش‌فرض قالب: 1) فارسی  2) English  3) Русский  4) 中文"
    read -rp "شماره (Enter = فارسی): " n
    case "$n" in ""|1) LANG_CODE=fa ;; 2) LANG_CODE=en ;; 3) LANG_CODE=ru ;; 4) LANG_CODE=zh ;; *) die "شماره نامعتبر است" ;; esac
  else
    LANG_CODE=fa
  fi
fi
case "$LANG_CODE" in ""|fa|en|ru|zh) ;; *) die "زبان نامعتبر است: $LANG_CODE (fa, en, ru, zh)" ;; esac

[ "$(id -u)" = 0 ] || [ -n "${ALLOW_NONROOT:-}" ] || die "با root اجرا کنید"
for c in docker pasarguard; do command -v "$c" >/dev/null || die "$c نصب نیست"; done

if [ "$ZIP" = "--rollback" ]; then
  last=$(ls -1t "$BACKUPS"/index-*.html 2>/dev/null | head -1) || true
  [ -n "$last" ] || die "بکاپی پیدا نشد"
  cp "$last" "$DEST"; restart; echo "برگشت به: $last"; exit 0
fi

if [ -n "$ZIP" ]; then [ -f "$ZIP" ] || die "فایل پیدا نشد: $ZIP"; else [ -f "$SRC/package.json" ] || die "deploy.sh را از داخل پوشه‌ی پروژه اجرا کنید"; fi
[ -f "$ENV_FILE" ] || die "فایل پیدا نشد: $ENV_FILE"

WORK=$(mktemp -d /tmp/ziro.XXXXXX)
trap 'rm -rf "$WORK"' EXIT
if [ -n "$ZIP" ]; then
  command -v unzip >/dev/null || { apt-get update -qq && apt-get install -y -qq unzip; }
  unzip -q "$ZIP" -d "$WORK"
else
  cp -a "$SRC/." "$WORK/"
  rm -rf "$WORK/node_modules" "$WORK/dist" "$WORK/.git"
fi

# The loading screen has its own Persian text in index.html.
case "$LANG_CODE" in
  en) boot="Preparing your space..." ;;
  ru) boot="Готовим вашу страницу..." ;;
  zh) boot="正在准备您的页面..." ;;
  *) boot="" ;;
esac
if [ -n "$boot" ] && [ -f "$WORK/index.html" ]; then
  sed -i "s|<p dir=\"rtl\">[^<]*</p>|<p dir=\"ltr\">$boot</p>|" "$WORK/index.html"
fi

echo "== build (چند دقیقه طول می‌کشد)"
docker run --rm --network host -e VITE_FALLBACK_LANGUAGE="$LANG_CODE" -v "$WORK":/app -w /app node:22 \
  sh -c "npm install -g bun && bun install --frozen-lockfile && bun run test && bun run build" \
  || die "build ناموفق بود؛ قالب فعلی تغییر نکرد"
[ -s "$WORK/dist/index.html" ] || die "dist/index.html ساخته نشد؛ قالب فعلی تغییر نکرد"

echo "== بکاپ و نصب"
mkdir -p "$BACKUPS" "$(dirname "$DEST")"
stamp=$(date +%Y%m%d-%H%M%S)
if [ -f "$DEST" ]; then cp "$DEST" "$BACKUPS/index-$stamp.html"; fi
cp "$ENV_FILE" "$BACKUPS/env-$stamp"
chmod 600 "$BACKUPS/env-$stamp"
cp "$WORK/dist/index.html" "$DEST"

set_env() {
  if grep -qE "^[[:space:]]*$1[[:space:]]*=" "$ENV_FILE"; then
    sed -i -E "s|^[[:space:]]*$1[[:space:]]*=.*|$1=\"$2\"|" "$ENV_FILE"
  else
    printf '\n%s="%s"\n' "$1" "$2" >> "$ENV_FILE"
  fi
}
set_env CUSTOM_TEMPLATES_DIRECTORY "$TEMPLATES/"
set_env SUBSCRIPTION_PAGE_TEMPLATE "subscription/index.html"

echo "== restart"
restart
echo "نصب شد. برای برگشت: bash deploy.sh --rollback"
