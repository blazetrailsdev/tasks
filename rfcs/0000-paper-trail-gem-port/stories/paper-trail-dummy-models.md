---
title: "paper-trail: dummy app models"
status: draft
updated: 2026-12-23
rfc: "0000-paper-trail-gem-port"
cluster: paper-trail-core
packages: []
deps: ["paper-trail-record-trail", "paper-trail-dummy-schema", "paper-trail-vitest-helpers"]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

67 small model files and about 10 version classes, which every ported spec uses. Most are
under ten lines.

Traps: `Elephant` calls `PaperTrail.request.disable_model` when its file loads, which
changes the store of whatever thread loads it. A model that names a custom version class
must import it (RFC § Design 2). Models are seated with `constSet`, as
`packages/devise-security/test/dummy/app/models/widget.ts` does.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/dummy_app/app/models/**` and `spec/dummy_app/app/versions/**` (about 500 lines of code)

## Acceptance criteria

- [ ] Every model and version class is ported with the same options, associations and callbacks.
- [ ] A test loads all of them and checks that each has a table on the current database.
- [ ] `haveAVersionWith` and `haveAVersionWithChanges` are tested against a real model.
