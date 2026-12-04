---
title: "Tag every ruby-compat export with @nativeForm and generate the native-required data from the tags"
status: in-progress
updated: 2026-12-04
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: null
packages: ["ruby-compat", "parity"]
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11096
claim: "2026-12-04T11:46:28Z"
assignee: "package-class-paths-seated-off-the-barrel"
blocked-by: null
closed-reason: null
---

## Context

Every ruby-compat export is one of three things: a native-equivalent helper (on some receivers), a dispatcher with no native form, or a Ruby-only concept. That fact lives in nobody's head. `eslint/ruby-compat-native-required.json` lists only what has been swept, so a new helper added to ruby-compat is never asked whether a native form exists. The audit found 25 such helpers by hand, out of the 147 files in `packages/ruby-compat/lib`.

## Acceptance criteria

- Add a JSDoc tag on every exported ruby-compat function, `@nativeForm <form> [kinds=…] [elements=…]` or `@nativeForm none`, with the receipt shape CLAUDE.md requires (no prose). `none` is for a helper that always dispatches or has observably different semantics (`strip`, `partition`, `isSymbol`, `rbObjRespondTo`).
- Generate the native-required data from the tags (enforced and candidate rows), so `ruby-compat-native-required.json` stops being hand-edited. Enforcement stays only-grow: a separate enforced list, or a `@nativeForm … enforced` flag.
- A lint rule reds an exported ruby-compat function with no `@nativeForm` tag. Existing exports are back-filled in this story, or held in an only-shrink list if the back-fill exceeds the LOC ceiling (file the rest).
- Document the tag in `packages/ruby-compat/README.md` next to the RFC 0194 rule.
