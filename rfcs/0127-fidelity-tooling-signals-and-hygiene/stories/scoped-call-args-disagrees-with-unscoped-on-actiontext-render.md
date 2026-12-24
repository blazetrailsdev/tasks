---
title: "scoped-call-args-disagrees-with-unscoped-on-actiontext-render"
status: closed
updated: 2026-12-24
rfc: "0127-fidelity-tooling-signals-and-hygiene"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Premise gone, checked on trails main (2198674e0d): a scoped run of actiontext passes every gate on `main` at 2198674e0d, where this story reports it red"
---

## Context

On `main` at 13c683be54, `pnpm parity:changed` scoped to actiontext fails its `call-args` step with one NEW row:

`actiontext  app/helpers/action-text/content-helper.ts  render_action_text_attachments  render(kwargs{layout=ref:attachmentGallery,object=ref:attachmentGallery})`

The call matches Rails (`vendor/rails/v8.0.5.2/actiontext/app/helpers/action_text/content_helper.rb:45`). The unscoped gate (`pnpm exec tsx packages/parity/lib/api-compare/lint-call-args.ts --no-regen` after a full `pnpm parity:api`) passes on the same tree, and CI was green on trails#11290, which touched actiontext. Reproduce: `pnpm build`, then `extract-ts-api.ts --package actiontext`, `compare.ts --calls --package actiontext`, `lint-call-args.ts --no-regen --package actiontext`.

So the scoped extraction and the full one disagree about this call site, and a local `parity:changed` run reds on a package whose CI run is green.

## Acceptance criteria

- The scoped and unscoped `call-args` runs agree on `render_action_text_attachments`, and `pnpm parity:changed` passes locally for an untouched actiontext.
- The cause is named in the PR: which input differs between the scoped artifact and the full one.
