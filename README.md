# Xgo Local Model Vault

**Version:** v1000.0
**Suggested price:** A$20/month
**By:** Joel Garland / Xgo
**Status:** Status (30 Dec 2026): part of the Xgo catalogue on GitHub (ask-first, permission-only; only moelzy merges). Subscription-only via Xgo Premium A$20/month at the official Stripe checkout in this package — no one-off sale. Local upgrades batch for moelzy's approval before pushing.

A catalogue and backup checklist for local AI models you **legally downloaded**. Record each model's name, source, licence, size, location, and a hash *you* computed or copied from the source. Plan storage against your free disk space, work a 3-2-1 backup checklist, and keep licence-keeping reminders beside the catalogue.

## Run it

Open `index.html` in any modern browser. Single file, no build step, no server, no account. Works offline; entries and checklists are stored in that browser's `localStorage` on that device.

## Features

- **Model catalogue** — add/search/delete entries (name, source, licence, size GB, your hash, location, notes), persisted in localStorage.
- **Export / copy summary** — download a JSON copy you control, or copy a plain-text summary for your backup notes.
- **Storage planner** — catalogue total + extra sizes you enter vs. free disk space minus a keep-free reserve; totals, headroom, percent used, fits/tight/over verdict.
- **Backup checklist (3-2-1)** — 3 copies, 2 media, 1 off-site, plus licence files, catalogue export, your own hashes, and a tested restore.
- **Licence-keeping reminders** — keep the licence file with the model, record source/date, check permitted use, keep attribution, don't redistribute unless allowed, re-read on version change. Plus a live list of catalogue entries missing a licence or source.
- **Phone-first dark terminal UI** — left-hand scrolling icon rail, everything in line, every button works.

## Honest limits

- **No bundled model weights. No downloading models.** This app contains no weights and fetches nothing.
- **No network calls** — no fetch/XHR/beacons, no external fonts, scripts, or images.
- **No fake hashes** — hash fields hold only what you paste; the app never generates, computes, or verifies a hash.
- **No automatic backup, disk reading, or licence checking**, and reminders are not legal advice. The licence that came with each model is the authority.
- **localStorage is per-browser, per-device.** Clearing browser data clears the vault — export regularly and file the JSON with your backups.
- Sizes and free-space figures are whatever you type; check the actual files/disk before copying.

## Tests

```sh
node test.js
```

80+ checks covering the pure logic (storage maths, validation, search, licence gaps, checklist progress), required files, UI markers, and the no-network / no-weights / no-fake-hash rules.

## Licence

All Rights Reserved — see `LICENSE`. Copyright © Joel Garland / Xgo.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.



## Permission and merging

Ask first before using, copying or changing this package. Changes are pull-request only, need moelzy's approval, and only moelzy merges. All Rights Reserved — see LICENSE. This is an original Xgo demo/starter package with honest limits; it does not claim live services, real money handling or results it cannot prove. Buy/support via the Stripe link in the app where shown.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Files (17 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `index.html` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Local Model Vault uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: Preview package — not yet published to GitHub; details may change before release.
