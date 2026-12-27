---
title: "Read a database written by the Ruby gems"
status: in-progress
updated: 2026-12-27
rfc: "0432-state-machines-gem-port"
cluster: state-machines-close
packages: ["state-machines-audit-trail"]
deps: ["state-machines-activerecord-integer-columns", "state-machines-audit-trail-core"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11932
claim: "2026-12-27T11:38:26Z"
assignee: "state-machines-ruby-written-fixture"
blocked-by: null
closed-reason: null
---

## Context

RFC § Verification asks that rows written by a Rails app read the same in trails. This story
owns the one fixture that shows it. The precedent is
`packages/paper-trail/test/fixtures/ruby-written/`: a Ruby script, the SQLite file it wrote,
and `expected.json` with the values Ruby read back, all committed.

The files go in `packages/state-machines-audit-trail/test/fixtures/ruby-written/`, because that
package depends on all the others.

- **Script.** Run by hand on ruby 4.0.5, which these gems need; CI does not run it. It pins
  `state_machines` 0.306.0, `state_machines-activemodel` 0.300.0, `state_machines-activerecord`
  0.305.0, `state_machines-audit_trail` 4.1.0, Rails 8.1.4.1 and one `sqlite3` version.
- **SQLite only.** What is tested is the values the gems store. Column handling on the other
  databases is covered by the upstream suites.

## Acceptance criteria

- [ ] The script, the SQLite file and `expected.json` are committed, and the script's first lines say how to run it.
- [ ] The data has a string column with a two-word state (`first_gear`), an integer column with explicit values, one numbered by position, and one state that is null.
- [ ] It has a transition table with a row for the initial state, several events, a `namespace` and a `context` column.
- [ ] trails reads every state, state name, scope and transition row to the values in `expected.json`.
- [ ] An event fired in trails on a row Ruby wrote adds a transition row with the same columns filled in.
