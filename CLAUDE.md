@AGENTS.md

# Token-saving rules (override the "read docs first" rule above)
- Do NOT read `node_modules/next/dist/docs/` up front. Open a single relevant guide only when using a Next.js API you are unsure about.
- Do NOT open `_archive/`, `docs/`, `social/`, `Data/`, `.next/` or the `src/lib/i18n/dictionary-ar*.ts` files unless the task is specifically about them. For Arabic strings, grep for the key and read only a small line range.
- Prefer grep + line-range reads over reading whole large files (`service-pages.ts`, `case-studies.ts`, `DeviceMockup.tsx`).
- When searching from the shell, exclude `.next` and `node_modules`.
