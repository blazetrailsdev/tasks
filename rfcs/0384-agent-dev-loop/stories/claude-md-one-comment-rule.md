---
title: "State one comment rule in root CLAUDE.md"
status: in-progress
updated: 2026-12-16
rfc: "0384-agent-dev-loop"
cluster: claude-md-slim
packages: [scripts]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11509
claim: "2026-12-16T18:20:25Z"
assignee: "agent-shells-resolve-repo-tool-versions"
blocked-by: null
---

## Context

The root `CLAUDE.md` gives two comment rules. `CLAUDE.md:58` names `no-freeform-comments` only at the end of a sentence about receipt tags, and `:472` says "Only add comments for non-obvious context", which invites comments the rule deletes. The rule fired in 84 of 250 sampled sessions (trailmap audit `claude-md`). The rule's code is the source of truth: `packages/parity/eslint/no-freeform-comments.mjs` lists what it keeps, and `eslint.config.mjs:1165-1222` lists where it applies.

## Acceptance criteria

- [ ] `:472` and the `:58` clause are replaced by one bullet in the workflow list.
- [ ] The bullet names every kind of comment the rule keeps, taken from the code and not from the docblock (which lags it): `KEPT_TAG_NAMES` (at `7ab5d2a92d` this includes `@internal`, `@noRailsEquivalent`, `@missingRailsCall`, `@missingRailsArgs`, `@missingRailsName`, `@inventedArm`, `@inlinedFrom`, `@perf`, `@empty`, `@deprecated` and `@nativeForm`), `DIRECTIVE_RE` (`eslint-*`, `@ts-*`, `prettier-ignore`, coverage pragmas, `boundary:`, `@nie disposition=`, `drift-ok:`, `PERMANENT-SKIP:`, `BLOCKED:` and so on), and `vendor/ruby/<file>:<line>` citations.
- [ ] The bullet says where the rule does not apply (the trees `eslint.config.mjs` excludes, such as `scripts/` and `packages/parity/`) and what applies there instead, or else says that the same rule holds there by convention.
- [ ] The wording is checked against the rule's source at the time the story is worked, not against this story.

## Notes

Docs only, so it is exempt from the LOC ceiling.
