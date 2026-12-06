---
title: "Every package is enrolled in the naming-shape gate"
status: in-progress
updated: 2026-12-06
rfc: "0277-enrollment-true-up"
cluster: naming-shape
packages:
  - "parity"
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#11183
claim: "2026-12-06T04:09:30Z"
assignee: "enroll-naming-shape-all-packages"
blocked-by: null
closed-reason: null
---

## Context

`enrollment.namingShape` in `parity.config.ts` (read by `packages/parity/lib/api-compare/lint-naming-shape.ts:33`) lists 9 directories. The gate (`gate()`, `lint-naming-shape.ts:244-292`) holds each changed file's debt against the merge-base, so enrolling every package does not red existing debt. In the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`, measured at trails `9265476771`), enrolling all 75 `packages` entries left `pnpm parity:api:naming-shape` green.

Existing debt that the gate will hold from then on (`pnpm parity:api:naming-shape --list`): `snake` solid-queue 45, activestorage 7, actionmailbox 3, nokogiri 3, i18n 3, solid-cable 2; `invented` listen 22, pg 21, date 17, zeitwerk 14, libxml-ruby 6, mail 3, plus 1–2 in globalid, sqlite3, nokogiri, tzinfo, vite-assets, activejob, rackup, mysql2, rake, i18n; `ivarPublic` mini-magick 17, tzinfo 7, rake 4, marcel 3, jbuilder 3, actionmailer 2, solid-queue 2, actioncable 1, activestorage 1, thor 1; `jsProtocol` globalid 2, nokogiri 2, activestorage 1, vite-assets 1; `quotedPredicate` thor 1.

## Acceptance criteria

- `enrollment.namingShape` lists the directory of every `packages` entry in `parity.config.ts` (75 entries in 67 directories, the gate's `DIR_TO_PACKAGES` keys). Directories with no `packages` entry (`parity`, `website`, `trails-tsc`, …) are outside the gate's population.
- `pnpm parity:api:naming-shape` is green.
- The debt above is filed as RFC 0277 stories, one per dimension, with the `--list` rows in each body (most packages have no `<package>-surfaced-deviations` bucket).
