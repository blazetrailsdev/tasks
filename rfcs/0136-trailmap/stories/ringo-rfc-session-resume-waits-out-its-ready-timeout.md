---
title: "ringo: a resumed RFC session waits its whole 90s ready timeout before typing"
status: in-progress
updated: 2026-12-02
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trailmap#233
claim: "2026-12-02T04:26:27Z"
assignee: "deploy-ringo-pr-trust-grant"
blocked-by: null
closed-reason: null
---

## Context

`RFCSessions.pollReady` (btwebooks `webhook/rfcsession.go`) waits for the text
`? for shortcuts` on a resumed session's screen before typing the operator's
message. Claude Code in auto mode never prints it: its footer reads
`⏵⏵ auto mode on (shift+tab to cycle)`. So every resume waits the whole
`rfcSessionReadyTimeout` (90s) and then sends anyway.

Measured on the deployed ringo (76509fd) through trailmap's Session tab on
2026-12-02: a send to a parked session of RFC 0266 answered after 92.1s.
trailmap's send timeout is 120s, so the tab works, but it says "resuming…"
for a minute and a half, and a slower start would turn into a 504.

## Acceptance criteria

- `pollReady` recognises the prompt Claude Code actually shows (the input
  box, or either footer), with a test over a captured auto-mode screen.
- A resume through trailmap's Session tab answers in the time Claude takes to
  start, not 90s.
