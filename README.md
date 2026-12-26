# NZ Rental Bond & Increase (`nz-rental-bond`)

**Live App**: https://peterkuo.github.io/nz-rental-bond/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable calculator for residential tenants and landlords in New Zealand (`NZ` region only). Verifies legal caps for move-in bonds and rent in advance, plus 12-month rent increase intervals and 60-day written notice dates under the New Zealand Residential Tenancies Act (RTA).

> **Disclaimer**: For local estimation reference only — not official legal, tenancy, or financial advice. Calculations reflect 2025–2026 New Zealand Residential Tenancies Act rules and Tenancy Services (MBIE, `tenancy.govt.nz`) guidelines.

## Features

- **Bond & Move-In Cap Audit**: Calculates legal maximums for general bond (**4 weeks' rent**, RTA s 18), rent in advance (**2 weeks' rent**, RTA s 23), and optional **pet bond** (**up to 2 weeks' rent**, effective 1 Dec 2025, RTA s 18A; disability assist dogs exempt). Audits landlord quotes for compliance or exact overage.
- **Rent Increase 12-Month & 60-Day Notice Calculator**: Combines the **12-month frequency rule** (RTA s 24) and **60-day written notice** (or **28 days** for boarding houses) starting the day after deemed service under **RTA s 136** (in person / email ≤ 5 PM = same day; email > 5 PM = +1 working day; letterbox/door = +2 working days; NZ Post = +4 working days). Also computes proportional **max bond top-up** when weekly rent increases.
- **100% Local & Offline**: All inputs and preferences stay in browser `localStorage` on your device. Zero input tracking, zero runtime CDN dependencies.
- **Language**: Supports English (`en`) UI per `(A)`-class region-specific rules (`NZ`).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/nz-rental-bond/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
