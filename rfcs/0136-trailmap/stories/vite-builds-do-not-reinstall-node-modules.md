---
title: "Asset builds must not reinstall node_modules when two pnpm majors are installed"
status: draft
updated: 2026-12-26
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

On the box, a trailmap asset build can reinstall `node_modules` while other commands are using it. Seen on 2026-12-26 during trailmap#298: gates and tests run side by side failed with `ERR_MODULE_NOT_FOUND`, `Cannot find module .../vitest/suppress-warnings.cjs` and `tsx: not found`.

Two pnpm majors are on the path. `~/.asdf/shims/pnpm` is 10.27.0; `~/.asdf/installs/nodejs/26.13.0/bin/pnpm` is 12.3.4, and `node_modules/.modules.yaml` recorded 12.3.4. `@blazetrails/vite-assets` runs vite as `pnpm exec vite` (`dist/runner.js`, `viteExecutable`), so the tests and gates start a pnpm of their own. After an install by 10.27.0, `node_modules` was rewritten mid-run and `.modules.yaml` said 12.3.4 again. That the inner `pnpm exec` did the reinstall is inferred from this, not traced. With the 12.3.4 directory first on `PATH` for the install and every command, `node_modules` stayed untouched and everything passed.

`viteExecutable` returns `config.viteBinPath` when that file exists, before it considers a package manager, so trailmap can skip pnpm here with a setting. trailmap has no `packageManager` key on purpose (`.github/workflows/ci.yml`, the comment on `pnpm/action-setup`).

## Acceptance criteria

- [ ] An asset build runs `node_modules/.bin/vite` directly (`viteBinPath` in `config/vite.json`), or the story records why that setting does not work.
- [ ] After `pnpm install` with either pnpm, `pnpm exec vitest run` on one controller test leaves the mtime of `node_modules/.modules.yaml` unchanged.
- [ ] README says which pnpm to use on the box if mixing the two still reinstalls.
