---
title: "A release waits for the operator's button press before it asks npm for a link"
status: draft
updated: 2027-01-02
rfc: "0136-trailmap"
cluster: ringo-runner
packages: ["scripts"]
deps: ["ringo-daily-release"]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Asked for by the operator, 2027-01-01. npm's login and approval links last about 5 minutes and can appear at any time after a release starts: `bootstrap-packages.sh` (trails) builds the whole workspace first. Releases now also start by themselves at 18:00 New York (`ringo-daily-release`). `npm-auth` pushes the link itself, so the clock is already running when the operator hears of it. Runs of alpha0.19, alpha0.20 and alpha0.23 failed with "npm login expired unapproved".

The release should stop before it asks npm for anything, push a notification, and go on only when the operator presses a button. The link then appears while they are looking.

## Design

- **trails**, `scripts/release/bootstrap-packages.sh` and `trust-dist-tags.mjs`: the pause goes directly before each npm command that can issue a link, after the build. It is not a step of ringo's script, which cannot see where the build ends. With no gate configured (a person at a terminal) the scripts behave as today.
- **ringo**, `webhook/releases.go`: gives the script a gate, posts a new `operator-needed` event to trailmap when the script waits at it, and takes `POST /release/continue {"id"}` to open it.
- **trailmap**: `/releases/events` takes the new kind, whose notification opens the run's page. The page shows "I'm here, continue" while the run waits, posted through the fleet control relay.

## Acceptance criteria

- A release that needs npm issues no link until the button is pressed. One that needs nothing from npm never pauses.
- The push is sent when the pause begins, is kept for a browser that is away for as long as the run can wait, and opens the run's page.
- After the press, the page shows the npm link without a reload.
- One press covers the prompts that follow directly. A link that expires unapproved returns to the pause and notifies again, instead of failing the run.
- The run page and the `/releases` list say the run is waiting for the operator, and since when.
- A press for a run that is not waiting is refused, and a second press does nothing.
- A wait ends with ringo's run timeout (12 hours), with a reason that says nobody pressed.
- The new event kind lands in the Rails twin too.
- Tests in each repo cover the pause, the press and the expiry.
