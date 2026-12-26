---
title: "Retire pnpm gate:pages: it compares trailmap against itself"
status: draft
updated: 2026-12-26
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm gate:pages` (`package.json:18`, `scripts/page-equivalence.ts`) compares trailmap's show pages with ringo's. ringo reads its index from trailmap's API since btwhooks `3409c5d` and its read model is deleted in `8cfc9cb`, so the gate compares trailmap against itself and can report EQUIVALENT without proving anything. trailmap#298 says so in the README ("The show-page gate") and in the script headers, but the command still exists and so does `--record`, which would overwrite the last independent recording with a circular one.

`pnpm gate:snapshot` (`scripts/gate-page-snapshot.ts`) replays that recording in CI and stays. The two scripts share `scripts/page-snapshot.ts` and `scripts/page-extract.ts`. The live gate also carries the `/rfcs` progress-bar comparison (`--self-test=bar`, README).

## Acceptance criteria

- [ ] `gate:pages` and its `--record` mode are removed, or `--record` refuses to run, so the fixtures `test/fixtures/ringo-show-pages*.ndjson` cannot be overwritten from a circular run.
- [ ] The progress-bar comparison is checked for the same circularity, and is either kept with a stated reason or removed too.
- [ ] `pnpm gate:snapshot` and its `--self-test` still pass, with the code they share kept.
- [ ] README, `.github/workflows/ci.yml` and the script headers no longer tell anyone to run a removed command.
