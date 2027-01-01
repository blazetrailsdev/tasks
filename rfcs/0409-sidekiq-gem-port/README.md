---
rfc: "0409-sidekiq-gem-port"
title: "@blazetrails/sidekiq: port Sidekiq 8.1.8 in its own LGPL repository"
status: closed
created: 2026-12-22
updated: 2027-01-01
owner: "@deanmarano"
packages:
  - sidekiq
  - "connection-pool"
  - "ruby-compat"
  - "date"
clusters:
  - sidekiq-setup
  - sidekiq-core
  - sidekiq-server
  - sidekiq-api
  - sidekiq-jobs
  - sidekiq-rails
  - sidekiq-web
  - sidekiq-closeout
related-rfcs:
  - "0169-activejob-package-port"
  - "0196-solid-stack"
  - "0136-trailmap"
  - "0332-parity"
priority: 3
---

# RFC 0409 — `@blazetrails/sidekiq`: port Sidekiq

## Summary

Port Sidekiq 8.1.8 (`https://github.com/sidekiq/sidekiq`, tag `v8.1.8`, SHA
`1b9e2c30c168a1733c748872fce813f0c7938d6d`) to TypeScript, including its Web UI
and Active Job adapter. The port lives in its own repository because Sidekiq is
LGPL-3.0 and trails is MIT.

**Gate.** Met. The `redis-client-gem-port` RFC is closed, and on 2026-12-26 the
operator moved this RFC to `active` with these rulings:

- The repository is `blazetrailsdev/sidekiq`, private and LGPL-3.0. The name and
  legal questions stay open until something is published.
- Everything in scope ships in one PR there, with no LOC ceiling.
- The `ringo-` and `trailmap-` stories and npm publishing are not part of it.

On 2026-12-30 the operator took npm publishing out of this RFC. It is
`sidekiq-publish-to-npm` in RFC 0444, and this RFC closes without it.

## Motivation

- Sidekiq is the usual Redis-backed job system for Rails apps. An app moving to
  trails can keep its Redis, and run Ruby and TypeScript workers side by side,
  only if the port reads and writes the same data.
- trails has Solid Queue as its default backend. RFC 0169 left the Sidekiq
  adapter out because its gem had no Node counterpart. This RFC supplies one.

## Design

### Repository and licence

- A new repository, by default `blazetrailsdev/sidekiq`, publishes
  `@blazetrails/sidekiq` under LGPL-3.0. Stories stay in this tracker, with PRs
  recorded as `sidekiq#N`.
- **No Sidekiq code enters the trails repository**, including vendored source
  and test fixtures.
- **No trails package depends on `@blazetrails/sidekiq`.** The dependency runs
  one way: Sidekiq installs trails packages from npm. The adapter defines itself
  on `ActiveJob::QueueAdapters` when imported, as Solid Queue's does.
- `sd_notify.rb` and the bundled Chart.js files are MIT licensed and keep their
  notices.
- Only the open-source gem is ported. Sidekiq Pro and Enterprise are
  commercial, and none of their code or documentation is used as a source.

### Workflow

The repository works as trails does, using the published `@blazetrails/parity`:

- **Local hooks:** pre-commit (lint-staged, `parity staged`), pre-push
  (`parity pre-push`), and lint of files rewritten by a merge or rebase.
- **CI:** preflight, typecheck, lint, tests, and the full parity stack, which
  uploads the artifact trailmap reads.
- **No parity tooling, hook logic or lint rule is copied from trails.** If one
  has to be, that is a gap in the parity package. General PR checks (merge
  conflicts, `Closes-story` citations, attribution) are not parity tooling, and
  this repository keeps its own copies.

The repository is also the test of parity outside the monorepo (operator,
2026-12-22), so what it teaches goes back into parity in three ways:

1. A parity bug is fixed in trails and released, never worked around here, as
   trailmap does for framework bugs. Its story goes in the `parity` backlog RFC,
   with a reproduction that contains no Sidekiq code.
2. `sidekiq-parity-setup-findings` comes before the first port story. It files
   what the setup found and waits for the fixes that affect this port's numbers.
3. `sidekiq-tracks-new-trails-releases` runs this repository's CI on every trails
   release, so a parity change that breaks other repositories is seen at once.

### trailmap and ringo

Both were read on 2026-12-22. PR references (`sidekiq#N`), cleanup and review
already work for any repository. These do not:

