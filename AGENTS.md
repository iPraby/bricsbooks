<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Bricsbooks Token-Saving Lookup Protocol

1. **Read `MASTER_INDEX.md` first** before exploring or editing `src/` — it maps every feature, exported symbol, `BricsContext` action, module tab, deployment stage, and project rule with exact line ranges.
2. **Use targeted line-slice reads** (`StartLine` / `EndLine` from `MASTER_INDEX.md`) instead of reading entire large files (`BricsContext.tsx`, `SocialLiveModule.tsx`, etc.).
3. **Never scan generated/vendor directories**: ignore `node_modules/`, `.next/`, and `out/`.
4. **Check `CHANGELOG.md`** for milestone/commit history instead of running verbose `git log` diffs.
5. **Keep the index fresh**: run `npm run index` after adding, moving, or refactoring files/functions, and always follow Stage 2 checks before deploying.

