---
title: "playground-app-imports-checked-against-package-names"
status: in-progress
updated: 2027-01-01
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12183
claim: "2027-01-01T17:29:30Z"
assignee: "devise-gallery-page-titles"
blocked-by: null
closed-reason: null
---

## Context

The playground serves only the module specifiers listed in `packages/browser-runtime/lib/package-names.ts`
(`DEVISE_PACKAGES` and its siblings). An app file that imports an unlisted subpath works on Node and passes the
gallery's tests and type check, but the app does not boot in the playground:
`Cannot import "@blazetrails/devise-webauthn/app/controllers/devise/passkeys-controller.js": the browser runtime
bundles only ...`.

In trails#12166 that was found only by the full playground smoke test, minutes in. CI runs that test only once a PR is
ready, so a draft shows nothing. `packages/website/playground/test/engines.test.ts` checks a fixed list of files and
does not read what the apps import.

## Acceptance criteria

- [ ] A Vitest test reads the `@blazetrails/*` imports of each example app the playground ships, and fails when one is
      not in that app's list in `package-names.ts`. It names the file and the specifier.
- [ ] Type-only imports, test files, and the packages in `DECLARED_ONLY`
      (`packages/website/playground/scripts/declared-only.ts`) are not reported.
- [ ] It fails when the `passkeys-controller.js` entry is taken out of `DEVISE_PACKAGES`.
- [ ] It runs in a CI job that a draft PR runs, or the story says why it cannot.
