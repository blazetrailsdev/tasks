---
title: "release banner: count 2FA approvals, not every npm link"
status: draft
updated: 2026-12-18
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap.

## Context

The run page's npm banner (`app/models/release.ts` `npmPrompt`, trailmap#280) says "Approval N of this step", where N is the number of distinct npm links the step has printed (`nth: new Set(prompts.map((p) => p.link)).size`). The npm login link (`/login/cli/`) is counted along with the 2FA links (`/auth/cli/`). On alpha0.14's log, the first 2FA approval after the login reads "Approval 2", and after one expiry it reads "Approval 3". The operator was asked to log in once and approve once, so neither number matches what the banner means.

## Acceptance criteria

- The count separates logins from 2FA approvals. A 2FA link re-issued after an expiry is the same approval, already announced as "the previous link expired, this is a new one", not a new one.
- `test/models/release.test.ts` covers the alpha0.14 log: the login, then "2FA approval 1", and after an expiry still approval 1, marked replaced.