- **ringo sends every RFC it has no route for to trails.** If this RFC became
  active without a route, workers would commit LGPL code to the MIT repository.
  Every code story therefore depends on `ringo-routes-sidekiq-stories`, and
  `ringo-supports-a-second-gated-repository` makes ringo refuse instead.
- **ringo files every CI fixer in an RFC that routes to trails**, whichever
  repository is red.
- **trailmap's stats use the bare PR number as a key**, so syncing `sidekiq#12`
  would overwrite `trails#12`.

The four operator stories (`sidekiq-repo-and-license`, the two `ringo-` stories
and `trailmap-syncs-the-sidekiq-repository`) start as `blocked` so that no worker
picks them up. The other four
`trailmap-` stories are filed in RFC 0136, because ringo picks the repository by
RFC and that one routes to trailmap:
`trailmap-lists-the-sidekiq-repository`,
`trailmap-stats-tables-carry-a-repository`,
`trailmap-stats-sync-reads-several-repositories` and
`trailmap-package-pages-read-their-own-repository`.

### Size

Measured by parity 0.1.0-alpha0.19 on the finished port. The terminal UI, the
profiler and the CSV enumerator are unported and not counted.

| Measure                             | Upstream | Matched |
| ----------------------------------- | -------: | ------: |
| Library files                       |       51 |      51 |
| Methods                             |    1,051 |     990 |
| Superclasses                        |       41 |      41 |
| Test files                          |       49 |      49 |
| Tests to port                       |      729 |     729 |
| Tests that cannot apply (`it.skip`) |        6 |       6 |

The 61 unmatched methods are implemented. Parity does not see them because they
are added to a plain-object module by a loop, or declared on the including class
(`parity-api-credits-generated-members-of-a-plain-object-module`).

### Story order

Stories follow the gem's `require` graph. Upstream's tests do not: most check
their results through `Sidekiq::Queue` and the job sets, and some need the CLI.
Where a file's tests need code from a later story, the source story has focused
tests of its own, and the upstream file is ported in a named test story once its
dependencies exist. Every in-scope test file is named in exactly one story,
except `api_test.rb`, which is split across the three API stories.

### Concurrency

Sidekiq runs each processor in a thread. Here each is a ruby-compat `Thread`,
whose body is an async function, so a worker process runs many jobs at once
while they wait on I/O. Two behaviours differ from Ruby, and users need to know
both:

- **A job that computes without awaiting blocks the whole process.** Ruby
  switches threads during such a job; Node does not. The heartbeat stops, and
  after 60 seconds the process is treated as dead.
- **A forced shutdown reaches a job only at a point where ruby-compat checks for
  interrupts.** A job waiting on an ordinary promise is not interrupted. It is
  left unacknowledged and pushed back to its queue, as Ruby does with jobs that
  exceed the timeout, but its code may keep running until the process exits.

Jobs must already be safe to run twice in Ruby Sidekiq, so neither changes the
contract. `sidekiq-manager-and-launcher` documents and tests both.

### Data compatibility

Keys, job JSON, scores and Lua scripts match Ruby Sidekiq 8.1.8 exactly.
`sidekiq-ruby-interop` proves it by running both on one Redis in CI. Job classes
are stored by name, so a shared queue needs the same class names on both sides.

## Non-goals

The first three were left out by the operator on 2026-12-22.

- **Terminal UI (`kiq`):** needs ratatui_ruby, a native Rust binding.
- **Profiler:** needs vernier, a native Ruby profiler. The profiles page still
  lists profiles recorded by Ruby workers.
- **CSV enumerator:** needs Ruby's CSV library, which trails does not have.
- **Sidekiq Pro and Enterprise features:** commercial.
- **Redis Cluster:** upstream supports it only for Enterprise rate limiters.
- **Replacing Solid Queue as the `trails new` default.**

## Alternatives considered

- **An LGPL package inside the trails monorepo.** Simpler tooling, but the
  operator chose a separate repository on 2026-12-22 so the trails repository
  stays permissively licensed.
- **Wait for upstream permission to relicense.** Not needed to publish under
  the LGPL.
- **Start the port before its dependencies are ready.** Rejected by the operator
  on 2026-12-22.
- **Use an existing npm package.** A web search found `sidekiq-ts`, a
  third-party TypeScript implementation of Sidekiq listed as MIT. It was not
  evaluated. It could not go through parity against the Ruby source, and its
  licence basis is unclear if it was translated from Sidekiq.

## Rollout

1. **Gate:** the `redis-client-gem-port` RFC closes, and the open questions below
   are settled. Then this RFC moves to `active`.
