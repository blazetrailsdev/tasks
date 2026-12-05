---
title: "generators-lookup-through-command-behavior"
status: in-progress
updated: 2026-12-05
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11159
claim: "2026-12-05T17:38:02Z"
assignee: "generators-lookup-through-command-behavior"
blocked-by: null
closed-reason: null
---

## Context

`trailties-command-behavior-extended-onto-generators-and-command` made `Rails::Command::Behavior`
(`vendor/rails/v8.0.5.2/railties/lib/rails/command/behavior.rb`) a plain-object module whose `ClassMethods`
`include()` installs on `Generators` and `Command`, and deleted Generators' copies of `subclasses` and
`namespaces_to_paths`. Rails' `Rails::Generators` (`railties/lib/rails/generators.rb:15`, `:285-318`) overrides
only `print_list`, `command_type`, `lookup_paths` and `file_lookup_paths`; trails' `Generators`
(`packages/trailties/lib/generators.ts`) still keeps its own static `lookup` and `lookupBang`, because:

- it loads a generator file through `requireGenerator`, which scans the module's exports and pushes the
  `Generators::Base` subclass onto `Generators.subclasses()`: the stand-in for
  `Rails::Generators::Base.inherited` (`railties/lib/rails/generators/base.rb:242-250`). Behavior's `lookup`
  uses `loadIseqEval`, which registers nothing for a generator.
- its path is `${base}/${dasherize(rawPath)}-generator`, where Behavior's is `${base}/${rawPath}-${commandType}`.

## Acceptance criteria

- [ ] A generator class registers on `Generators.subclasses()` where Rails' `inherited` does (e.g. on its first
      `namespace` / `methodAdded`, as `Command::Base` does), so loading the file through Behavior's `lookup` is enough.
- [ ] `Generators.lookup` and `Generators.lookupBang` are deleted; `Generators` answers both through Behavior.
- [ ] `test/generators.test.ts` and `test/generators.trails.test.ts` pass.
