---
title: "cron-tests-pass-in-a-host-zone-with-dst"
status: draft
updated: 2026-12-29
rfc: "0312-fugit"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Four tests in `packages/fugit/test/cron.test.ts` (`:665`, `:1502`, `:1528`, `:1555`) fail on a host in US Eastern time
and pass with `TZ=UTC`. They failed the same way on trails main at d2522f26fa. CI runs in UTC, so it does not see them.

The port is not at fault. `EoTime#rday` (`vendor/et-orbi/v1.4.0/lib/et-orbi/time.rb:362-367`) divides elapsed seconds
by a day and floors, so noon to noon across a DST change is an hour short. Ruby has the same result: with
`EtOrbi.parse("2025-09-30 00:20:00")`, `rday` is 2465 under `TZ=UTC` and 2464 under `TZ=America/New_York`.
The gem's own expectations (`vendor/fugit/v1.12.1/spec/cron_spec.rb:1827`, `:1857`) hold only in a zone without DST.

## Acceptance criteria

- [ ] `packages/fugit/test/cron.test.ts` passes with the host's `TZ` set to `America/New_York`, `Europe/London` and `UTC`.
- [ ] The zone is pinned in the test setup. `EoTime#rday` and the ported expectations do not change.
- [ ] Tests that set their own zone (`spec_helper.rb`'s `in_zone`) still do.
