---
title: "Large-app fixture links packages before it scaffolds, so KNOWN_ERRORS can go"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12154
claim: "2027-01-01T04:22:13Z"
assignee: "large-app-fixture-links-packages-before-it-scaffolds"
blocked-by: null
closed-reason: null
---

## Context

`KNOWN_ERRORS` in `packages/app-parity/test/large-app.test.ts:56-59` still expects TS2416 and TS2425 for
`app/errors/berth-taken.ts`, and cites `scaffold-overrides-an-inherited-property`, which landed in trails#12139. The errors
are still found because the test "scaffolds the fixture app to files that type-check" links `node_modules/@blazetrails` after
it calls `scaffold`. `inheritedMembers` (`packages/app-parity/lib/inherited-members.ts`) reads the types of the installed
packages, finds none, and the override is written as a method. The large fixture therefore never covers that code.

## Acceptance criteria

- [ ] The test links the packages before it calls `scaffold`.
- [ ] `app/errors/berth-taken.ts` is scaffolded with `get message()`, and the fixture type-checks with no error.
- [ ] `KNOWN_ERRORS` and its citation of the landed story are removed.
