---
title: "parity explain places a finding by its class, and rails:find resolves app/ files"
status: draft
updated: 2026-12-25
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`parity explain` (trails#11827, `packages/parity/lib/explain.ts`) places a finding by name, and a file can define one name several times.

- TypeScript side: `locate` (`packages/parity/lib/comparison.ts`) reads the body of the class the artifact names first. A finding whose artifact names none still gets the file's first declaration of the name.
- Ruby side: `rubyLocations` narrows to the finding's class where the artifact names one (`tsClass` in `call-mismatches.json`, `rubyModule` in `block-param-mismatches.json`). `call-arg-mismatches.json` and `param-name-mismatches.json` name none, so those findings list every definition in the file: `parity explain calls:args sqlite3 database.ts initialize` prints `sqlite3/database.rb:142` and `:769`. In a sample of 251 argument and parameter findings, 10 printed more than one.

`rails:find` has a related fault in `findMethods` (`packages/parity/lib/rails-find.ts`): it joins every file to the package's lib directory, so a method under `app/` is given a path that does not exist (`vendor/solid_cache/v1.0.10/lib/solid_cache/entry.rb`; the file is `app/models/solid_cache/entry.rb`). `rubyPath` in `explain.ts` resolves this. The entry-file half is `rails-find-misplaces-a-gems-entry-file`.

## Acceptance criteria

- [ ] `call-arg-mismatches.json` and `param-name-mismatches.json` rows name the class they were compared on.
- [ ] `parity explain` prints one Ruby line for a finding whose file defines the name in several classes.
- [ ] The TypeScript line of such a finding is in that class, as it is for `calls` and `blocks`.
- [ ] `rails:find` resolves a file through `rubyPath`, so a method under `app/` prints a path that exists.
