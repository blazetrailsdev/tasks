---
title: "A file written into a source directory makes derived parity artifacts read as stale"
status: in-progress
updated: 2026-12-25
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11864
claim: "2026-12-25T20:44:41Z"
assignee: "artifact-staleness-trips-on-a-directory-mtime"
blocked-by: null
closed-reason: null
---

## Context

Running a package's tests makes gates refuse artifacts whose sources did not change.

`artifactIsStale` (`packages/parity/lib/api-compare/gate-regen.ts:108`) calls `manifestIsStale`
(`packages/parity/lib/api-compare/build-freshness.ts`). An artifact other than `ts-api.json` has no
recorded `<manifest>.sources` digest, so mtimes decide. `newestSourceMtime`
(`build-freshness.ts:420`) counts every directory's own mtime as well as each `.ts` file's, so that a
checkout that only deletes a file is seen. Any file written into a source directory moves it, and
it need not be a source: `packages/letter-opener/test/support/build-templates.ts` compiles the
gitignored `lib/templates/*.tse.js`.

Seen on trails#11853. `parity comparison` was running when a vitest run touched
`packages/letter-opener/lib/templates`. Five gates then refused with "predates the sources it
describes": `lint-call-args.ts`, `report-void-returns.ts`, `lint-unexported.ts`,
`lint-inlined-from.ts` and the receipt audit. No `.ts` file under a compared `lib/` had changed.

`sourceDigest` in the same file already answers the question from content, deletes included, and
`extract-ts-api.ts` records it beside `ts-api.json`.

## Acceptance criteria

- [ ] An artifact derived from `ts-api.json` is judged by the content of the sources it describes, through the digest recorded for the extraction it was derived from, and not by a directory's mtime.
- [ ] Writing a file that is not a compared source into a source directory makes no artifact stale. A test covers it, and fails before the fix.
- [ ] An edited, added, renamed or deleted `.ts` source still makes it stale, and so does an artifact derived from an earlier `ts-api.json` than the one beside it.
- [ ] The README's note on `parity comparison:scopes` no longer warns about this if it no longer applies.
