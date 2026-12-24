---
title: "class-paths write mode disagrees with --check"
status: in-progress
updated: 2026-12-24
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11809
claim: "2026-12-24T16:44:47Z"
assignee: "body-pins-gate-flaps-on-activemodel-api-initialize"
blocked-by: null
closed-reason: null
---

## Context

On trails#10892, `pnpm parity:class-paths` (`scripts/api-compare/class-paths.ts`, write mode → `walkedTables`) wrote nokogiri's new `Text`/`CDATA`/`CharacterData` rows with derived paths (`"Xml::Text"`, `"Xml::Cdata::CDATA"`) and kept receipted `Element`/`Comment`, while `--check --package nokogiri` (→ `collectClassPaths`) wanted `"Nokogiri::XML::Text"` etc. and the receipted classes excluded, so the two disagree and the write never satisfies the check. Write mode also rewrote ~20 unrelated packages' `constants.generated.ts` after a scoped run, and `--check --record` without `--package` truncated `constant-residue.json` to one package. Worked around by temporarily writing from the check-mode table.

## Acceptance criteria

- [ ] Write mode and `--check` build the same table, so `pnpm parity:class-paths` followed by `--check` is green.
- [ ] A write after a scoped `parity:api` run touches only the scoped packages, or refuses.
