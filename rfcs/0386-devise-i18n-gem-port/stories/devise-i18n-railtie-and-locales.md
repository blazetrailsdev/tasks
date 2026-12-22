---
title: "devise-i18n: port DeviseI18n::Railtie and ship the 72 locales"
status: in-progress
updated: 2026-12-22
rfc: "0386-devise-i18n-gem-port"
cluster: devise-i18n-locales
packages: ["devise-i18n"]
deps: ["devise-i18n-package-setup"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11728
claim: "2026-12-22T22:38:41Z"
assignee: "devise-i18n-railtie-and-locales"
blocked-by: null
closed-reason: null
---

## Context

`lib/devise-i18n/railtie.rb:14-34`: the `devise-i18n` initializer,
`self.add`, `self.pattern_from`. `rails/locales/*.yml` (72). RFC § Design 3 and
Open question 1: `.ts` modules. LOC counts the railtie and converter only; generated locale
modules are data.

## Acceptance criteria

- [ ] `DeviseI18n::Railtie` ported; with `config.i18n.available_locales` set,
      only those locales are added to the load path, otherwise all.
- [ ] All 72 locales shipped, keys byte-identical to the YAML, produced by a
      script rather than by hand.
