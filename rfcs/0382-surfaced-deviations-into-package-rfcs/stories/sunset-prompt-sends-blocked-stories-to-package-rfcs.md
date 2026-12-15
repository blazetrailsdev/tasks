---
title: "The sunset prompt sends blocked stories to the package RFC"
status: done
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: filing
packages: []
deps: [agent-prompts-name-package-rfcs]
deps-rfc: []
est-loc: 30
priority: null
pr: tasks#433
claim: "2026-12-14T22:51:14Z"
assignee: "check-blockers-moved-from-buckets"
blocked-by: null
closed-reason: null
---

## Context

When an RFC is sunset, step 4 of the prompt in btwebooks (`webhook/spawnloop.go:2226-2241`) moves each story that is still blocked to the RFC in `holdingRFCID` (`webhook/spawnloop.go:2179`), which is `0123-blocked-convergence-holding`. RFC 0382 empties and closes 0123, and `tasks rehome` will refuse it.

Step 3 of the same prompt already sends a draft that no active RFC covers to the package RFC.

## Acceptance criteria

- [ ] Step 4 sends a blocked story to an active RFC that covers it, else to the package RFC, in the same words as step 3. The story stays blocked.
- [ ] trailmap and ringo stories go to `0136-trailmap`, since they have no package RFC.
- [ ] 0123 is added to the retired RFCs that step 3 lists, and `holdingRFCID` and its comments are gone.
- [ ] `webhook/rfcsunset_test.go:51`, which expects `holdingRFCID` in the prompt, checks the new text.
- [ ] No other prompt, skill or live message names 0123. Check btwebooks `webhook/`, the `post-merge-findings` and `prompt-agent` skills, and `~/.btwhooks/messages.json`, which no repo tracks.
- [ ] The change is deployed, and a sunset prompt built afterwards shows the new text.
