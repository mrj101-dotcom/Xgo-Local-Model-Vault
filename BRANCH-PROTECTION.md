# Branch protection — Xgo Local Model Vault

Recommended settings for `main` when/if this project is ever published
(it is local only for now — do not publish without moelzy's say-so):

- Require a pull request before merging; no direct pushes to `main`.
- Require at least **one approval from moelzy** (code owner review).
- **moelzy merges** — dismiss stale approvals on new commits.
- Require `node test.js` to pass before merge.
- Block force pushes and branch deletion on `main`.
- No bypass for administrators except moelzy in an emergency.
