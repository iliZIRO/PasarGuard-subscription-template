# PasarGuard subscription-template — by ZIRO

A community modification of [PasarGuard/subscription-template](https://github.com/PasarGuard/subscription-template), redesigned and maintained by **ZIRO**. Original project credit remains with its respective authors. This is an independent, unofficial project and is not affiliated with or endorsed by PasarGuard.

Creator: **ZIRO** · Telegram: [@ili_mizo](https://t.me/ili_mizo)

## Overview

- Persian, English, Russian, and Chinese interfaces; RTL/LTR support.
- Dark and light themes with responsive layouts.
- Application cards for Android, iOS, and Windows.
- Release metadata is retrieved from the listed upstream project or official App Store listing at runtime.
- Stable GitHub releases are preferred; drafts and prereleases are excluded.
- Release metadata is cached locally, with the last valid result retained when an upstream request fails.
- Windows download selection supports x64 and ARM64 when the upstream release provides matching assets.

## Applications and official sources

| Platform | Application | Source |
| --- | --- | --- |
| Android | v2rayNG | https://github.com/2dust/v2rayNG |
| Android | Happ | https://github.com/Happ-proxy/happ-android |
| iOS | V2Box | https://apps.apple.com/app/id6446814690 |
| iOS | Happ | https://apps.apple.com/app/id6504287215 |
| Windows | v2RayTun | https://github.com/LXST-CODE/v2RayTun |
| Windows | Happ Desktop | https://github.com/Happ-proxy/happ-desktop |

## Installation

This template is intended to be deployed on the server running a compatible PasarGuard panel.

### Quick install (one line)

Run this command as **root on your PasarGuard server**:

```bash
bash -c 'set -e; d=$(mktemp -d); trap "rm -rf \"$d\"" EXIT; curl -fsSL https://github.com/iliZIRO/PasarGuard-subscription-template/archive/refs/heads/main.tar.gz | tar -xz -C "$d"; bash "$d/PasarGuard-subscription-template-main/deploy.sh"'
```

The installer downloads the latest `main` branch, builds the template, backs up the existing subscription page and panel environment file, installs the new page, and restarts PasarGuard. In an interactive terminal, it asks you to select the language; in a non-interactive run, Persian (`fa`) is used by default.

To install in English without the language prompt, use:

```bash
bash -c 'set -e; d=$(mktemp -d); trap "rm -rf \"$d\"" EXIT; curl -fsSL https://github.com/iliZIRO/PasarGuard-subscription-template/archive/refs/heads/main.tar.gz | tar -xz -C "$d"; bash "$d/PasarGuard-subscription-template-main/deploy.sh" --lang en'
```

**Requirements:** Run this on the actual PasarGuard host as root. The default installer expects `curl`, `tar`, Docker, the `pasarguard` command, and the panel environment file at `/opt/pasarguard/.env`. It uses the default template directory `/var/lib/pasarguard/templates`; if your PasarGuard installation uses custom paths or a different deployment layout, review and adjust `deploy.sh` before running it.

The installer creates a backup under `/root/ziro-backups`. To roll back, download the repository and run `bash deploy.sh --rollback` from its directory as root.

### Manual installation

Review `deploy.sh` and the panel's current template integration instructions before deploying manually. Do not use the upstream repository URL as the clone URL for this modified copy.

Supported language codes: `fa`, `en`, `ru`, `zh`.

## Development

Requires Node.js and Bun compatible with the lockfile. From the project root:

```bash
bun install --frozen-lockfile
bun run test
bun run lint
bun run build
```

The build runs TypeScript project checks, Vite production bundling, and `scripts/postbuild.py`. Python 3 is required for the post-build step.

## Configuration and privacy

See `.env.example` for supported build-time defaults. Panel-provided support details, subscription data, and announcements are read through the existing panel integration. The visitor's browser contacts GitHub's public API/raw-content endpoints for release metadata and Apple's iTunes lookup service for App Store version/artwork metadata.

## Troubleshooting

- If a release lookup fails, the card retains its last valid cached link and offers a retry.
- If no release asset is available, the card links to the corresponding official release page.
- If the page does not update after deployment, verify the panel's template configuration and restart/reload the panel according to its official documentation.

## Attribution and licensing

This repository is a community modification of [PasarGuard/subscription-template](https://github.com/PasarGuard/subscription-template). The maintainer of this modification reports that the upstream maintainers have confirmed that public publication of the modified project is acceptable. The inspected upstream repository did not include a license file, and this project does not claim or introduce a new license. Original project notices and attribution are retained. For licensing terms covering reuse, modification, and redistribution, refer to the upstream maintainers and any license they may publish.
