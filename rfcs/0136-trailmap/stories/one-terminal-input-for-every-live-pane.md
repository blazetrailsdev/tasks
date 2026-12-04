---
title: "One terminal input over every live pane, with autolinked screens"
status: in-progress
updated: 2026-12-04
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 800
priority: null
pr: trailmap#244
claim: "2026-12-04T18:35:28Z"
assignee: "one-terminal-input-for-every-live-pane"
blocked-by: null
closed-reason: null
---

## Context

Three live-pane inputs differ: `app/views/panes/show.html.tse` (form + key row),
`app/views/rfc-pages/show.html.tse:44` (Start discussion button, a turns box
duplicating the pane), and the dashboard's composer textarea in
`app/assets/javascripts/dashboard.js` with a "Send suggestion" button
(`fleet-sessions.js` `suggestHtml`).

## Acceptance criteria

- One prompt bar, docked over the bottom of the terminal, on the pane page, the RFC session tab and the dashboard's open terminals; same partial in `rails/`.
- Enter sends, Option/Alt+Enter inserts a newline; no Send / Start button. The first message on the RFC tab starts the session; the turns box is gone.
- Empty prompt shows Claude Code's suggestion (`suggestedMessage`) as ghost text; Tab inserts it without sending; typing hides it.
- Up/Down/Left/Right/Esc/Enter go to the pane when the prompt is empty, or when the caret is at the edge it moves toward; a key strip under the terminal has buttons for each plus Tab.
- Screens autolink http(s) URLs and owner/repo#N, including URLs wrapped across rows, relinking only changed rows.
