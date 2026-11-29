---
title: "trailmap story-json test typechecks and CI typechecks tests"
status: ready
updated: 2026-11-29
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

## Context

`npx tsc --noEmit -p .` in trailmap (main as of trailmap#217) reports TS2740/TS2345 at `test/serializers/story-json.test.ts:98,107,160`: `Story` is missing `title`, `updated_on`, `pr`, `claim_at` and 9 more properties of `SerializedStory`. CI stays green, so test files are not typechecked by any gate.

## Acceptance criteria

- The test passes `SerializedStory`-shaped values (or the serializer's parameter type accepts `Story`), and `tsc --noEmit` is clean.
- Test files are covered by a typecheck step in CI.
