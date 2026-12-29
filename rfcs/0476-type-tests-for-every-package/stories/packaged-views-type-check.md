---
title: "The views a package ships are type-checked when it builds"
status: in-progress
updated: 2026-12-29
rfc: "0476-type-tests-for-every-package"
cluster: type-checker-integration
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12030
claim: "2026-12-29T17:35:59Z"
assignee: "packaged-views-type-check"
blocked-by: null
closed-reason: null
---

## Context

14 packages compile their views with `trails-tsc-views build --views <dir> --in-place`: actionmailbox, actionpack, actiontext, devise, devise-i18n, devise-invitable, devise-security, ember-cli-trails, inertia, kaminari, letter-opener, lexxy, trailties and turbo.

The build has a full TypeScript program for those views but does not report its errors: `emitViews` in `packages/trails-tsc/lib/build-views.ts` reads diagnostics only when `emitSkipped` is set. With `--in-place` it then deletes the typed output, so nothing later can check it. On 2026-12-28 a view containing `<%= (1 as number).nope() %>` built and exited 0.

An app's views are a different gap, `app-typecheck-includes-trails-views` (RFC 0357).

## Acceptance criteria

- `trails-tsc-views build` takes a flag that reports the program's type errors and exits non-zero, for `--in-place` builds too. Without the flag it behaves as now.
- An error names the `.tse` file. Naming the line is `tse-view-diagnostics-map-to-tse-source` (RFC 0472).
- CI runs it for the 14 packages. A committed list names the packages whose views fail, and `pnpm parity:marks` fails when a name is added.
- A planted type error in a view of a package off the list turns CI red.
- The PR body gives the errors per package. Each package on the list has a story filed, and a fault in `trails-tsc` itself is linked to its RFC 0472 story if there is one.
