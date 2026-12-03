---
title: "trails CLAUDE.md records RFC 0266's live-include rulings"
status: done
updated: 2026-12-03
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: needs-ruling
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11065
claim: "2026-12-03T20:11:37Z"
assignee: "claude-md-records-live-include-rulings"
blocked-by: null
closed-reason: null
---

## Context

The operator answered RFC 0266's open questions 1 and 2 on 2026-12-03 (README § Rulings). CLAUDE.md § "A Ruby module is a JS object or a JS class" still allows only reordering for a member defined after the include, and ratifies an includer list for route helpers and ActionText's form helpers only. Every phase 4 story converts under the new rulings and depends on this one.

## Acceptance criteria

- [ ] CLAUDE.md records question 1: a module one class creates and includes in the same expression may write later members straight onto that class's prototype, skipping a name the class already answers, with `super` seated by `rbSeatSuper`. It is write-through to one owner, not an includer list.
- [ ] CLAUDE.md records question 2: the includer list is not widened. `Renderers.add`, `LookupContext.register_detail`, `Collector`'s Mime callback and `Marshalling::Methods`' `format_version=` fix their set before the include; a call after it is a permanent limit. `GeneratedRelationMethods` does not generate and answers through the Relation Proxy's miss path.
- [ ] `docs/claude-md-decision-history.md` gets an entry citing RFC 0266.
- [ ] Question 3 is not recorded; it is still open.
