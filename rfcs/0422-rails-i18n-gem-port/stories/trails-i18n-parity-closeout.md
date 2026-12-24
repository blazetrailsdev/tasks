---
title: "trails-i18n: write the README and close parity"
status: in-progress
updated: 2026-12-24
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-close
packages: ["trails-i18n"]
deps:
  [
    "trails-i18n-ordinals",
    "trails-i18n-transliteration",
    "trails-i18n-pluralization-specs-own-rules",
    "trails-i18n-locale-specs",
    "is-symbol-refuses-a-lone-colon",
  ]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11797
claim: "2026-12-24T15:42:03Z"
assignee: "trails-i18n-parity-closeout"
blocked-by: null
---

## Context

RFC § Verification. The consumer stories (pagy, devise-i18n, one-bundle targets) do not
hold this one up.

## Acceptance criteria

- [ ] `pnpm parity:api --package trails-i18n` is 100% with no `unportedFiles` row.
- [ ] `pnpm parity:test --package trails-i18n` matches 1,342 of 1,342 cases, and the
      port runs 2,310 examples.
- [ ] `I18n.t("errors.template.body", { locale: "tt" })` is `":"`.
- [ ] The README opens with setting `availableLocales` and the boot cost of leaving it
      unset, measured again on the finished package. It covers `enabledModules`,
      overriding a string from `config/locales`, exact locale names (`fr` does not load
      `fr-CA`), which backends get plural rules (RFC § Design 5), and where to report a
      wrong translation.
