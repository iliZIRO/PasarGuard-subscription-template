# قالب صفحه اشتراک PasarGuard — ساخته‌شده توسط ZIRO
# PasarGuard Subscription Template — Crafted by ZIRO

[فارسی](#فارسی) | [English](#english)

<a id="فارسی"></a>
## 🇮🇷 معرفی

این مخزن نسخه‌ای بازطراحی‌شده و توسعه‌یافته از پروژهٔ [PasarGuard/subscription-template](https://github.com/PasarGuard/subscription-template) است که توسط **ZIRO** نگهداری می‌شود. اعتبار پروژهٔ اصلی متعلق به نویسندگان آن است. این پروژه یک نسخهٔ مستقل و غیررسمی است و وابستگی، همکاری یا تأیید رسمی از سوی تیم PasarGuard ندارد.

**سازنده و توسعه‌دهنده:** ZIRO  
**تلگرام:** [@ili_mizo](https://t.me/ili_mizo)

### ✨ امکانات

- پشتیبانی از چهار زبان فارسی، انگلیسی، روسی و چینی
- پشتیبانی کامل از چیدمان راست‌چین (RTL) و چپ‌چین (LTR)
- پوستهٔ روشن و تاریک با طراحی واکنش‌گرا
- نمایش برنامه‌های موردنیاز برای اندروید، iOS و ویندوز
- دریافت اطلاعات نسخه‌ها از مخازن رسمی برنامه‌ها و فروشگاه رسمی App Store
- نمایش نسخه‌های پایدار گیت‌هاب و نادیده‌گرفتن نسخه‌های آزمایشی و پیش‌نویس‌ها
- ذخیرهٔ اطلاعات نسخه‌ها و حفظ آخرین اطلاعات معتبر هنگام اختلال در سرویس منبع
- انتخاب فایل دانلود متناسب با معماری x64 و ARM64 ویندوز، در صورت ارائهٔ فایل مربوطه

### 📱 برنامه‌های پشتیبانی‌شده

| سیستم‌عامل | برنامه | منبع رسمی |
| --- | --- | --- |
| Android | v2rayNG | https://github.com/2dust/v2rayNG |
| Android | Happ | https://github.com/Happ-proxy/happ-android |
| iOS | V2Box | https://apps.apple.com/app/id6446814690 |
| iOS | Happ | https://apps.apple.com/app/id6504287215 |
| Windows | v2RayTun | https://github.com/LXST-CODE/v2RayTun |
| Windows | Happ Desktop | https://github.com/Happ-proxy/happ-desktop |

### 🖼️ پیش‌نمایش

**نمای دسکتاپ**

<p align="center"><img src="screenshots/desktop-preview.webp" alt="پیش‌نمایش نسخه دسکتاپ" width="720"></p>

**نمای موبایل**

<p align="center"><img src="screenshots/mobile-preview.webp" alt="پیش‌نمایش نسخه موبایل" width="320"></p>

### 🚀 نصب روی سرور PasarGuard

این قالب برای نصب روی سروری طراحی شده است که نسخه‌ای سازگار از پنل PasarGuard روی آن اجرا می‌شود. دستور زبان موردنظر را با دسترسی **root** و مستقیماً روی سرور PasarGuard اجرا کنید.

#### 🇮🇷 نصب نسخهٔ فارسی

~~~bash
bash -c 'set -e; d=$(mktemp -d); trap "rm -rf \"$d\"" EXIT; curl -fsSL https://github.com/iliZIRO/PasarGuard-subscription-template/archive/refs/heads/main.tar.gz | tar -xz -C "$d"; bash "$d/PasarGuard-subscription-template-main/deploy.sh" --lang fa'
~~~

#### 🇬🇧 نصب نسخهٔ انگلیسی

~~~bash
bash -c 'set -e; d=$(mktemp -d); trap "rm -rf \"$d\"" EXIT; curl -fsSL https://github.com/iliZIRO/PasarGuard-subscription-template/archive/refs/heads/main.tar.gz | tar -xz -C "$d"; bash "$d/PasarGuard-subscription-template-main/deploy.sh" --lang en'
~~~

#### 🇷🇺 نصب نسخهٔ روسی

~~~bash
bash -c 'set -e; d=$(mktemp -d); trap "rm -rf \"$d\"" EXIT; curl -fsSL https://github.com/iliZIRO/PasarGuard-subscription-template/archive/refs/heads/main.tar.gz | tar -xz -C "$d"; bash "$d/PasarGuard-subscription-template-main/deploy.sh" --lang ru'
~~~

#### 🇨🇳 نصب نسخهٔ چینی

~~~bash
bash -c 'set -e; d=$(mktemp -d); trap "rm -rf \"$d\"" EXIT; curl -fsSL https://github.com/iliZIRO/PasarGuard-subscription-template/archive/refs/heads/main.tar.gz | tar -xz -C "$d"; bash "$d/PasarGuard-subscription-template-main/deploy.sh" --lang zh'
~~~

#### پیش‌نیازها و نکات مهم

- دستور نصب باید روی سرور اصلی PasarGuard اجرا شود و دسترسی کاربر **root** الزامی است.
- ابزارهای **curl** و **tar** و همچنین Docker باید نصب باشند.
- دستور **pasarguard** باید در دسترس باشد.
- مسیر پیش‌فرض فایل تنظیمات پنل: /opt/pasarguard/.env
- مسیر پیش‌فرض قالب‌ها: /var/lib/pasarguard/templates
- اگر نصب PasarGuard شما از مسیرهای سفارشی یا ساختار متفاوتی استفاده می‌کند، پیش از اجرا فایل deploy.sh را بررسی و متناسب با سرور خود تنظیم کنید.

#### بازگشت به نسخهٔ قبلی (Rollback)

نسخه‌های پشتیبان در مسیر /root/ziro-backups ذخیره می‌شوند. برای بازگردانی، مخزن را دریافت کنید و از داخل پوشهٔ پروژه با دسترسی root اجرا کنید:

~~~bash
bash deploy.sh --rollback
~~~

### 🧑‍💻 توسعه و اجرای پروژه

برای توسعه به Node.js، نسخه‌ای سازگار از Bun و Python 3 نیاز دارید. دستورات زیر را در مسیر اصلی پروژه اجرا کنید:

~~~bash
bun install --frozen-lockfile
bun run test
bun run lint
bun run build
~~~

فرآیند ساخت شامل بررسی TypeScript، ساخت نسخهٔ نهایی با Vite و اجرای اسکریپت scripts/postbuild.py است.

### ⚙️ تنظیمات و حریم خصوصی

تنظیمات پیش‌فرض زمان ساخت در فایل .env.example قرار دارد. اطلاعات پشتیبانی، داده‌های اشتراک و اطلاعیه‌ها از طریق اتصال موجود پنل خوانده می‌شوند.

مرورگر بازدیدکننده برای دریافت اطلاعات نسخه‌ها با API عمومی گیت‌هاب و برای دریافت اطلاعات نسخه و تصویر برنامه‌های iOS با سرویس جست‌وجوی iTunes اپل ارتباط برقرار می‌کند.

### 🛠️ رفع مشکلات رایج

- اگر دریافت اطلاعات نسخه با خطا مواجه شود، آخرین لینک معتبر ذخیره‌شده نمایش داده می‌شود و امکان تلاش مجدد وجود دارد.
- اگر برای یک نسخه فایل نصب مستقیمی وجود نداشته باشد، لینک صفحهٔ رسمی انتشار همان برنامه نمایش داده می‌شود.
- اگر پس از نصب، صفحهٔ جدید نمایش داده نشد، تنظیمات قالب در پنل را بررسی کنید و مطابق مستندات رسمی PasarGuard پنل را راه‌اندازی مجدد یا بارگذاری کنید.

### 🤍 سازنده و قدردانی

این پروژه بازطراحی و توسعهٔ مستقل قالب اشتراک PasarGuard توسط **ZIRO** است. حقوق و اعتبار پروژهٔ اصلی متعلق به نویسندگان آن باقی می‌ماند.

**THE TEMPLE IS CRAFTED WITH 🤍 BY ZIRO**

تلگرام سازنده: [@ili_mizo](https://t.me/ili_mizo)

### 📄 مجوز و شرایط استفاده

این مخزن نسخه‌ای تغییریافته از [PasarGuard/subscription-template](https://github.com/PasarGuard/subscription-template) است. طبق اعلام نگهدارندهٔ این نسخه، انتشار عمومی پروژهٔ تغییریافته با موافقت تیم پروژهٔ اصلی انجام می‌شود.

در مخزن اصلیِ بررسی‌شده، فایل مجوزی (LICENSE) وجود نداشت؛ بنابراین این مخزن نیز مجوز جدیدی برای پروژه تعریف یا ادعا نمی‌کند. اعلان‌ها و ارجاعات مربوط به پروژهٔ اصلی حفظ شده‌اند. برای اطلاع از شرایط دقیق استفادهٔ مجدد، تغییر و بازنشر، به نویسندگان پروژهٔ اصلی و هرگونه مجوزی که منتشر می‌کنند مراجعه کنید.

---

<a id="english"></a>
## 🇬🇧 English

This repository is an independently redesigned and enhanced version of [PasarGuard/subscription-template](https://github.com/PasarGuard/subscription-template), maintained by **ZIRO**. Credit for the original project remains with its authors. This is an unofficial community project and is not affiliated with, endorsed by, or officially connected to the PasarGuard team.

**Created and maintained by:** ZIRO  
**Telegram:** [@ili_mizo](https://t.me/ili_mizo)

### ✨ Features

- Four interface languages: Persian, English, Russian, and Chinese
- Full right-to-left (RTL) and left-to-right (LTR) layout support
- Responsive light and dark themes
- App recommendations for Android, iOS, and Windows
- Release information from official app repositories and the official App Store
- Stable GitHub releases only; prereleases and drafts are excluded
- Cached release metadata with the last known valid result retained during temporary upstream outages
- Windows download selection for x64 and ARM64 when matching assets are available

### 📱 Supported applications

| Platform | Application | Official source |
| --- | --- | --- |
| Android | v2rayNG | https://github.com/2dust/v2rayNG |
| Android | Happ | https://github.com/Happ-proxy/happ-android |
| iOS | V2Box | https://apps.apple.com/app/id6446814690 |
| iOS | Happ | https://apps.apple.com/app/id6504287215 |
| Windows | v2RayTun | https://github.com/LXST-CODE/v2RayTun |
| Windows | Happ Desktop | https://github.com/Happ-proxy/happ-desktop |

### 🖼️ Screenshots

**Desktop preview**

<p align="center"><img src="screenshots/desktop-preview.webp" alt="Desktop preview" width="720"></p>

**Mobile preview**

<p align="center"><img src="screenshots/mobile-preview.webp" alt="Mobile preview" width="320"></p>

### 🚀 Install on a PasarGuard server

This template is intended for a server running a compatible version of the PasarGuard panel. Run the command for your preferred language directly on your PasarGuard server as **root**.

#### 🇮🇷 Install the Persian version

~~~bash
bash -c 'set -e; d=$(mktemp -d); trap "rm -rf \"$d\"" EXIT; curl -fsSL https://github.com/iliZIRO/PasarGuard-subscription-template/archive/refs/heads/main.tar.gz | tar -xz -C "$d"; bash "$d/PasarGuard-subscription-template-main/deploy.sh" --lang fa'
~~~

#### 🇬🇧 Install the English version

~~~bash
bash -c 'set -e; d=$(mktemp -d); trap "rm -rf \"$d\"" EXIT; curl -fsSL https://github.com/iliZIRO/PasarGuard-subscription-template/archive/refs/heads/main.tar.gz | tar -xz -C "$d"; bash "$d/PasarGuard-subscription-template-main/deploy.sh" --lang en'
~~~

#### 🇷🇺 Install the Russian version

~~~bash
bash -c 'set -e; d=$(mktemp -d); trap "rm -rf \"$d\"" EXIT; curl -fsSL https://github.com/iliZIRO/PasarGuard-subscription-template/archive/refs/heads/main.tar.gz | tar -xz -C "$d"; bash "$d/PasarGuard-subscription-template-main/deploy.sh" --lang ru'
~~~

#### 🇨🇳 Install the Chinese version

~~~bash
bash -c 'set -e; d=$(mktemp -d); trap "rm -rf \"$d\"" EXIT; curl -fsSL https://github.com/iliZIRO/PasarGuard-subscription-template/archive/refs/heads/main.tar.gz | tar -xz -C "$d"; bash "$d/PasarGuard-subscription-template-main/deploy.sh" --lang zh'
~~~

#### Requirements and notes

- Run the installer on the PasarGuard host. Root access is required.
- **curl**, **tar**, and Docker must be installed.
- The **pasarguard** command must be available.
- Default panel environment file: /opt/pasarguard/.env
- Default templates directory: /var/lib/pasarguard/templates
- If your PasarGuard installation uses custom paths or a different layout, review and adjust deploy.sh before running it.

#### Rollback

Backups are stored in /root/ziro-backups. To restore the previous version, download the repository and run this command from the project directory as root:

~~~bash
bash deploy.sh --rollback
~~~

### 🧑‍💻 Development

Development requires Node.js, a compatible Bun version, and Python 3. Run these commands from the project root:

~~~bash
bun install --frozen-lockfile
bun run test
bun run lint
bun run build
~~~

The build process includes TypeScript checks, a production build with Vite, and the scripts/postbuild.py script.

### ⚙️ Configuration and privacy

Default build-time settings are provided in .env.example. Support details, subscription data, and announcements are read through the existing panel integration.

The visitor's browser communicates with the public GitHub API for release information and Apple's iTunes Search service for iOS app information and artwork.

### 🛠️ Troubleshooting

- If release information cannot be fetched, the last valid cached link is shown and a retry is available.
- If a release has no direct installer asset, the official release page is shown instead.
- If the new page does not appear after installation, check the panel's template settings and restart or reload the panel according to the official PasarGuard documentation.

### 🤍 Credits

This is an independent redesign and extension of the PasarGuard subscription template by **ZIRO**. All credit for the original project remains with its respective authors.

**THE TEMPLE IS CRAFTED WITH 🤍 BY ZIRO**

Creator's Telegram: [@ili_mizo](https://t.me/ili_mizo)

### 📄 License and usage

This repository is a modified version of [PasarGuard/subscription-template](https://github.com/PasarGuard/subscription-template). According to the maintainer of this fork, public release of the modified project is made with the original project's team's consent.

The reviewed upstream repository did not contain a LICENSE file. Therefore, this repository does not claim or introduce a new license. Original notices and attributions are retained. For exact terms covering reuse, modification, and redistribution, refer to the original authors and any license they publish.
