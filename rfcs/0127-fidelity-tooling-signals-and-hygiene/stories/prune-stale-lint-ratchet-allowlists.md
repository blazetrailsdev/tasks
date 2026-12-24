---
title: "Prune ~200 stale entries from the standalone-associations and no-explicit-any allowlists"
status: closed
updated: 2026-12-24
rfc: "0127-fidelity-tooling-signals-and-hygiene"
packages: [scripts]
cluster: null
deps: []
deps-rfc: []
est-loc: 80
priority: 9
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Premise gone, checked on trails main (2198674e0d): both allowlists are gone; trails#9135 made them per-file counts compared with `origin/main`"
---

## Context

Found while doing the Rails-less-test relocation in PR #5302
(`move-slot-b-proxy-build-test-to-trails-sibling-file`).

Regenerating the two lint ratchets from the current tree drops a large number of
stale entries, i.e. nothing keeps them tight:

- `pnpm tsx scripts/generate-standalone-associations-exclude.ts` →
  `eslint/no-standalone-associations-exclude.json` goes from ~320 to
  **120 grandfathered sites** (~200 entries name sites that no longer exist).
- `pnpm tsx scripts/generate-no-explicit-any-allowlist.ts` →
  `eslint/no-explicit-any-src-exclude.json` loses 3 files and
  `eslint/no-explicit-any-test-exclude.json` churns 15 lines.

PR #5302 hand-added its two required entries rather than regenerating, precisely to
avoid dragging ~200 unrelated deletions into a test-relocation PR. That deferral
is the debt this story pays off.

Stale entries silently widen the ratchet: a _new_ violation at a path that
happens to match a stale key is suppressed, which is the opposite of what a
ratchet is for.

## Acceptance criteria

- Both allowlists regenerated so `pnpm lint` is clean and re-running the
  generators produces no diff.
- CI fails if either allowlist is stale (a check that reruns the generator and
  diffs, in the spirit of the existing generated-manifest guards) — or, if that
  is judged too costly per-run, the reason is recorded in the RFC.
- No net-new suppressions: the regenerated files may only shrink relative to the
  current committed versions (verify with a set-difference, not a line count).

## Re-verified 2026-08-17 (ready sweep)

Citations spot-checked against the current tree and still resolve; no path or
mechanism in this body has been retired. Carried forward unchanged.

General note from the sweep, applies to every `scripts/api-compare/` story: RFC 0092
moved `conventions.ts`, `types.ts`, `shared-cache.ts` and `write-json-manifest.ts`
to `scripts/parity/`, and RFC 0084 folded `call-mismatches-wide-exclude/` and
`lint-call-mismatches-wide.ts` into the single `call-mismatches-exclude/` tree.
Re-check any such reference before starting.
