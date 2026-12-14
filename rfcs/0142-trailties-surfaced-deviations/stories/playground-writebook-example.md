---
title: "Offer the Writebook port as a playground example"
status: draft
updated: 2026-11-29
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["website"]
deps:
  - playground-lazy-example-sources
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The website playground (`packages/website/playground/src/host/main.ts:11-14`, `EXAMPLES`) offers
`blog` and `library`, each a template under `packages/website/playground/templates/<name>/`
loaded by `src/runtime/templates.ts`. The operator asked to add the Writebook port
(`examples/electron-writebook`, ~300 app/config/db files) as a selectable app.

Blockers found while scoping (2026-11-29):

- `examples/electron-writebook/README.md` § "Framework stories it waits on": the example does not
  boot until `secure-random-alphanumeric`, `set-signed-id-verifier-secret-initializer`,
  `button-to-awaits-template-block`, `quote-safe-buffer-as-string` land.
- It uses Active Storage (disk service), Action Text, Action Cable, bcrypt and Vite-built
  assets/Stimulus (`package.json` scripts `build:assets`), none of which the playground's
  browser runtime wires today; its `config/database.ts` is `node-sqlite`, the playground uses
  `expo-sqlite` against `browser.db`.

## Acceptance criteria

- A `writebook` template (sourced from `examples/electron-writebook`, not a fork) is listed in
  `EXAMPLES` and boots in the playground with the browser SQLite adapter.
- Uploads use an Active Storage service that works in the browser runtime; assets/Stimulus load.
- `pnpm playground:smoke` covers the new example.
