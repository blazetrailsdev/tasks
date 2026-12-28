---
title: "Reviewer prompt: treat an added deviation tag, or a seeded reason, as a finding"
status: draft
updated: 2026-08-03
rfc: "0332-parity"
packages: ["scripts"]
cluster: null
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The reviewer prompt is no longer a Go string: it is in `webhook/messages.default.json` in the btwebooks repo. Most of this story is in it, as a prompt rendered on 2026-12-27 for trails#11971 shows:

- Item 3 names local variable names, method decomposition, constant names and values, and member order.
- `justified` needs a Rails citation or a TypeScript necessity the reviewer can name. A deferral to a follow-up does not count.
- Item 7 makes an addition to a baseline, allowlist or skip list a finding by default, as well as lint and type suppressions.

Item 7 does not name trails' own deviation tags, and says nothing about the reason text.

## Acceptance criteria

- Item 7 also covers an added `@noRailsEquivalent`, `@missingRailsCall` or `@inventedArm` tag, and an added `call-mismatches-exclude` row.
- It says that a seeded reason, or one that only restates the code, is a finding.
- A freshly rendered prompt still has the `<!-- comments: N; open: M -->` sentinel and the PARITY MAP, WORKFLOW and CARRYING FINDINGS FORWARD sections.

This is a change to the btwebooks repo, not to trails.
