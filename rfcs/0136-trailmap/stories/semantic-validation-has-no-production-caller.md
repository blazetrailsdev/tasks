---
title: "Semantic validation has no production caller, and its comments say ingest runs it"
status: draft
updated: 2027-01-01
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The app's semantic validation never runs in production, but its comments say ingest calls it.

- `app/models/story.ts:158` `Story.semanticErrors`: "Ingest calls this after loading and refuses the batch if it comes back non-empty." Nothing calls it except `test/models/semantic-validation.test.ts`.
- `rails/app/models/story.rb:55` `Story.semantic_errors`: called only from `rails/test/models/model_methods_test.rb:332`.
- The `validate ... on: "ingest"` blocks in `app/models/story.ts` and `app/models/rfc.ts:64`, and in both Rails models, run only from those two methods and tests.

Real ingest is the tasks CLI, which `TasksSyncJob` runs. `src/ingest.ts` in the tasks repo does not validate either. The rules are enforced by `scripts/validate-lib.mjs`, through `pnpm validate` in tasks CI and `validateStoryFile` in `src/authoring.ts:181` and `src/rehome.ts:221`.

So the rules in `app/models/concerns/semantic-validation.ts` and its Rails twin are a second copy that nothing exercises against the original. One rule had already drifted: the est-loc ceiling said 700 after the tasks repo moved to 2000. trailmap#313 removed it. The lifecycle, closed-RFC and dep-graph rules can drift the same way.

`move-authoring-and-ingest-into-trailmap` (blocked) is the work that would give this code a caller. That port also needs the est-loc rule back, reading the tasks repo's `config/limits.json` `pr_max_loc` and the RFC's `max-est-loc` override (`validate-lib.mjs` `estLocCeiling`), not a constant in the app.

## Acceptance criteria

- One of these is chosen and done in both apps: the unused validation is removed until the ingest port needs it, or it stays with a test that compares its messages with `validate-lib.mjs` over the same content.
- No comment in either app says ingest calls `semanticErrors` / `semantic_errors` while nothing does.
- `move-authoring-and-ingest-into-trailmap` records that the port must enforce the est-loc ceiling from `config/limits.json`, including the `max-est-loc` override.
