---
title: "engine-locales-glob-drops-yml"
status: closed
updated: 2026-12-28
rfc: "0357-trailties"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Already fixed on trails main (checked at 1ed6a286ce, 2026-12-27): the glob is **/*.{ts,js,yml,json} (trailties/lib/engine/configuration.ts:61, trails#11653). trailties/test/trailties/engine.test.ts covers .yml locales in an app and an engine; both tests pass."
---

## Context

Rails globs an engine's locales as `paths.add "config/locales", glob: "**/*.{rb,yml}"`
(`vendor/rails/v8.0.5.2/railties/lib/rails/engine/configuration.rb:98`).
trails globs `**/*.{ts,js,json}` (`packages/trailties/lib/engine/configuration.ts:61`).
`rb` → `ts`/`js` follows the naming conventions, but there is no `yml` arm at all, so a
Rails-shaped `config/locales/en.yml` is silently never loaded. turbo's dummy app hit
this and was converted to `en.json` in trails#10895. I18n's backend can read YAML
through the optional `yaml` dependency (trails#6077).

## Acceptance criteria

- [ ] Either the glob gains the `yml` arm (loaded through the optional `yaml` dependency,
      as I18n's `load_yml` does), or the operator rules on JSON in place of YAML and that ruling is cited at the glob.
- [ ] A test boots an engine whose `config/locales` holds a `.yml` file and reads one of its keys.