2. **Setup:** `sidekiq-repo-and-license`,
   `ringo-supports-a-second-gated-repository`, `ringo-routes-sidekiq-stories`,
   `sidekiq-parity-config-hooks-and-lint`, `sidekiq-ci-workflow`,
   `sidekiq-parity-setup-findings`, `sidekiq-tracks-new-trails-releases`.
3. **Core:** `sidekiq-redis-connection-and-client-adapter`,
   `sidekiq-logger-ring-buffer-and-deploy`, `sidekiq-middleware`,
   `sidekiq-config-capsule-component`, `sidekiq-test-helper-and-config-tests`,
   `sidekiq-job-util`, `sidekiq-client`, `sidekiq-job`,
   `sidekiq-transactional-client`, `sidekiq-active-job-and-rails`.
4. **API:** `sidekiq-job-retry`, `sidekiq-metrics`,
   `sidekiq-api-stats-and-queues`, `sidekiq-api-sets`,
   `sidekiq-api-processes-and-work`, `sidekiq-monitor`.
5. **Tests that need the API:** `sidekiq-client-tests`, `sidekiq-job-tests`,
   `sidekiq-testing`.
6. **Server and iterable jobs:** `sidekiq-job-logger-and-exception-handling`,
   `sidekiq-scheduled`, `sidekiq-job-retry-tests`, `sidekiq-fetch-and-processor`,
   `sidekiq-manager-and-launcher`, `sidekiq-embedded-and-systemd`,
   `sidekiq-iterable-enumerators`, `sidekiq-iterable-job`, `sidekiq-cli`,
   `sidekiq-processor-and-middleware-tests`.
7. **Web UI:** `sidekiq-web-router-action-and-config`,
   `sidekiq-web-helpers-and-locales`, `sidekiq-web-views-and-assets`,
   `sidekiq-web-application`.
8. **Closeout:** `sidekiq-ruby-interop`,
   `trailmap-syncs-the-sidekiq-repository`, `sidekiq-parity-closeout-and-publish`.

The 43 stories are estimated at about 19,400 lines in total.

## Verification

- `parity:api` and `parity:test` read 100% outside the unported files.
- A commit, a push and a PR that break a gate are each refused, by the same gates
  as in trails.
- trailmap's `/packages/sidekiq` shows the numbers CI reports, and trails' stats
  rows are unchanged by the sync.
- Ruby Sidekiq 8.1.8 and the port process each other's jobs on one Redis in CI.
- A trails app with `queueAdapter = "sidekiq"` runs jobs under `npx sidekiq` and
  shows them in the Web UI.
- `git grep -i sidekiq` in the trails repository finds no ported code and no
  dependency.

## Open questions

The first two are settled before anything is published (operator, 2026-12-26).
Both were settled by the operator on 2027-01-01.

1. **Name and trademark.** Settled by the operator on 2027-01-01: the package is
   published as `@blazetrails/trailcrew`, and not under the name "Sidekiq". It is
   renamed before it is published, and described as "compatible with Sidekiq". The
   name was free on npm and RubyGems that day. The USPTO's own search is still to
   be checked. `sidekiq-package-is-renamed-trailcrew` (RFC 0444) does both, and
   `sidekiq-publish-to-npm` renames the repository. The operator put the rename on
   hold the same day, so publishing waits for it.
2. **Legal review of the LGPL split.** Settled by the operator on 2027-01-01: the
   two rules above, no Sidekiq code in trails and a one-way dependency, are
   accepted without a lawyer's review, and so is the SPDX identifier
   `LGPL-3.0-only`. They are still an engineering reading and not legal advice.
   How the LGPL's linking terms apply to JavaScript is not settled, so trailmap's
   image stays private. Ask a lawyer before that image is made public, or before
   selling anything that contains the package.
3. **systemd notifications.** Settled: the port runs the `systemd-notify` program,
   because Node cannot write to a Unix datagram socket. The unit file must set
   `NotifyAccess=all`.

## Changelog

- 2026-12-22: initial RFC, with the operator's rulings on the repository, scope
  and gate.
- 2026-12-22: added the workflow, parity feedback, and trailmap and ringo stories.
- 2026-12-26: moved to `active` with the operator's rulings, and measured counts.
- 2026-12-30: moved npm publishing to RFC 0444.
- 2027-01-01: the operator chose the name Trailcrew for publishing, and accepted the
  licence split without a lawyer's review.
