---
title: "The package, its commands and its Web UI are named Trailcrew"
status: draft
updated: 2027-01-01
rfc: "0444-sidekiq"
cluster: null
packages: ["sidekiq"]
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

**Repo:** sidekiq.

**On hold (operator, 2027-01-01).** Do not start this until the operator lifts the hold. RFC 0488 does not wait for it: trailmap installs the package as `@blazetrails/sidekiq`.

## Context

The operator ruled on 2027-01-01 that the port is published as `@blazetrails/trailcrew` (RFC 0409, open question 1). If trailmap has installed the package by then (RFC 0488), its dependency, imports and `Procfile` change too, in a PR there. Line numbers are `212b277`.

- `package.json` names the package `@blazetrails/sidekiq` and the commands `sidekiq` and `sidekiqmon`. There is also `bin/sidekiqload.js`, which is not a published command.
- The package name is also in `README.md`, `NOTICE`, `dx-tests/`, `test/interop/boot.ts` and the job generator's template (`lib/generators/sidekiq/templates/job.ts.tt`).
- The command's help says `sidekiq [options]` (`lib/sidekiq/cli.ts:449`). The Web UI's footer shows `productVersion()` (`lib/sidekiq/web/helpers.ts:556`), and `web/assets/images` holds Sidekiq's logo and icons.

What keeps Sidekiq's name:

- The Redis keys, and the Ruby class names stored in jobs. Sharing queues with Ruby Sidekiq depends on them.
- The Active Job adapter's name, `sidekiq`, which an app's config shares with its Rails twin.
- The file paths under `lib/sidekiq/`, which the parity comparison pairs with the gem's.
- The licence files, the copyright notices and the NOTICE's credit.
- The repository. Stories refer to its PRs as `sidekiq#N`, and trailmap names it in `config/fleet.ts:58` and `rails/lib/fleet.rb:47`. `sidekiq-publish-to-npm` renames it.

## Acceptance criteria

- [ ] First, the USPTO's own search is checked for "Trailcrew" and "Trail Crew" in software, and the result is in the PR. If there is a conflict, or the search cannot be reached, stop and ask the operator.
- [ ] The package is `@blazetrails/trailcrew`, and its commands are `trailcrew` and `trailcrewmon`. `pnpm pack` in a clean clone makes `blazetrails-trailcrew-<version>.tgz`.
- [ ] The command's help, the Web UI's title and footer, and its logo and icons use Trailcrew. None of Sidekiq's logos is in the tarball.
- [ ] The README describes the package as compatible with Sidekiq, and says it is not made, reviewed or endorsed by Contributed Systems. The NOTICE says which of Sidekiq's files were changed or replaced.
- [ ] `scripts/check-licence.sh` passes, and the licence texts and copyright lines are unchanged.
- [ ] `pnpm test:interop` passes, so Ruby Sidekiq 8.1.8 and the renamed package still run each other's jobs. The parity comparison's numbers do not fall. Each test that now differs from the gem's over the name is listed in the PR.
- [ ] The PR lists the public code names that still say `Sidekiq`, such as `Sidekiq.configureServer`. The operator rules on them before publishing, and this PR does not change them.
- [ ] `"private": true` stays.
