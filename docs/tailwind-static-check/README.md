# Static Tailwind CSS: before and after check (2026-12-07)

Screenshots of every page with the Tailwind Play CDN (before) and with the committed `css/tailwind.css` (after), taken headless in Chromium.

| Check | Pages | Result |
|---|---|---|
| Full-page screenshots, 390x844 and 1280x900, light and dark (20 per side) | index, privacy, terms, support, delete-account | 0 differing pixels in all 20 pairs (pixelmatch, threshold 0.1) |
| Computed style of every element (23 properties) in the same 20 runs | same | No change. index differs in 2 lines between before and after, and the same 2 lines differ between two before runs (animated elements) |
| Above-the-fold screenshots, 390x844 and 1280x800, light | same | Before and after files are byte-identical |

The PNGs in this folder are the above-the-fold set. Because before and after are byte-identical, one set stands for both.

Other checks on the after pages: no page errors, `iconify-icon` loads with its `integrity` attribute and registers, `window.tailwind` is gone, and the classes the pages add from script (`hidden`, `bg-gray-200`, `dark:bg-white/20`) are in the built file. The only failed request is the PostHog config 404, which happens before the change too.
