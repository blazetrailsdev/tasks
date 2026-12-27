---
title: "playground: a generators refetch can drop a click in the Generate dialog"
status: in-progress
updated: 2026-12-27
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11962
claim: "2026-12-27T20:19:04Z"
assignee: "generated-app-installs-rc-packages-over-the-release"
blocked-by: null
closed-reason: null
---

## Context

`Build website preview` failed on trails#11791 at 00e7ba8a5d (run 51718451112,
attempt 1), a PR that does not touch the playground. The smoke timed out at
`packages/website/playground/scripts/smoke.mjs:911`, filling `[data-arg=name]`:
it had clicked `model` in `#generator-list`, and the form never appeared. Every
earlier step passed.

`playground-generate-dialog-smoke-race` (trails#11063) fixed a different race in
the same dialog, a refetch that stole focus. Its last paragraph notes that the
refetch still re-renders the list.

Likely cause, read from the code and not reproduced: on a second open,
`packages/website/playground/src/host/generate.ts` renders the cached list and
also asks for `host:generators` again. When that answer arrives it calls
`render()`. `render()` reuses the generator items but creates every group
heading anew, so whenever a heading is shown (a search for `model` matches
generators outside the `trails` group) its "did anything change" test is true
and `list.replaceChildren(...)` detaches and reattaches every button. If that
lands between mousedown and mouseup, the browser fires no `click`, so `choose`
never runs.

## Acceptance criteria

- [ ] The cause is confirmed with a test that re-renders between mousedown and
      mouseup, or disproved and the real one named.
- [ ] A refetch that returns the same generators leaves the list's DOM nodes in
      place, headings included, so a click in progress still chooses its
      generator.
- [ ] No raised timeouts, retries or skips.
