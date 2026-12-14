---
title: "Re-cut the six 0087-era association-assignment stories against the 2026-11-25 amendment"
status: draft
updated: 2026-12-01
rfc: "0123-blocked-convergence-holding"
cluster: null
packages:
  - "activerecord"
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC 0087 was amended on 2026-11-25 (`rfcs/0087-awaitable-association-writers-only/README.md`, § "Amendment 2026-11-25: association I/O owed at assignment"), and trails#10975 ratified the amendment's one open item: a bare `new Klass({...})` or `assignAttributes` whose association writer owes I/O raises before any work starts, and `CollectionAssociation#syncWrite` / `#syncIdsWrite` stay as that refusal (packages/activerecord/CLAUDE.md § "A record is built with `new Klass` only").

Six blocked stories in this RFC still describe the pre-amendment world. Their block reasons wait on `reopen-rfc-0087-constructor-arm-for-association-io-at-assignment` (done) or on `sync-collection-mass-assignment-refuses-rails-replace` (closed PERMANENT), and some of their converged shapes are now ruled out:

- `base-constructor-assigns-associations-through-writer`: assumes `syncWrite` can go. Rails: the constructor reaches `association(name).writer` through `public_send("#{k}=")` (`vendor/rails/v8.0.5.2/activemodel/lib/active_model/attribute_assignment.rb:28-36`, `activerecord/lib/active_record/associations/builder/association.rb:112-118`).
- `has-one-replace-sync-arm-skips-load-and-remove-target`: `HasOneAssociation#replace` (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/associations/has_one_association.rb:59-84`).
- `singular-association-reader-and-reload-promise-or-value-arms`.
- `nested-attributes-maybe-promise-assignment-arms`.
- `retire-ids-name-helper-constructor-dispatch`: one `@noRailsEquivalent CONVERGEABLE` receipt at `packages/activerecord/lib/associations/builder/collection-association.ts:12`; `ids_writer` is `vendor/rails/v8.0.5.2/activerecord/lib/active_record/associations/collection_association.rb:65-84`.
- `converge-collection-writer-isthenable-dual-returns`: twelve `@inventedArm` / `@noRailsEquivalent` receipts in `packages/activerecord/lib/associations/collection-association.ts`, `has-many-association.ts` and `has-many-through-association.ts`.

## Acceptance criteria

- [ ] Each of the six gets a verdict against the amendment: converge (its Context and criteria rewritten to the capture mechanism, `awaitingAssignment` / `capturingAssignment`, with current trails `file:line`), or part of the ratified refusal.
- [ ] For the last two, each receipt is classified: an arm that exists only because a synchronous caller refuses becomes `PERMANENT` under the CLAUDE.md section; an arm that Rails' body does not need under a capture stays `CONVERGEABLE` and its story is rewritten around it.
- [ ] Stale block reasons are replaced or the stories are set ready; no story is closed by moving it to another register.
- [ ] Markdown PRs and `tasks` verbs only; receipt flips ship in a trails PR with `stale-story-references` green.

## A seventh story

`assign-attributes-pending-promise-chain-arms` needs the same verdict. `attribute-assignment.ts` now sequences through `resumingAssignment`, but its receipts are still `CONVERGEABLE` against that story.
