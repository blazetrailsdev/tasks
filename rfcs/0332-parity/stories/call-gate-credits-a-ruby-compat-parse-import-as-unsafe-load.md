---
title: "Call gate credits a ruby-compat-bound parse as Ruby unsafe_load"
status: draft
updated: 2026-12-07
rfc: "0332-parity"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Surfaced by trails PR 8476. `ActiveSupport::ConfigurationFile#parse`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/configuration_file.rb:21-45`)
calls `YAML.unsafe_load` / `YAML.load`. trails'
`packages/activesupport/lib/configuration-file.ts` calls the npm backend's
`parse`, bound as `yamlParse`, and carried
`@missingRailsCall unsafe_load — CONVERGEABLE configuration-file-parse-through-psych-unsafe-load`.

While `parse` was imported `from "yaml"`, `parity:api:calls` flagged the
omission and the tag was live. Once the same binding came from
`@blazetrails/ruby-compat/psych-adapter`, the gate reported the tag STALE
("the TS body now makes the call") and the tag had to be deleted, although the
body is unchanged and still does not call `Psych.unsafeLoad`.

The crediting path was not traced. `collectRubyCompatBindings`
(`packages/parity/lib/api-compare/extract-ts-api.ts:4490-4508`) records every named import
from any `@blazetrails/ruby-compat*` specifier, and `recordCallSite` stamps it
on `CallSite.rubyCompat`; something downstream treats that call as answering
`unsafe_load`.

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- `packages/activesupport/lib/configuration-file.ts:37,40` calls `Psych.unsafeLoadFile` / `unsafeLoad` (trails#11417), so the one known instance is gone. The crediting rule has not been traced, and a comparer fixture is now the only way to reproduce it.

## Acceptance criteria

- [ ] Find the rule that credited a ruby-compat-bound `parse` as Ruby `unsafe_load` and state it here. If no rule on current main does it, close this story.
- [ ] A ruby-compat import credits a Ruby call only through its `RUBY_COMPAT_EXPORTS` row (`packages/parity/lib/ruby-compat.ts`); an export with no row credits nothing, with a comparer test pinning the case.
