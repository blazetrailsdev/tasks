---
title: "extract-ts-api credits a module re-exported by name"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: extraction-and-pairing
packages: ["parity", "actionmailer"]
deps: []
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

`packages/parity/lib/api-compare/extract-ts-api.ts` records `export { X } from "./y.js"` and import-then-`export { X }` as pending re-exports. Its post-pass ("Post-pass: resolve named re-exports") clones the target only when it is in `info.classes`. A module (a mixin or Concern const, in `info.modules`) is not cloned, so its Ruby counterpart looks missing in the file that re-exports it.

trails#12070 hit this. Rails nests `ClearTestDeliveries` in `ActionMailer::TestCase` (`vendor/rails/v8.1.4.1/actionmailer/lib/action_mailer/test_case.rb:16-31`). trails defines it in `packages/actionmailer/lib/test-case/clear-test-deliveries.ts`, so the integration-test hook can load it without evaluating `TestCase`. With a plain `export { ClearTestDeliveries }` in `packages/actionmailer/lib/test-case.ts`:

- `test_case.rb` dropped to 26 of 27, and the `test_case.rb:clear_test_deliveries` body pin went stale. An `export { clearTestDeliveries } from` restored both.
- `pnpm parity:class-paths` moved `ActionMailer::TestCase::ClearTestDeliveries` out of `constants.test-case.generated.ts` and wanted a new `constants.excluded.generated.ts`. Generating that table did not pass either: the gate reported the row as both "walk misses" and "walk invents".

`test-case.ts:47-52` therefore declares a `ClearTestDeliveries` interface and an aliasing `const`, and re-exports the function, only to satisfy the gates.

## Acceptance criteria

- A module re-exported by name is recorded under the re-exporting file with `reExportedFrom`, as a class is, for both re-export forms. A unit test covers each form.
- `packages/actionmailer/lib/test-case.ts` imports `ClearTestDeliveries` and re-exports it with a plain `export { ClearTestDeliveries }`. The interface, the aliasing const and the `clearTestDeliveries` re-export are deleted.
- `test_case.rb` stays at 27 of 27, and `parity:class-paths` and the body-pins gate pass with no baseline widened.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

The workaround in `packages/actionmailer/lib/test-case.ts` is still needed.
