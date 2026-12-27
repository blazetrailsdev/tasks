---
title: "extra-surface-credits-a-reopened-modules-constants"
status: ready
updated: 2026-12-27
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`parity:api:extra` scores a TS namespace object against one Ruby file. A Ruby module reopened in several files has its constants in whichever file declares them, so a faithful constant is reported as `moved`.

`Sanitize.Transformers` (`packages/sanitize/lib/sanitize.ts`) spells `Sanitize::Transformers`, and three of its constants are flagged:

- `CleanCDATA` (`vendor/sanitize/v7.0.4/lib/sanitize/transformers/clean_cdata.rb:5`)
- `TEXT_CONTENT_ELEMENTS` and `UNSAFE_COMMENT_CONTENT` (`vendor/sanitize/v7.0.4/lib/sanitize/transformers/clean_comment.rb:16,32`)

The sibling `CleanComment` passes only by accident: the extractor synthesizes a module named after `clean-comment.ts`, and `clean-cdata.ts` gives `CleanCdata`.

`maybe_record_constant` and `record_massign_constants` (`packages/parity/lib/api-compare/extract-ruby-api.rb:4938,4969`) record no `namespace` on a literal or `expr` constant. Only the `alias` and `c` kinds carry it. So the scorer (`packages/parity/lib/api-compare/extra-surface.ts`, `buildPackageReport`, `scopedAllowed`) cannot tell which module a constant belongs to. Crediting every constant of the package to any module object of the same short name is too loose: review of trails#11921 rejected that.

A prototype did this. Its scorer test passed, and three assertions in `extract-ruby-api.test.ts` failed only because they do not expect the new field:

- The extractor merges `namespace: current_fqn` into both entries. For `Foo::BAR = ...` the namespace is `Foo`.
- For each entry of `tsPkg.modules` in the scored file that is not a `synthesizedFileModule`, the scorer turns the key's dotted path into `::Sanitize::Transformers` and adds to `scopedAllowed` each constant whose `::<namespace>` ends with it.

With the constants credited, the `VERSION` receipts in `packages/rack-contrib/lib/contrib.ts`, `packages/state-machines-activemodel/lib/integrations/active-model.ts` and `packages/state-machines-activerecord/lib/integrations/active-record.ts` were reported redundant by the looser version of the rule. Check them again with the namespace match.

## Acceptance criteria

- [ ] Every Ruby file constant in the manifest records the namespace it is assigned in.
- [ ] `parity:api:extra` credits a constant on a TS namespace object only when the Ruby module of that qualified name defines it, in any file.
- [ ] A test shows that another module's constant on the same object is still reported.
- [ ] The three `CONVERGEABLE` receipts in `packages/sanitize/lib/sanitize.ts` are deleted, with any receipt the gate then reports as redundant.
