---
title: "The generated Rails-privates module holds one file per line, so ports do not conflict"
status: closed
updated: 2026-12-28
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Moot: trails#11985 deleted packages/activesupport/test/support/rails-private-methods.generated.ts, the file this story proposed to reformat, along with the code that wrote and checked it. Nothing imported it."
---

## Context

`packages/activesupport/test/support/rails-private-methods.generated.ts` is 456 KB with all of its data on one line. `renderRuntimePrivateMethods` (`packages/parity/lib/api-compare/build-rails-privates-manifest.ts`) writes `JSON.stringify(JSON.stringify(files))` as a single string literal. Any two PRs that add or change a Rails-private name therefore conflict, even in unrelated packages.

trails#11960 conflicted on this file four times in its review: three of those were the only conflict, from #11964, #11974 and #11973 / #11975 landing on main. Each time the resolution was a regeneration, a full `parity:changed` and a new CI run.

There is no Rails counterpart: this is repo tooling.

`unheldFiles` in the same file reads the committed text with `current.includes("<file>":[...])`, so it depends on the present layout.

## Acceptance criteria

- [ ] The generated module holds one source file's names per line, so two PRs that change different files merge without a conflict.
- [ ] `railsPrivateMethods()` returns the same map as before, and prettier leaves the generated file unchanged.
- [ ] `unheldFiles` and the manifest check still report a file whose names are missing, with a test over the new layout.
