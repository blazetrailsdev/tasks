---
title: "package-summary.json carries each package's parity.config.ts"
status: closed
updated: 2026-12-08
rfc: "0280-package-owned-parity-config"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: trailmap#263 reads parity.config.ts from the local trails checkout"
---

`pnpm parity:packages` (`packages/parity/lib/package-summary.ts`) writes one
`packages[]` entry per package. Add `parityConfig`: the package's own
`packages/<pkg>/parity.config.ts` default export (the object
`loadPackageParityConfigs` already loads and validates), as JSON — `units`,
`unportedFiles`, `conventions`, and `exempt` once phase 2 lands. `null` for a
package with no config.

trailmap's `/packages/:name` already stores it (`package_meta.parity_config`)
and renders a "Parity config" section from it: units with their TS/test roots
and privates flag, gate exemptions with their receipts, unported files with
their reasons, and a row count per convention table. Until this ships that
section says the summary carries no config.

## Acceptance

- `package-summary.json` carries `parityConfig` per package, JSON-safe (no
  RegExp or functions; a pattern is its string form).
- `package-summary.test.ts` asserts one package's `parityConfig.units`.
