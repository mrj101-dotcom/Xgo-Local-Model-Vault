# Contributing to Xgo Local Model Vault

Thanks for your interest. This is a Joel Garland / Xgo project with an
ask-first rule.

## Ask first

- **Nobody codes on this project without asking first.** Open an issue (or
  contact moelzy) describing what you want to change and wait for a yes
  before writing code.
- Unsolicited pull requests may be closed without review.

## Pull requests only

- All changes land by **pull request** — never push directly to `main`.
- At least **one approval from moelzy** is required.
- **moelzy merges** every pull request himself. Contributors never merge
  their own work.

## Ground rules for any approved change

- Keep it a single-file `index.html`, offline-first, no network calls.
- No bundled model weights, no model downloading, no generated/fake hashes.
- Honest limits stay labelled in the UI and README.
- Run `node test.js` — all checks must pass — and add checks for new logic.
- Version stays in line across the app, README, and tests.
