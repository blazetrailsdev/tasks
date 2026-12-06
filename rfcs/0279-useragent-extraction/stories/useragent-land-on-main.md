---
title: "useragent: land the port on main at packages/useragent"
status: in-progress
updated: 2026-12-06
rfc: "0279-useragent-extraction"
cluster: useragent
packages: [useragent, parity, examples, scripts]
deps: []
deps-rfc: []
est-loc: 5400
priority: null
pr: trails#11195
claim: "2026-12-06T17:34:43Z"
assignee: "useragent-land-on-main"
blocked-by: null
closed-reason: null
---

## Context

The port exists only on branch `campfire-port-mega-997995` (trails#10888):
`examples/campfire/packages/useragent` (landed 995e3fbca6, moved by
6754562918): 1,151 lib lines, 4,056 test lines. Its supporting wiring on that
branch:

- `vendor/useragent/v0.16.11/` and its `vendor/sources.lock.json` entry
  (`:259` on the branch); `vendor/sources.ts` registration.
- `packages/parity/lib/api-compare/config.ts:187`: `APP_GEM_ROOTS.useragent =
"examples/campfire/packages/useragent"`.
- `packages/website/aliases.ts:65`: `["@blazetrails/useragent", "../useragent/lib/user-agent.ts"]`.
- `.github/workflows/ci.yml:1155` and `:1470` list
  `examples/campfire/packages/useragent`.
- `package.json` `repository.directory` / `homepage` point at
  `examples/campfire/packages/useragent`; `license: "MIT"`.

Upstream licence: `vendor/useragent/v0.16.11/LICENSE` ("Copyright (c) 2015
Garry Shutler", MIT).

`useragent-port` (RFC 0262) is deliberately not a `deps` edge, and RFC 0262
is not in `deps-rfc`. That story is done only when trails#10888 merges, and
this story exists so the package reaches main before then. It lifts from the
pinned commit above, which needs nothing from 0262 to be finished.

## Acceptance criteria

- [ ] `packages/useragent` on main with the `lib/` and `test/` content of
      `examples/campfire/packages/useragent`, and `vendor/useragent`, as of
      trails commit `675456291859845be1a6593b558eb74661db8fc1` (the last commit
      touching either on `campfire-port-mega-997995`, 2026-12-05). If the
      branch has since changed them, lift its head and say so in the PR body
      (no `dist`, `dist-test`, `node_modules`, `tsbuildinfo`), `package.json`
      `repository.directory` / `homepage` rewritten to `packages/useragent`.
- [ ] `vendor/useragent/v0.16.11` vendored with its `sources.lock.json` /
      `vendor/sources.ts` entries.
- [ ] parity maps `useragent` through the default `packages/<dir>` arm: the
      `useragent` row is gone from `APP_GEM_ROOTS`.
- [ ] every registration a new package needs: `pnpm-workspace.yaml` (if not
      globbed), `ci.yml` lanes at `packages/useragent`, the workspace guard
      fixture, tsconfig references, the website alias.
- [ ] `packages/useragent/LICENSE` holds the trails MIT notice followed by
      Garry Shutler's copyright and permission notice verbatim from upstream.
- [ ] the Campfire hand-off is a comment on trails#10888, linked from this
      story's PR body, stating that the branch deletes
      `examples/campfire/packages/useragent` and its CI/parity rows on its next
      rebase and depends on `@blazetrails/useragent` via `workspace:*`; no
      duplicate copy remains on either side.
- [ ] the package's tests pass; `pnpm parity:changed` is green for it.
