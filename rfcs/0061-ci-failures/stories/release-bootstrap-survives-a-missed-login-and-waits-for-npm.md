---
title: "release:bootstrap survives a missed npm login, and rc publish waits for npm's listing"
status: done
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11789
claim: "2026-12-24T02:42:07Z"
assignee: "ar-i18n-test-leaks-replaced-backend"
blocked-by: null
closed-reason: null
---

## Context

**Repo:** trails. Seen releasing v0.1.0-alpha0.17 on 2026-12-22 (times UTC).

- `scripts/release/bootstrap-packages.sh:52` runs `npm login --auth-type=web` once. The publishes go through `with_approval` (`:54`), which asks a second time when npm's link expires, but the login does not. The link issued at 18:47:54 expired unapproved at 18:52:57 and ended the run.
- That failure prints no `::release-error`, so trailmap's run page showed "exit 1", and the log ended on npm's own "Exit handler never called!". Nothing said that a login link had expired.
- The login is asked for first, then `pnpm install` and `pnpm build` (`:78`) run, then the first publish asks for an approval. The operator is needed twice, with a build between.
- The script exits as soon as the Trusted Publishers are set, while npm's package listing still answers 404. On this release the listing took about 5 minutes (published 21:19:04, listed 21:24:18). `release.yml:156` ("Every package is bootstrapped") reads that listing with one `npm view` and no retry, so the rc publish of trails#11720 failed at 19:06:35 for three packages bootstrapped minutes earlier. `docs/releasing.md:150` already describes the lag.

`release-bootstrap-check-skips-tags` covers running that check on tags; this story covers the check failing on a package that does exist.

## Acceptance criteria

- An expired login link is asked for once more, as `with_approval` does for a publish.
- If the second link expires too, the script prints a `::release-error` line that says the npm login expired unapproved.
- The install and build finish before the operator is asked for anything, so the login and the approvals come one after another.
- A package published by the bootstrap does not fail "Every package is bootstrapped" because npm has not listed it yet: the check retries, or asks `https://registry.npmjs.org/<pkg>/<version>`, or the bootstrap waits for the listing, with a limit and a message naming the packages still missing.
- A package that is really not on npm still fails the check, by name.
