# Static Tailwind CSS: before and after check (2026-12-07)

Screenshots of every page with the Tailwind Play CDN (before) and with the committed `css/tailwind.css` (after), taken headless in Chromium.

| Check | Pages | Result |
|---|---|---|
| Full-page screenshots, 390x844 and 1280x900, light and dark (20 per side) | index, privacy, terms, support, delete-account | 0 differing pixels in all 20 pairs (pixelmatch, threshold 0.1) |
| Computed style of every element (23 properties, first paint only) in the same 20 runs | same | No change. index differs in 2 lines between before and after, and the same 2 lines differ between two before runs (animated elements) |
| Above-the-fold screenshots, 390x844 and 1280x800, light | same | Before and after files are byte-identical |

The PNGs in this folder are the above-the-fold set. Because before and after are byte-identical, one set stands for both.

These runs cover the first paint. Hover, focus and open states (menu, accordions) were not captured; their classes are all literal strings in the pages, so the build includes them.

Other checks on the after pages: no page errors, the self-hosted `js/iconify-icon.min.js` loads and registers `iconify-icon`, `window.tailwind` is gone, and the classes the pages add from script (`hidden`, `bg-gray-200`, `dark:bg-white/20`) are in the built file. The only failed request is the PostHog config 404, which happens before the change too.

## iconify

`js/iconify-icon.min.js` is the `dist/iconify-icon.min.js` file from the npm package `iconify-icon@1.0.7` (tarball integrity `sha512-MxaO3Jhf3f5ymPWGHR9x74f90TNKcq1D+B2iGucGhVtqAgbC9EtM06kKiTGH2CKELNnexckwhrA3/+OpT4HKFw==`), unchanged. It is self-hosted rather than loaded from code.iconify.design with SRI because that CDN rebuilt its 1.0.7 file on 2026-11-30 (its bytes no longer match the npm release), so a pinned hash there could stop matching at any time and block every icon. The component still fetches icon data from the Iconify API at runtime, as before.
