---
rfc: "0382-surfaced-deviations-into-package-rfcs"
title: "Move the surfaced-deviations backlogs into the package RFCs"
status: active
created: 2026-12-14
updated: 2026-12-14
owner: "@deanmarano"
packages:
  - "scripts"
clusters:
  - filing
  - migration
---

# RFC 0382 — Move the surfaced-deviations backlogs into the package RFCs

## Summary

Every trails package now has a standing RFC with `status: backlog` (tasks#419, trailmap#264, trailmap#268). The older `*-surfaced-deviations` RFCs do the same job and still receive new stories every day. This RFC sends new filing to the package RFCs, moves the 604 drafts in the five old RFCs that are still active, then their `blocked` stories and the `ready` stories that wait on unfinished deps, lets their claimable stories finish where they are, and closes the five. It also empties and closes `0123-blocked-convergence-holding`, which parks blocked work from every package in one RFC.

## Motivation

The package RFCs were created on 2026-12-10 without a plan for the old ones. Counts below are from `tasks.db` on 2026-12-14.

| RFC                |   draft |  ready | blocked | done or closed |
| ------------------ | ------: | -----: | ------: | -------------: |
| 0141 actionpack    |      43 |      5 |       7 |            338 |
| 0142 trailties     |     159 |      3 |       6 |            406 |
| 0154 ruby-compat   |     295 |      5 |      13 |            205 |
| 0158 activesupport |       5 |      6 |       8 |            275 |
| 0189 activerecord  |     102 |      1 |       4 |            447 |
| **Total**          | **604** | **20** |  **38** |      **1,671** |

The other surfaced-deviations RFCs (0023, 0124, 0134, 0155, 0214, 0257) are already `closed`.

- **Two homes for the same work.** A reader looking for a package's open work has to check its package RFC and a bucket.
- **Filing still goes to the old home.** trails' `CLAUDE.md`, both worker prompts, three live webhook messages and the post-merge-findings skill all name `<package>-surfaced-deviations`. At least eight stories were filed there on 2026-12-14 alone.
- **The buckets hold other packages' work.** Of the 362 drafts that name one package, 89 name one other than their bucket's: 11 by tag, 78 only by the paths they cite. The 362 spread over 37 package RFCs.

An earlier design, [Package Backlogs Plan](https://claude.ai/artifact/XaayTCsYm4i83Nn87dpFqD) (2026-12-09, private to the owner), covered this migration. The package RFCs shipped in a simpler form than it proposed, so this RFC keeps the parts that still apply and records where it differs.

## Design

### The queue rule stays as shipped

`claimable()` (`src/ranking.ts`) takes `ready` stories from `active` RFCs only. A story in a package RFC never reaches the queue; it is spawned by hand, singly or with "Spawn batch". That was the request behind tasks#419, and it decides what can move:

- **`draft` moves.** A draft is not claimable in either home, so nothing is lost.
- **Claimable `ready` stories stay** until they land. In a package RFC they would show as `draft` (`effectiveStoryStatus`, `scripts/validate-lib.mjs`) and drop out of the queue without an error.
- **`ready` stories that wait on an unfinished dep move.** They are not in the queue today. Most wait on drafts that now sit in package RFCs, so they would hold a bucket open indefinitely. Once their deps clear they are spawned by hand.
- **`blocked` moves**, after the drafts. Most of these stories wait on an owner or operator decision, so a person is already involved when the blocker clears. That person spawns the story by hand, or moves it to an active RFC to put it in the queue. The move keeps the status and the `blocked-by` note.
- **0123's `ready` stories move too.** See [The blocked holding RFC](#the-blocked-holding-rfc).

### Filing changes first

Until filing changes, each moved story is replaced by a new one. Every place that names the old buckets as a filing target changes to the package RFC: the RFC with `status: backlog` whose directory is `<number>-<package>`. A best-fit active RFC is still preferred, as now. The sunset prompt changes too: it only lets a draft move to another active RFC.

`tasks new` and `tasks rehome` then refuse the five retired RFCs. This guard is needed because the five stay `active` while their last stories finish, so the existing terminal-RFC check does not apply. The refusal names the package RFC to use. The current refusal message (`src/authoring.ts:359`) still suggests `0023-surfaced-deviations`, which is closed.

### Trailmap reads both homes

`/packages/:name/deviations` finds open stories by matching `%-surfaced-deviations` (`app/controllers/packages-controller.ts:506`). A moved story would disappear from that page, so the page reads the package RFC as well before anything moves. The Rails twin changes with it.

0158 is the exception in naming: its id is `0158-activesupport-assertion-surfaced-port-bugs`, so that page has never listed its stories, and a search for `surfaced-deviations` misses it. Its ready and blocked stories stay off the page, as today, and remain on the package's Work tab. Its drafts appear once they move. Every list in this RFC names the five by number for this reason.

### Choosing a destination

A story goes to the package it is about, not to its bucket's package. [destinations.md](destinations.md) is a snapshot of the proposal for all 604 drafts:

| Evidence                                           | Drafts | Handling             |
| -------------------------------------------------- | -----: | -------------------- |
| One `packages:` tag                                |     67 | move                 |
| No tag, cited paths name only the bucket's package |    217 | tag, then move       |
| No tag, cited paths name only another package      |     78 | read, tag, then move |
| Cited paths name several packages                  |    168 | decide by hand       |
| No package path cited                              |     48 | decide by hand       |
| Several tags                                       |     24 | decide by hand       |
| Tagged `scripts`, which has no package RFC         |      2 | open question 2      |

A cited path shows what a story mentions, not always what it is about. In a random sample of 20 from each path row, judged by title and opening lines, the 217 row had no wrong destination and the 78 row had about five. `ruby-compat-random-new-bytes`, for one, is placed in web-push because that is the caller it cites. So all 78 are read before they move. Where a story spans packages, the one whose code changes is its home. A story that is already fixed or no longer true is closed instead of moved.

### Tagging before moving

An untagged story inherits its RFC's `packages:` list, and `rehome` widens the destination's list when a moved story names a package it lacks. Moved untagged, a draft would therefore pick up packages it has nothing to do with, and ringo batches and counts CI by that list (btwebooks `webhook/lanes.go`). So each untagged draft gets its own `packages:` first. That field is markdown-owned, so the tags go in by PR, and the PR diff is where the inferred destinations are reviewed. The first tag is the destination.

### Moving

`pnpm tasks rehome <ids…> --to <rfc>` does the move. It keeps ids, deps, claims and history, widens the destination README's `packages:` and `clusters:`, validates before touching a file, and pushes one commit per call. It accepts one destination per call, so each package is one batch. No new tooling is needed. The calls go through the main checkout and push to `main`, so they run one at a time.

### Links to moved stories

A move changes a story's path, so a link to the file breaks. On 2026-12-14 one published link points at a draft that moves: `packages/website/docs/guides/error-reporting.md:143` in trails, to `bootstrap-initialize-error-reporter`. trailmap's `rails/DEVIATIONS.md:295` names another by its bucket. Each moving story searches again and updates what it finds. trailmap's captured fixtures also hold these paths and stay as they are.

### Drafts a ready story waits on

Twelve drafts in the five RFCs are a dep of a `ready` story, so that ready story cannot be claimed today. Moving the draft does not change this, but it does remove the option of readying it into the queue. They are marked "held" in `destinations.md`. Each is either marked `ready` where it is, or moved and spawned by hand.

### The blocked holding RFC

`0123-blocked-convergence-holding` collects blocked stories from RFCs that closed around them. Counts are from `tasks.db` on 2026-12-14:

| Status   | Stories |
| -------- | ------: |
| blocked  |     130 |
| ready    |      25 |
| draft    |       7 |
| **Open** | **162** |

It has the same flaw as the buckets: a package's blocked work is not listed with the package. It also still takes new stories, seven of them between 2026-12-06 and 2026-12-14. The btwebooks sunset prompt is one source: it sends blocked stories to 0123 by name (`holdingRFCID`, `webhook/spawnloop.go:2179`). That prompt changes first, because a sunset would fail once the CLI refuses 0123. Then `tasks new` and `tasks rehome` refuse it, and all 162 move:

- **Package work** goes to the package RFC.
- **trailmap and ringo work** goes to `0136-trailmap`, which is active. Its ready stories stay claimable there once their deps clear.
- **`scripts` work** follows open question 2.

All 25 ready stories wait on an unfinished dep, so moving them takes nothing out of the queue on the day. Afterwards, one in a package RFC shows as `draft` and does not enter the queue when its deps clear. Each therefore goes to a best-fit active RFC where there is one, and otherwise to the package RFC for a hand spawn. One that has become claimable by then stays until it lands.

Tags need more care here than in the buckets. Some name the trails package a trailmap story uses, not the code it changes: `move-the-work-queues-into-the-database` is tagged `activerecord`.

Blocker notes go stale, so they are checked before the move: a finished story is then closed, not tagged and moved. Nothing is marked `ready` until it has moved. A story marked `ready` while it is still in 0123 enters the queue there, and a claimable story does not move, so it would hold 0123 open. The checks are split into batches: activerecord, trailmap and ringo, and the other packages. A fourth batch covers the 38 stories that left the buckets on 2026-12-14 unchecked. Each batch closes what is finished, corrects notes that are wrong, readies what has cleared once it has moved, and adds what needs a ruling to [rulings.md](rulings.md).

No story has a `deps-rfc` on 0123, so closing it satisfies nothing early.

### Closing the old RFCs

An RFC closes itself when its last story is done or closed, and `rehome` runs the same check on the RFC it emptied. So each bucket, and 0123, reaches `closed` with no extra step.

The earlier plan marked them `superseded`. That does not fit: `superseded-by` takes one target and a bucket splits across many packages. A `deps-rfc` is also satisfied only by `closed`, and `writebook-adopts-app-parity` has one on 0142. That edge stands for two 0142 stories, `writebook-enroll-in-parity-api` and `writebook-parity-app-in-ci`, both still drafts. Once they move, 0142 could close without them landing, so `triage-trailties-remaining-drafts` first replaces the edge with `deps` on those two.

## Non-goals

- **Changing the queue rule:** see open question 1.
- **0127 and 0025:** the earlier plan also split these two by package. They are tooling backlogs, not surfaced-deviations buckets or a holding RFC. A separate RFC if wanted.
- **Archiving finished stories:** the 1,671 finished stories stay in their RFCs as their record. The earlier plan's `tasks archive` is independent of this move.
- **Requiring a package on every new story:** useful, but this migration only tags what it moves.
- **Working the moved stories:** moving a draft does not approve it.

## Alternatives considered

- **Move every open story at once:** one step, but takes the buckets' claimable stories out of the queue.
- **Move each bucket whole into its namesake package RFC:** no judgement needed, but misfiles up to 89 stories that name one other package, plus some of the 242 undecided and keeps the buckets' main flaw.
- **Change the buckets to `status: backlog` in place:** leaves two standing RFCs per package, and the hourly `package-backlogs` job recognises only `<number>-<package>` directories.
- **Stop filing and let the buckets drain:** 604 drafts do not drain on their own; nothing marks them ready.

## Rollout

1. Filing — `trails-docs-name-package-rfcs`, `agent-prompts-name-package-rfcs`, then `tasks-cli-refuses-retired-buckets`.
2. Readers — `trailmap-deviations-page-reads-package-rfcs`. Can run alongside phase 1.
3. Moves — `tag-single-package-drafts`, `rehome-single-package-drafts`, then the three triage stories in any order: `triage-ruby-compat-remaining-drafts` (124 drafts), `triage-trailties-remaining-drafts` (5) and `triage-activerecord-actionpack-activesupport-remaining-drafts` (5).
4. Blocked work — `sunset-prompt-sends-blocked-stories-to-package-rfcs`, `tasks-cli-refuses-blocked-holding-rfc`, `tag-holding-stories`, then `rehome-holding-stories`. The checks, `check-blockers-activerecord-from-0123`, `check-blockers-trailmap-from-0123`, `check-blockers-other-packages-from-0123` and `check-blockers-moved-from-buckets`, read and correct the notes before the move, and mark cleared stories `ready` after it.
5. Close — `surfaced-deviations-rfcs-close`.

Each phase is safe to stop after.

## Verification

- `draft` stories in 0141, 0142, 0154, 0158 and 0189: 604 → 0. A held draft readied in place counts as `ready`.
- `blocked` stories in those five: 38 → 0.
- Open stories in 0123: 162 → 0, and none filed there after phase 4 starts.
- Moved stories without their own `packages:`: 0.
- Stories filed into those five after phase 1: 0.
- Claimable stories lost from the queue by a move: 0.
- Cleared stories still `blocked` after the move: 11 → 0.
- All five RFCs and 0123 `closed`.

## Open questions

1. **Should `ready` stories in a package RFC be claimable?** The earlier plan said yes, ranked by the RFC's priority. The later request, and what shipped, says no. Recommendation: keep it as shipped. The cost is that 604 drafts are then only ever spawned by hand or pulled into an active RFC. If the answer changes to yes, the buckets' ready stories can move too and phase 5 finishes at once.
2. **Where do `scripts` stories go?** `scripts` is a valid tag but not a package, so it has no package RFC. Recommendation: `0332-parity` for parity tooling, and the best-fit active RFC for the rest.
3. **What happens to blocked stories that never unblock?** Answered 2026-12-14: they move to their package RFCs in phase 4, so none holds a bucket open.

## Changelog

- 2026-12-14: initial RFC
- 2026-12-14: tags applied to 475 drafts from a list regenerated that day, and six drafts closed as already fixed or superseded (their files stay untagged and say `draft` until the next export, since `status` is database-owned). The other 124, all in 0154, wait for `triage-ruby-compat-remaining-drafts`. The tags replace the proposals in `destinations.md`, which stays as the snapshot it was.
- 2026-12-14: blocked stories now move to the package RFCs instead of staying, which answers open question 3. `0123-blocked-convergence-holding` comes into scope, with stories to empty it and to check the moved blockers.
- 2026-12-14: the 38 blocked stories in the five buckets moved to eleven package RFCs, with their status and blocker notes unchanged. Their blockers were not re-checked.
- 2026-12-14: the 10 ready stories in the buckets that waited on an unfinished dep moved too, and 0141 closed. 0142, 0158 and 0189 each wait on one story to land; 0154 waits on two and on its drafts.
- 2026-12-14: the last 124 drafts in 0154 decided: 119 tagged to move to 17 RFCs, and five closed as already fixed or duplicates. Parity tooling goes to `0332-parity`, per open question 2. Neither held draft stays behind. `location-to-s-renders-ruby-frame-format` no longer holds `thread-each-caller-location`, whose dep on it was removed because the half it needed has landed. `model-test-extenders-include-model` moves to `0295-activemodel` for a hand spawn: it is about 460 test classes, so it needs a PR per package, and `model-is-an-includable-concern` stays unclaimable until then.
- 2026-12-14: the blockers of all 0123 stories and of the 38 that left the buckets were checked before the 0123 move instead of after it, so finished stories were closed instead of tagged and moved. Fourteen closed; eleven more have cleared, and are marked `ready` only where they land. What waits on a decision is in `rulings.md`. Every story left in 0123 is tagged, and the CLI refuses 0123.
