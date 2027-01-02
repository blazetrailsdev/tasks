---
title: "rails-error-parity's $! exemption is keyed by package and bare class name"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: local-tooling
packages: ["parity", "scripts"]
deps: ["bare-raise-scan-throws-on-raise-inside-class-level-block"]
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12231
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

trails#8625 taught `blazetrails/rails-error-parity`'s `inventedMessage` arm
(`packages/parity/eslint/rails-error-parity.mjs`) to accept `throw new X(error)` inside the
`catch (error)` it names when Rails' `X#initialize` reads `$!`, as
`ActionDispatch::Session::SessionRestoreError` does
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/middleware/session/abstract_store.rb:13-20`).
`packages/parity/lib/rails-bare-raises.rb` records those classes, and
`scripts/build-rails-error-manifest.ts` writes them to the `errinfo` key of
`packages/parity/eslint/rails-error-classes.json`.

`errinfo` is keyed by package and bare class name. The current rows are
`StatementInvalid` (activerecord), `BadRequest`, `ParseError`,
`SessionRestoreError` (actionpack) and `Error` (actionview). A second class of
the same last segment anywhere in the package is exempt too, in every method.

## Acceptance criteria

- [ ] An `errinfo` row names the class by its full Ruby path, and the rule
      matches a throw site to it by the TS file the class is imported from, or
      by the manifest's own class-to-file map.
- [ ] A same-named class whose `initialize` does not read `$!` is flagged when
      it is thrown with the rescued exception where Rails raises it bare.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

The `errinfo` key still holds bare class names. The manifest script cannot run until `bare-raise-scan-throws-on-raise-inside-class-level-block` lands, so this story comes after it.
