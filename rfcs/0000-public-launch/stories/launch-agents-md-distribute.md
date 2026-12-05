---
title: "AGENTS.md: move each package-specific ruling out of the root into its package, and drop the pointer stubs"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: packaging
packages:
  ["scripts", "ruby-compat", "activemodel", "activesupport", "sqlite3", "vite-trails", "trailties"]
deps: [launch-agents-md-rename]
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

After `launch-agents-md-rename`, the root `AGENTS.md` still holds 57 `##` sections. About 30 are already pointer stubs ("Moved to packages/<pkg>/CLAUDE.md; unchanged, heading kept for citations"), kept only so `CLAUDE.md, "<Section>"` citations resolve. The citation test from the rename story makes citations safe to repoint, so the stubs can go.

Rulings that bind one package and still live in full in the root (headings as of 2026-12-03):

| Section                                                                           | Moves to        |
| --------------------------------------------------------------------------------- | --------------- |
| Ruby Strings are JS string primitives (and "A String has no encoding tag either") | `ruby-compat`   |
| `singleton_class` is a per-object subclass                                        | `ruby-compat`   |
| A revived object copies a constructed instance                                    | `ruby-compat`   |
| Ruby pattern matching has no port                                                 | `ruby-compat`   |
| RubyGems is not ported                                                            | `ruby-compat`   |
| racc's grammar compiler is not ported                                             | `ruby-compat`   |
| Generated attribute readers are properties                                        | `activemodel`   |
| A thread-local block stack forks per async block                                  | `activesupport` |
| Core extensions are not installed on native prototypes                            | `activesupport` |
| importmap-rails and propshaft are out of scope; JavaScript is served by Vite      | `vite-trails`   |
| Rails API-doc tooling is not ported                                               | `trailties`     |
| Runtime facts Node does not expose: the SQLite3 entries                           | `sqlite3`       |

The root keeps the repo-wide rules: fidelity, working in the repo, task state, conventions, the pre-PR gates, module mixins and `@inlinedFrom`, names with `?` / `_`, override arity, call-time constant resolution, promise ownership, method visibility, dispatch by name, Ruby protocol methods, `inherited`, and the cross-package runtime facts.

## Acceptance criteria

- [ ] Each section in the table moves verbatim to its package's `AGENTS.md`, and every citation of it is repointed to `packages/<pkg>/AGENTS.md, "<Section>"`.
- [ ] Every pointer stub in the root is removed after its citations are repointed; the citation test stays green.
- [ ] The root `AGENTS.md` opens with a short index: one line per package `AGENTS.md`, naming what it rules on.
- [ ] Every published package without an `AGENTS.md` gets one: where its upstream source is vendored (`vendor/<source>/<version>/`), how to run one of its test files, and its rulings, or "none beyond the root".
- [ ] `docs/claude-md-decision-history.md` is renamed `docs/agents-md-decision-history.md`, and its links follow the moved sections.
- [ ] Docs only, apart from citation repoints; under the docs exemption.
