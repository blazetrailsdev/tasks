---
rfc: "0000-package-parity-true-up"
title: "Post-Rails-upgrade true-up: every package back to 100% parity"
status: draft
created: 2026-12-18
updated: 2026-12-18
owner: "@deanmarano"
packages:
  - "jwt"
  - "parity"
  - "actionmailer"
  - "actionpack"
  - "actiontext"
  - "actionview"
  - "activemodel"
  - "activerecord"
  - "activestorage"
  - "activesupport"
  - "addressable"
  - "chunky-png"
  - "connection-pool"
  - "dalli"
  - "devise"
  - "hashie"
  - "html-sanitizer"
  - "libxml-ruby"
  - "listen"
  - "nokogiri"
  - "omniauth"
  - "rack-session"
  - "redis"
  - "responders"
  - "solid-queue"
  - "trailties"
  - "tzinfo"
  - "ruby-compat"
clusters:
  - jwt-parity-true-up
  - gap-triage
---

# RFC — Post-Rails-upgrade true-up: every package back to 100% parity

## Summary

The Rails upgrade is done. On 2026-12-18, trailmap lists 26 Rails-counterpart
packages below 100% on `parity:api` or `parity:test`, plus ruby-compat.
This RFC makes sure that every one of them has open stories that, taken
together, close its whole gap. It does not port everything itself. Most gaps
already belong to a package RFC with open stories. What is missing is any
proof that those stories cover each gap.

## Motivation

Trailmap's Packages page on 2026-12-18 shows 157 open stories attributed to no
package. Open-story counts don't line up with gaps: activestorage has 22 open
stories and 5 missing tests, and jwt has 0 stories and 16 missing tests. Nobody
has checked, per package, that the open stories close the measured gap. The
gaps also range from 1 member (activemodel) to more than 1,000 tests (dalli,
tzinfo). No single RFC can hold all of that porting, so the work stays in each
package's own RFC.

`pnpm parity:test --cached` on trails `origin/main` `3d2c9df2a7` agrees
with trailmap. The parity tool itself warns that the API totals "are not a
trustworthy baseline", so each triage story measures again with `--missing`.

## Design

**One gap-triage story per package below 100%.** Each one:

1. measures again on a clean build (`--missing`, plus `--arity
--inheritance` for API),
2. maps every gap item to an open story,
3. files new stories of ≤ 500 LOC in the package RFC for anything uncovered,
   sends parity-tool artefacts to `0332-parity`, and marks impossible items
   `PERMANENT-SKIP`.

A triage story is done when every gap item is accounted for. The porting
itself then runs under the package RFCs, through the normal ready queue.

**jwt is already triaged in this RFC.** On `3d2c9df2a7` its 16-test gap
breaks down as follows:

| Ruby file                                | Gap        | Cause                                                                                                   | Story                                         |
| ---------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `jwt_spec.rb`                            | 10 miss    | Matcher artefact. The TS tests exist and pass (120/120). The looped `alg: #{alg}` contexts don't match. | parity-test-interpolated-alg-context-matching |
| `claims/not_before_spec.rb`              | 2 miss     | Non-numeric nbf decode context not ported                                                               | jwt-port-nbf-and-rsa-jwk-token-tests          |
| `token_spec.rb`                          | 3 skip     | RSA-JWK placeholders. The blocker `jwt-jwk-rsa-set-port` has landed.                                    | jwt-port-nbf-and-rsa-jwk-token-tests          |
| `token_spec.rb`, `encoded_token_spec.rb` | 1 + 1 skip | Already `PERMANENT-SKIP` (arity check)                                                                  | none                                          |

## Non-goals

- **Porting inside this RFC:** the porting stories go in each package's RFC,
  where cluster, deps and review context already live. jwt is the exception
  because it is small and has no open work.
- **trails-only packages without a parity %** (trails-tsc, website, …):
  there is no counterpart to measure against. ruby-compat is included
  because it does report a %.
- **omniauth-rails-csrf-protection:** its API is at 100% and there is no test data to measure against. The test-data gap is covered by its existing open story.
- **Raising est-loc limits:** large ports (dalli, redis, omniauth, tzinfo)
  get as many ≤ 500-LOC stories as they need.

## Alternatives considered

- **Port everything here:** that would duplicate the active package RFCs
  (0371 dalli, 0373 redis, 0391 omniauth, …) and their clusters.
- **Trust open-story counts:** the counts don't match the gaps (see
  Motivation).
- **Reopen RFC 0268 for jwt:** state sync re-closes RFCs.

## Rollout

1. Phase 1: jwt-port-nbf-and-rsa-jwk-token-tests and
   parity-test-interpolated-alg-context-matching, which are independent.
   Matcher fixes may also clear misses in other packages, so they land first
   where they can.
2. Phase 2: all `*-true-up-gap-triage` stories, which are independent and
   can run in parallel. Run them after phase 1, so that the parity-tool fix
   is reflected in their measurements.

