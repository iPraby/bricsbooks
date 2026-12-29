---
trigger: always_on
description: Always read MASTER_INDEX.md first to minimize token usage, follow project/deploy rules, and log work in the Token Usage Ledger.
---

# Bricsbooks Master Index Rule

1. **Read `MASTER_INDEX.md` first** in every new session before scanning or editing `src/`.
2. **Use targeted line-slice reads** (`StartLine` / `EndLine` from `MASTER_INDEX.md`) instead of reading whole files; ignore `node_modules/`, `.next/`, and `out/`.
3. **Follow Section 1 (Hard Rules)** and **Section 4 (4-Stage Deployment)** in `MASTER_INDEX.md`; check `CHANGELOG.md` for release history.
4. **Keep the index current**: run `npm run index` after code changes and append a row to **Section 6: Work & Token Usage Ledger** in `MASTER_INDEX.md`.
