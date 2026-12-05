---
title: "WebKit playground hangs restarting an app with Action Cable and Turbo loaded"
status: in-progress
updated: 2026-12-05
rfc: "0270-browser-app-images"
cluster: null
packages: ["website", "browser-runtime"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11169
claim: "2026-12-05T21:59:48Z"
assignee: "playground-webkit-hangs-restarting-action-cable-app"
blocked-by: null
closed-reason: null
---

## Context

The playground smoke's Action Cable step (`packages/website/playground/scripts/smoke.mjs`,
added by trails#11087: scaffold `Note`, add `/config/cable.ts`, load
`@blazetrails/actioncable/engine` + `@blazetrails/turbo/engine` in
`config/application.ts`, `broadcasts()` on the model, `turboStreamFrom` in the
view, then Restart) fails intermittently on the **webkit** lane in CI only:

- trails#11087's branch, run 47387200656: `waitForResponse` timeout waiting
  for the preview's `/posts` after a restart in this step.
- trails#11103, run 47395404307: timed out in the same step; the `finally`
  console dump then timed out on `#console` (page unresponsive).
- trails#11103, run 47403569566: `waitForResponse` timeout (`smoke.mjs:449`).
- trails#11103, run 47413628697 (after the step switched to waiting on the
  runtime iframe's `session` and `#status` Running): the reboot after
  `#run` never reaches "Running" in 180s, and `#console.innerText()` fails a
  5s timeout, so the host page itself is hung.

Chromium passes every time. Locally webkit passes (4 of 4 runs reached and
passed the step, including under 3x parallel load). The playground's runtime
iframe is same-origin, so in WebKit a runtime boot that spins blocks the host
page too, which fits the unresponsive `#console`.

Not yet shown to predate trails#11103's redesign. The Playground workflow
runs only on pull requests, and no WebKit run has reached this step on another
branch since trails#11087 merged. trails#11087's own branch failed once in the
step with the older `waitForResponse` timeout, not a host-page hang.

## Acceptance criteria

- [ ] First, rule trails#11103 in or out: run the WebKit lane with the step
      unskipped on a branch without the redesign (the host's `.modal` /
      popover markup, the dropped `host:export`, the `listed: false` starter),
      and record the run id here
- [ ] Reproduce the hang (CI webkit with a trace or `page.on("console")`
      capture from the runtime iframe uploaded as an artifact, or a local
      repro under CPU throttling)
- [ ] Name the cause (what the runtime is doing when the page stops
      answering after a restart with Action Cable + Turbo loaded) and fix it
      in the runtime, not by lengthening the smoke's timeouts
- [ ] The `engine === "webkit"` skip around the step in `smoke.mjs` (added by
      trails#11103) is removed
- [ ] The webkit smoke lane passes the step on 10 consecutive CI runs