## Verification

- After phase 2, every package in the table below has open stories (or
  `PERMANENT-SKIP`s) that account for 100% of its measured gap. Each
  triage PR records the mapping.
- jwt reaches 513/513 in trailmap, with permanent skips excluded.
- End state, outside this RFC's lifetime: trailmap shows every
  Rails-counterpart package at 100%.

## Open questions

None.

## Stories

| Story                                                                                                     | Package         | API gap | Test gap |
| --------------------------------------------------------------------------------------------------------- | --------------- | ------- | -------- |
| [jwt-port-nbf-and-rsa-jwk-token-tests](stories/jwt-port-nbf-and-rsa-jwk-token-tests.md)                   | jwt             | 0       | 5        |
| [parity-test-interpolated-alg-context-matching](stories/parity-test-interpolated-alg-context-matching.md) | parity          | —       | 10 (jwt) |
| [actionmailer-true-up-gap-triage](stories/actionmailer-true-up-gap-triage.md)                             | actionmailer    | 1       | 0        |
| [actionpack-true-up-gap-triage](stories/actionpack-true-up-gap-triage.md)                                 | actionpack      | 22      | 2        |
| [actiontext-true-up-gap-triage](stories/actiontext-true-up-gap-triage.md)                                 | actiontext      | 3       | 0        |
| [actionview-true-up-gap-triage](stories/actionview-true-up-gap-triage.md)                                 | actionview      | 3       | 0        |
| [activemodel-true-up-gap-triage](stories/activemodel-true-up-gap-triage.md)                               | activemodel     | 1       | 0        |
| [activerecord-true-up-gap-triage](stories/activerecord-true-up-gap-triage.md)                             | activerecord    | 21      | 6        |
| [activestorage-true-up-gap-triage](stories/activestorage-true-up-gap-triage.md)                           | activestorage   | 0       | 5        |
| [activesupport-true-up-gap-triage](stories/activesupport-true-up-gap-triage.md)                           | activesupport   | 5       | 86       |
| [addressable-true-up-gap-triage](stories/addressable-true-up-gap-triage.md)                               | addressable     | 5       | 33       |
| [chunky-png-true-up-gap-triage](stories/chunky-png-true-up-gap-triage.md)                                 | chunky-png      | 60      | 2        |
| [connection-pool-true-up-gap-triage](stories/connection-pool-true-up-gap-triage.md)                       | connection-pool | 2       | 1        |
| [dalli-true-up-gap-triage](stories/dalli-true-up-gap-triage.md)                                           | dalli           | 340     | 1060     |
| [devise-true-up-gap-triage](stories/devise-true-up-gap-triage.md)                                         | devise          | 24      | 40       |
| [hashie-true-up-gap-triage](stories/hashie-true-up-gap-triage.md)                                         | hashie          | 1       | 2        |
| [html-sanitizer-true-up-gap-triage](stories/html-sanitizer-true-up-gap-triage.md)                         | html-sanitizer  | 2       | 6        |
| [libxml-ruby-true-up-gap-triage](stories/libxml-ruby-true-up-gap-triage.md)                               | libxml-ruby     | 60      | 61       |
| [listen-true-up-gap-triage](stories/listen-true-up-gap-triage.md)                                         | listen          | 1       | 7        |
| [nokogiri-true-up-gap-triage](stories/nokogiri-true-up-gap-triage.md)                                     | nokogiri        | 39      | 95       |
| [omniauth-true-up-gap-triage](stories/omniauth-true-up-gap-triage.md)                                     | omniauth        | 229     | 448      |
| [rack-session-true-up-gap-triage](stories/rack-session-true-up-gap-triage.md)                             | rack-session    | 0       | 1        |
| [redis-true-up-gap-triage](stories/redis-true-up-gap-triage.md)                                           | redis           | 1038    | 778      |
| [responders-true-up-gap-triage](stories/responders-true-up-gap-triage.md)                                 | responders      | 4       | 0        |
| [solid-queue-true-up-gap-triage](stories/solid-queue-true-up-gap-triage.md)                               | solid-queue     | 0       | 9        |
| [trailties-true-up-gap-triage](stories/trailties-true-up-gap-triage.md)                                   | trailties       | 11      | 164      |
| [tzinfo-true-up-gap-triage](stories/tzinfo-true-up-gap-triage.md)                                         | tzinfo          | 113     | 1088     |
| [ruby-compat-true-up-gap-triage](stories/ruby-compat-true-up-gap-triage.md)                               | ruby-compat     | 14      | 483      |

## Changelog

- 2026-12-18: initial RFC (jwt only)
- 2026-12-18: widened to every package below 100%, using per-package
  gap-triage stories. The jwt stories now reflect review: the 10
  `jwt_spec` misses are a matcher artefact, `token_spec` has 3 portable
  skips, and the `encoded_token_spec` skip is already permanent.
