---
title: "release-perf: a branch name as old_ref is not resolved to a SHA"
status: draft
updated: 2026-12-21
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

.github/workflows/release-perf.yml's `refs` job resolves `old_ref` with
`git rev-parse "$old^{commit}"`. A dispatch with a branch name (`old_ref=main`)
fails: the checkout has only `origin/main`, so the unresolved `main^{commit}`
reaches actions/checkout as a ref and every job dies with
`invalid refspec '+refs/heads/main^{commit}*:...'` (run 50682237491, found in
trails#11636). `new_ref` already falls back to `origin/$NEW`; `old_ref` has no
such fallback.

## Acceptance criteria

- [ ] `old_ref` resolves like `new_ref`: `git rev-parse "$OLD^{commit}" 2>/dev/null || git rev-parse "origin/$OLD"`
- [ ] A dispatch with `old_ref=main` checks out main's SHA in the alloc, chat-alloc and rig jobs
