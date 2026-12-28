# Xgo Local Model Vault

**Version:** v1000.0
**Suggested price:** US$19
**By:** Joel Garland / Xgo
**Status:** Local only — not published to GitHub or Gumroad.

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
