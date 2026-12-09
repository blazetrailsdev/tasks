---
title: "body-pins --pin takes a single method"
status: done
updated: 2026-12-09
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11302
claim: "2026-12-09T19:01:35Z"
assignee: "body-pins-pins-one-method"
blocked-by: null
closed-reason: null
---

## Context

`body-pins.ts --pin <ruby-file>` (`packages/parity/lib/api-compare/body-pins.ts:415-470`) pins every matched pair of a Ruby file and deletes all of that file's bump-ledger rows (`clearLedgerRows`). CLAUDE.md step 9 says never to re-pin a body you did not re-read. A PR that re-reads one method of a large file, such as `AbstractAdapter#expire` / `#clean!` in `connection_adapters/abstract_adapter.rb` with about 30 other drift rows, cannot use the tool. trails#11259 edited `packages/activerecord/parity/body-pins.json` and `vendor/rails/bump-ledger/rails.json` by hand for those two rows.

## Acceptance criteria

- `body-pins.ts --pin <ruby-file> --method <ruby-name>` (repeatable) pins only the named pairs and clears only their ledger rows.
- It refuses a name that is not a matched pair of the file.
- Tests cover a one-method pin leaving the file's other ledger rows in place.
