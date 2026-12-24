---
title: "trails-i18n: generate the locale modules from the vendored YAML, with a CI drift check"
status: in-progress
updated: 2026-12-24
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-core
packages: ["trails-i18n"]
deps: ["trails-i18n-pluralization-rules"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11797
claim: "2026-12-24T15:42:03Z"
assignee: "trails-i18n-locale-generator"
blocked-by: null
---

## Context

RFC § Design 2 and 3. **Part of the smallest useful slice.** Its PR adds about
34,000 generated lines, which the operator exempted from the size limit on 2026-12-23.
`est-loc` counts only the script and tests.

Precedent: `scripts/generate-devise-i18n-locales.ts`, its test, and the CI step at
`.github/workflows/ci.yml:2393-2394`.

Input, in `vendor/rails-i18n/v8.1.2/rails/`: `locale/*.yml` (123),
`locale/iso-639-2/*.yml` (6), `ordinals/*.yml` (33), `transliteration/*.yml` (16) and
`pluralization/*.rb` (112: 102 call `with_locale`, 10 spell out the hash).

## Acceptance criteria

- [ ] `scripts/generate-trails-i18n-locales.ts` writes one module per input file under
      `packages/trails-i18n/lib/rails/`, keeping the directories and file names. The code
      it shares with the devise-i18n script is in one module that both use, and the
      devise-i18n output does not change.
- [ ] A pluralization file that matches neither known shape fails the script. So does any
      other Ruby file, except the 7 it lists by name as ported by hand
      (`ordinals/{fr,fr-CA,fr-CH,fr-FR,gd}.rb`, `transliteration/{ru,uk}.rb`).
- [ ] A test regenerates everything and compares it with the committed files. CI runs it
      in the job that has the vendored sources, and
      `packages/parity/lib/bump-dry-run/steps.ts` lists it, as for devise-i18n.
- [ ] A second test, in the same CI job, imports the 178 modules made from YAML (129
      locale, 33 ordinal, 16 transliteration) and compares each key and value with the
      parsed YAML. The only difference it allows is `date.order`, written as `"year"` where
      the YAML has `:year`.
- [ ] A third test covers the 112 pluralization modules, which have no YAML. For each, the
      locale is the file's name, `keys` equals the list the vendored file or its
      `with_locale` gives, and `rule` answers as the rule that the vendored file names does,
      for the counts in `trails-i18n-pluralization-rules`. It reads the vendored file itself
      and shares no parsing code with the generator.
- [ ] The second test also pins: month names have 13 entries with `null` first; the
      `precision` keys are numbers; the `significant` and `strip_insignificant_zeros`
      keys are booleans; Tatar's `errors.template.body` is `":"`.
- [ ] The `iso-639-2` modules are not in the published package.
- [ ] `docs/parity-gates.md` § Size, its `git diff` command included, and the Size bullet in
      `CLAUDE.md` exempt generated locale files that a CI test regenerates: this package's
      and devise-i18n's. The 7 files ported by hand still count.
