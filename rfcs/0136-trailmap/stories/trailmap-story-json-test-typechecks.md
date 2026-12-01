---
title: "trailmap story-json test typechecks and CI typechecks tests"
status: done
updated: 2026-12-01
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: "2026-12-01T14:53:22Z"
assignee: "preview-reads-ringo-through-get-only-proxy"
blocked-by: null
closed-reason: null
---

## Context

`npx tsc --noEmit -p .` in trailmap (main as of trailmap#217) reports TS2740/TS2345 at `test/serializers/story-json.test.ts:98,107,160`: `Story` is missing `title`, `updated_on`, `pr`, `claim_at` and 9 more properties of `SerializedStory`. CI stays green, so test files are not typechecked by any gate.

## Acceptance criteria

- The test passes `SerializedStory`-shaped values (or the serializer's parameter type accepts `Story`), and `tsc --noEmit` is clean.
- Test files are covered by a typecheck step in CI.
