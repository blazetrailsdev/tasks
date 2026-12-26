---
title: "Audit trail: the generator and trailtie"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-audit-trail
packages: ["state-machines-audit-trail"]
deps: ["state-machines-audit-trail-core"]
deps-rfc: []
est-loc: 190
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:52Z"
assignee: "state-machines-audit-trail-generator"
blocked-by: null
closed-reason: null
---

## Context

`state-machines:audit-trail User` runs the model generator with the right columns.
`@blazetrails/trailties` is an optional peer, and the app imports the trailtie itself
(precedent: `packages/paper-trail/CLAUDE.md`, "The application imports the trailtie").

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-audit-trail/v4.1.0/lib/state_machines/audit_trail/`:

- `railtie.rb` (9 lines)

`vendor/state-machines-audit-trail/v4.1.0/lib/state_machines/`:

- `audit_trail_generator.rb` (25 lines)

`vendor/state-machines-audit-trail/v4.1.0/test/lib/state_machines/`:

- `audit_trail_generator_test.rb` (67 lines, 4 tests)

`vendor/state-machines-audit-trail/v4.1.0/test/dummy/config/`:

- `application.rb` (23 lines)
- `boot.rb` (2 lines)
- `environment.rb` (2 lines)
- `routes.rb` (2 lines)

## Acceptance criteria

- [ ] The generated model and migration work in a real app with no edits.
- [ ] The package root does not import trailties.
- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
