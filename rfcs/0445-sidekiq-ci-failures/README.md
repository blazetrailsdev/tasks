---
rfc: "0445-sidekiq-ci-failures"
title: "Sidekiq CI Failures"
status: active
created: 2026-12-26
updated: 2026-12-26
owner: "@deanmarano"
packages:
  - "sidekiq"
clusters: []
related-rfcs:
  - "0061-ci-failures"
  - "0409-sidekiq-gem-port"
  - "0444-sidekiq"
priority: 0
---

# RFC 0445 — Sidekiq CI Failures

## Summary

The standing intake for CI failures on the `main` branch of `blazetrailsdev/sidekiq`. When that `main` goes red, ringo files a fixer story here, one at a time, as it does in RFC 0061 for trails.

## Motivation

ringo picks the repository a story is implemented in from the story's RFC. RFC 0061 routes to trails. Sidekiq is LGPL-3.0 and trails is MIT, so Sidekiq code must never be written there (RFC 0409, "Repository and licence"). ringo therefore refuses to file a Sidekiq fixer in RFC 0061, and until Sidekiq has an RFC of its own a red `main` there gets no fixer.

## Design

- **Filing.** ringo's `CI_FAILURES_RFCS` maps `blazetrailsdev/sidekiq` to this RFC, `STORY_REPOS` routes 0445 to that repository, and `CI_FIXER_REPOS` lists the repository next to trails. If the first two disagree, ringo files no fixer.
- **Priority.** 0, as for RFC 0061, so a red `main` is fixed before other work.
- **Staying active.** Fixer stories need an `active` RFC, and an `active` RFC closes itself when its last story lands. The `NEVER_AUTO_CLOSE` lists in tasks (`src/rfc-close.ts`) and trailmap name only RFC 0061. `keepalive-sidekiq-ci-failures-do-not-close` stays `draft` for good, so this RFC always has an open story.

## Non-goals

- **Other Sidekiq work:** it goes in RFC 0409, or in the backlog, RFC 0444.
- **Red pull requests:** the worker on the pull request fixes them.
- **A trails or parity bug that turns Sidekiq red:** it is fixed in trails, under that package's backlog RFC. The fixer story here links to it.

## Alternatives considered

- **File them in RFC 0061:** an RFC routes to one repository, and 0061 routes to trails.
- **File them in RFC 0444:** a `backlog` RFC never feeds the ready queue, so no worker would pick a fixer up.
- **Add this RFC to `NEVER_AUTO_CLOSE`:** that needs a change in both tasks and trailmap for each new intake. The keep-alive story works in both today, and RFC 0061 has one too.

## Rollout

1. This RFC merges with its keep-alive story.
2. The operator sets the three variables above, under `ringo-routes-sidekiq-stories` (RFC 0409).

## Verification

- The first red `main` in the Sidekiq repository files one story here, and its worker's worktree is in that repository.
- After that story lands, this RFC is still `active`.
- No Sidekiq fixer story is ever filed in RFC 0061.

## Open questions

None.

## Changelog

- 2026-12-26: initial RFC.
