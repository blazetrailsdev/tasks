---
title: "Move tasks new and ingest into the app"
status: blocked
updated: 2026-10-12
rfc: "0136-trailmap"
cluster: null
packages: ["trailties"]
deps: ["move-the-tasks-cli-into-trailmap"]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Held: RFC 0136 cutover is gated behind a build-out phase — trailmap must reach full read-only parity with ringo (including the tmux surface), run a soak period as the fleet's dashboard, and grow app surface beyond parity before anything moves or is deleted. Unblock only when that phase's exit criteria are met."
closed-reason: null
---

## Context

`tasks new` is the last thing holding the CLI to the filesystem. Today
`authoring.ts:83-177` writes the story markdown, commits it, pushes to
`origin/main`, and runs ingest — all in the caller's checkout.

It moves into trailmap as a POST: the app writes the file, commits it and
ingests it in one operation, owning both the markdown and the database so they
cannot diverge.

Carry two details across deliberately. `authoring.ts:167` stages only the one
file rather than `git add -A`, so a caller's unrelated working-tree changes are
never swept into the commit. And `ingest.ts:116` fetches `origin/main` before
ingesting because agents push story files straight there — a compensation for
GitHub being a rendezvous point between processes on one machine, which the
follow-on content-hosting RFC removes entirely but which must keep working
until then.

This requires trailmap to hold the tasks checkout writable with a git identity
— the same arrangement the btwhooks container already has, and for the same
reason.

## Acceptance criteria

- `tasks new` is a POST; trailmap writes, commits, pushes and ingests.
- Only the new story file is staged.
- Validation failures are refused before anything is written, with the same
  messages, so a bad story never lands half-created.
- The generated file is byte-identical to today's for the same arguments.
- `tasks ingest` is served the same way, and both work from any directory.

## Narrowed by RFC ringo-tasks-via-trailmap (2026-12-18)

That RFC moves the _caller_: trailmap runs the existing tasks CLI from its own
checkout (`trailmap-serves-tasks-new-via-cli`, `trailmap-runs-tasks-sync`), and
ringo stops running it. That includes the hourly schedule and the on-merge
ingest trigger. What remains here is the TypeScript port of the verb itself,
which replaces the shell-out with behaviour that stays byte-identical.
