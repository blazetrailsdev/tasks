---
title: "ringo: an RFC session is paused only when it is inactive"
status: draft
updated: 2026-12-18
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`ringo-rfc-discussion-sessions` gave RFC discussion sessions an idle reaper. It
parks a session pane (`/exit`, then `kill-pane`) after 5 minutes with no dialog,
meaning no operator send and no new entry in the session's transcript JSONL.

A session that is busy can go 5 minutes without writing a transcript entry. A
long-running tool call writes nothing until it returns. On 2026-12-18 the
`rfc-session-0348-ruby-compat` session was running a ~170-call
`pnpm tasks close` loop. The reaper parked it mid-turn: Claude Code shut down,
the Bash command was killed partway through ("killed while Claude Code was
shutting down"), and the turn was lost. A screen that is still changing, or a
Claude Code input prompt that is not showing, means the session is still
working. It is not idle.

## Acceptance criteria

- The reaper parks a session only when it is inactive: Claude is at its input
  prompt waiting for the operator (no turn in progress, no tool call running),
  and there has been no dialog for the idle window.
- A turn in progress (a running tool call, a spinner, streaming output) never
  counts toward the idle window, however long it runs. The window starts when
  the turn ends.
- A Go test covers a session with a tool call that runs longer than the idle
  window and writes no transcript entry. The reaper must not fire during the
  call, and must fire once the window has passed after the prompt returns.
