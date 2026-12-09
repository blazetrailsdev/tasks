---
title: "Move the TypeScript pin from 7.1.1-rc to the 7.1 final release"
status: blocked
updated: 2026-12-09
rfc: "0125-typescript-7-ground-floor"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: "2026-12-09T14:38:11Z"
assignee: "bump-ts7-nightly-for-typescript-eslint-tsgo-backend"
blocked-by: "upstream: typescript 7.1 final is not on npm as of 2026-12-09 (dist-tags: latest 7.0.2, rc 7.1.1-rc, beta 7.1.0-beta; no 7.1.x release). typescript-eslint 8.75.0 peers typescript >=4.8.4 <6.1.0 and typedoc 0.28.20 peers <=6.0.x, so the typescript-6 alias stays too."
closed-reason: null
---

## Context

trails builds on the typescript `7.1.1-rc` dist-tag as an interim. It was moved off
the `7.1.0-dev.20260920.1` nightly, which renamed `typescript/unstable/*` to
`typescript/*`. The rc pins and its allowance are:

- `package.json` (root devDependency `typescript: 7.1.1-rc`)
- `packages/actionview/package.json`, `packages/activerecord/package.json` (devDependency)
- `packages/trailties/package.json` and `packages/activerecord-cli/package.json`:
  dependency `7.1.1-rc`. These stay dependencies, not peers: `trails new` writes
  `typescript: "^5.8.0"` (`packages/trailties/lib/generators/trails/app/templates/package.json.tt:37`),
  which cannot satisfy a 7.x peer (trails#10909, trails#11236 review)
- `pnpm-workspace.yaml` `patchedDependencies: typescript@7.1.1-rc` →
  `patches/typescript@7.1.1-rc.patch` (Bun FIFO transport in `dist/api/syncChannel.js`)
- `scripts/typescript-prerelease-pin.test.ts`: the `ALLOWED` set carries the one
  only-shrink row `"7.1.1-rc"` (an unused row fails the guard)
- `README.md` § Requirements (TypeScript 7.1 table) and `CLAUDE.md` § "Working in this
  repo" (compiler bullet) name `7.1.1-rc`
- `.pnpmfile.cjs` and the `typescript-6` alias: typescript-eslint peers `typescript <6.1.0`
  and typedoc peers `<=6.0.x`, so lint and typedoc stay on 6.0.

## Acceptance criteria

- When typescript 7.1.x is final on npm, every `7.1.1-rc` pin becomes `~7.1.x`
  (root, actionview, activerecord devDependencies; trailties, activerecord-cli dependencies), and the
  patch is rebased and renamed to the final version (or dropped if upstream ships Bun
  support).
- trailties and activerecord-cli keep typescript in `dependencies`. They move to a peer only once the
  generated app's own `typescript` (`package.json.tt:37`) is on 7.x.
- The `"7.1.1-rc"` row in `scripts/typescript-prerelease-pin.test.ts`'s `ALLOWED` is
  deleted, leaving the set empty, and the guard stays green.
- README and CLAUDE.md name the final pin.
- Re-check typescript-eslint's and typedoc's typescript peer ranges. If both accept 7, drop
  the `typescript-6` alias and the `.pnpmfile.cjs` peer move; otherwise record the ranges seen.
