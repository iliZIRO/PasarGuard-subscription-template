# قالب صفحه اشتراک PasarGuard — ساخته‌شده توسط ZIRO

این مخزن نسخه‌ای بازطراحی‌شده و توسعه‌یافته از پروژهٔ [PasarGuard/subscription-template](https://github.com/PasarGuard/subscription-template) است که توسط **ZIRO** نگهداری می‌شود. اعتبار پروژهٔ اصلی متعلق به نویسندگان آن است. این پروژه یک نسخهٔ مستقل و غیررسمی است و وابستگی، همکاری یا تأیید رسمی از سوی تیم PasarGuard ندارد.

**سازنده و توسعه‌دهنده:** ZIRO  
**تلگرام:** [@ili_mizo](https://t.me/ili_mizo)

---

## ✨ امکانات

- پشتیبانی از چهار زبان فارسی، انگلیسی، روسی و چینی
- پشتیبانی کامل از چیدمان راست‌چین (RTL) و چپ‌چین (LTR)
- پوستهٔ روشن و تاریک با طراحی واکنش‌گرا
- نمایش برنامه‌های موردنیاز برای اندروید، iOS و ویندوز
- دریافت اطلاعات نسخه‌ها از مخازن رسمی برنامه‌ها و فروشگاه رسمی App Store
- نمایش نسخه‌های پایدار گیت‌هاب و نادیده‌گرفتن نسخه‌های آزمایشی و پیش‌نویس‌ها
- ذخیرهٔ اطلاعات نسخه‌ها و حفظ آخرین اطلاعات معتبر هنگام اختلال در سرویس منبع
- انتخاب فایل دانلود متناسب با معماری x64 و ARM64 ویندوز، در صورت ارائهٔ فایل مربوطه

## 📱 برنامه‌های پشتیبانی‌شده

| سیستم‌عامل | برنامه | منبع رسمی |
| --- | --- | --- |
| Android | v2rayNG | https://github.com/2dust/v2rayNG |
| Android | Happ | https://github.com/Happ-proxy/happ-android |
| iOS | V2Box | https://apps.apple.com/app/id6446814690 |
| iOS | Happ | https://apps.apple.com/app/id6504287215 |
| Windows | v2RayTun | https://github.com/LXST-CODE/v2RayTun |
| Windows | Happ Desktop | https://github.com/Happ-proxy/happ-desktop |

---

## 🚀 نصب روی سرور PasarGuard

این قالب برای نصب روی سروری طراحی شده است که نسخه‌ای سازگار از پنل PasarGuard روی آن اجرا می‌شود.

هر دستور، قالب را با زبان مشخص‌شده نصب می‌کند. دستورها را با دسترسی **root** و مستقیماً روی سرور PasarGuard اجرا کنید.

### 🇮🇷 نصب نسخهٔ فارسی

```bash
bash -c 'set -e; d=$(mktemp -d); trap "rm -rf \"$d\"" EXIT; curl -fsSL https://github.com/iliZIRO/PasarGuard-subscription-template/archive/refs/heads/main.tar.gz | tar -xz -C "$d"; bash "$d/PasarGuard-subscription-template-main/deploy.sh" --lang fa'
```

### 🇬🇧 نصب نسخهٔ انگلیسی

```bash
bash -c 'set -e; d=$(mktemp -d); trap "rm -rf \"$d\"" EXIT; curl -fsSL https://github.com/iliZIRO/PasarGuard-subscription-template/archive/refs/heads/main.tar.gz | tar -xz -C "$d"; bash "$d/PasarGuard-subscription-template-main/deploy.sh" --lang en'
```

### 🇷🇺 نصب نسخهٔ روسی

```bash
bash -c 'set -e; d=$(mktemp -d); trap "rm -rf \"$d\"" EXIT; curl -fsSL https://github.com/iliZIRO/PasarGuard-subscription-template/archive/refs/heads/main.tar.gz | tar -xz -C "$d"; bash "$d/PasarGuard-subscription-template-main/deploy.sh" --lang ru'
```

### 🇨🇳 نصب نسخهٔ چینی

```bash
bash -c 'set -e; d=$(mktemp -d); trap "rm -rf \"$d\"" EXIT; curl -fsSL https://github.com/iliZIRO/PasarGuard-subscription-template/archive/refs/heads/main.tar.gz | tar -xz -C "$d"; bash "$d/PasarGuard-subscription-template-main/deploy.sh" --lang zh'
```

### پیش‌نیازها و نکات مهم

- دستور نصب باید روی سرور اصلی PasarGuard اجرا شود.
- دسترسی کاربر `root` الزامی است.
- ابزارهای `curl` و `tar` و همچنین Docker باید نصب باشند.
- دستور `pasarguard` باید در دسترس باشد.
- مسیر پیش‌فرض فایل تنظیمات پنل: `/opt/pasarguard/.env`
- مسیر پیش‌فرض قالب‌ها: `/var/lib/pasarguard/templates`

اگر نصب PasarGuard شما از مسیرهای سفارشی یا ساختار متفاوتی استفاده می‌کند، پیش از اجرا فایل `deploy.sh` را بررسی و متناسب با سرور خود تنظیم کنید.

### بازگشت به نسخهٔ قبلی (Rollback)

اسکریپت نصب نسخهٔ پشتیبان را در مسیر زیر ذخیره می‌کند:

`/root/ziro-backups`

برای بازگردانی نسخهٔ قبلی، مخزن را دریافت کنید و از داخل پوشهٔ پروژه، دستور زیر را با دسترسی root اجرا کنید:

```bash
bash deploy.sh --rollback
```

---

## 🧑‍💻 توسعه و اجرای پروژه

برای توسعهٔ پروژه به Node.js و نسخه‌ای سازگار از Bun مطابق فایل قفل وابستگی‌ها نیاز دارید. دستورات زیر را در مسیر اصلی پروژه اجرا کنید:

```bash
bun install --frozen-lockfile
bun run test
bun run lint
bun run build
```

فرآیند ساخت شامل بررسی TypeScript، ساخت نسخهٔ نهایی با Vite و اجرای اسکریپت `scripts/postbuild.py` است. برای مرحلهٔ پس از ساخت، Python 3 نیز باید نصب باشد.

## ⚙️ تنظیمات و حریم خصوصی

تنظیمات پیش‌فرض زمان ساخت در فایل `.env.example` قرار دارد. اطلاعات پشتیبانی، داده‌های اشتراک و اطلاعیه‌ها از طریق اتصال موجود پنل خوانده می‌شوند.

مرورگر بازدیدکننده برای دریافت اطلاعات نسخه‌ها با API عمومی گیت‌هاب و برای دریافت اطلاعات نسخه و تصویر برنامه‌های iOS با سرویس جست‌وجوی iTunes اپل ارتباط برقرار می‌کند.

## 🛠️ رفع مشکلات رایج

- اگر دریافت اطلاعات نسخه با خطا مواجه شود، آخرین لینک معتبر ذخیره‌شده نمایش داده می‌شود و امکان تلاش مجدد وجود دارد.
- اگر برای یک نسخه فایل نصب مستقیمی وجود نداشته باشد، لینک صفحهٔ رسمی انتشار همان برنامه نمایش داده می‌شود.
- اگر پس از نصب، صفحهٔ جدید نمایش داده نشد، تنظیمات قالب در پنل را بررسی کنید و مطابق مستندات رسمی PasarGuard پنل را راه‌اندازی مجدد یا بارگذاری کنید.

## 🤍 سازنده و قدردانی

این پروژه بازطراحی و توسعهٔ مستقل قالب اشتراک PasarGuard توسط **ZIRO** است. حقوق و اعتبار پروژهٔ اصلی متعلق به نویسندگان آن باقی می‌ماند.

**THE TEMPLE IS CRAFTED WITH 🤍 BY ZIRO**

تلگرام سازنده: [@ili_mizo](https://t.me/ili_mizo)

## 📄 مجوز و شرایط استفاده

این مخزن یک نسخهٔ تغییریافته از [PasarGuard/subscription-template](https://github.com/PasarGuard/subscription-template) است. طبق اعلام نگهدارندهٔ این نسخه، انتشار عمومی پروژهٔ تغییریافته با موافقت تیم پروژهٔ اصلی انجام می‌شود.

در مخزن اصلیِ بررسی‌شده، فایل مجوزی (LICENSE) وجود نداشت؛ بنابراین این مخزن نیز مجوز جدیدی برای پروژه تعریف یا ادعا نمی‌کند. اعلان‌ها و ارجاعات مربوط به پروژهٔ اصلی حفظ شده‌اند. برای اطلاع از شرایط دقیق استفادهٔ مجدد، تغییر و بازنشر، به نویسندگان پروژهٔ اصلی و هرگونه مجوزی که منتشر می‌کنند مراجعه کنید.
