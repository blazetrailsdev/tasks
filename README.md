# blazetrailsdev/tasks (next)

RFCs and structured work tracking for [`blazetrailsdev/trails`](https://github.com/blazetrailsdev/trails).

Successor to the git-as-database tasks repo. Story **state** lives in SQLite,
reached through trails' own ActiveRecord; **prose and structure** stay in
markdown under `rfcs/`, reviewed via PR.

## Why the split

The old repo used git as both its transaction log and its event store: every
status flip was a `pull --rebase` → commit → `push` race guarded by an advisory
lock file, and burndowns were reconstructed by parsing 27k commit subjects.
Transactions and event logs both want a real store. Prose does not.

## Field ownership

Frontmatter fields are partitioned into two sets with **exactly one authority
each**, and the sets are disjoint — so this is not bidirectional sync and
cannot conflict.

| Owner        | Fields                                                                                             | Written by               |
| ------------ | -------------------------------------------------------------------------------------------------- | ------------------------ |
| **Markdown** | `title`, `rfc`, `cluster`, `deps`, `deps-rfc`, `est-loc`, `packages`, body prose                   | humans/agents via PR     |
| **DB**       | `status`, `pr`, `claim`, `assignee`, `blocked-by`, `closed-reason`, `updated`, `priority`, `stage` | the CLI's mutation verbs |

- **`est-loc` is capped** at `pr_max_loc` in `config/limits.json`, the per-PR
  ceiling workers are given. That file is the only place the number is written;
  anything else that needs it reads it from there. An RFC whose stories are
  deliberately cut as working increments larger than one ceiling-sized PR may
  lift it for its own stories with `max-est-loc: N` in its README frontmatter;
  the README must then also say so in prose, since the worker's PR ceiling has
  to follow.
- **`tasks ingest`** (git → DB) upserts only markdown-owned columns. It is the
  sole creator and deleter of rows. Frontmatter `status` and `priority` are
  honored **on insert only**, as birth seeds — never as sync values.
- **`priority` is DB-owned** (`DB_OWNED` in `src/ingest.ts`, asserted by
  `src/priority-ownership.test.ts`). Set it with `tasks priority <id> <n>`.
  It used to be markdown-owned while the verb wrote the DB, which made every
  priority an agent set silently temporary — export never carried it out and
  the next ingest reverted it. Editing `priority:` in a story file still does
  nothing durable.
- **`stage` is DB-only** (RFC 0232): the stage an agent reports for its
  story, `drafting` or `self`, set with `tasks stage <id> <drafting|self>`.
  It covers the one transition trailmap's dashboard cannot derive from the
  PR, Drafting to Self review. It is the claiming agent's report, so every
  status change except `blocked` and `claimed` clears it: `release` and a
  move to `draft`/`ready` (the claim goes), `in-progress` and `done` (the
  PR's facts take over), and `close`. The verb accepts a story in any
  status. It is never exported to markdown, and `tasks show` reads it from the row.
- **An RFC README is markdown-owned except `priority`.** Its `status:` and the
  rest of its frontmatter move by PR, but its `priority:` (inherited by every
  story without one of its own) is DB-owned like a story's: set it with
  `tasks rfc-priority <rfc> <n|clear>`. A new README's `priority:` seeds the
  row on insert; after that ingest ignores it and export mirrors the DB value
  back into the file.
- **`tasks export`** (DB → git) writes only DB-owned fields, batched hourly into
  a single commit. Never in the mutation path.
- CI **rejects any PR that edits a DB-owned field**, so a hand-edited
  `status: done` fails loudly instead of being silently ignored at ingest.
  That includes a `priority:` line in an existing RFC README. Only
  modifications are checked, so a NEW story or README may carry birth seeds
  (`status:`, `priority:`) without tripping it.

## Closing a story that trails still cites

trails' CI fails on a comment that promises work in a story that is `done` or
`closed`. So `tasks done`, `tasks close` and `tasks status-set` to either status
list on stderr each `file:line` where trails' `origin/main` names the story. The list is a warning: the verb has already
completed, and its exit status does not change. Repoint or remove the citations
that promise work; a history note may stay. The checkout searched is `$TRAILS_DIR`,
else the one around the cwd, else `~/github/blazetrailsdev/trails`, as last fetched.

## The atomic claim

There is no lock file. A claim is one conditional update, and the affected-row
count is the race resolution:

```sql
UPDATE stories SET status='claimed', assignee=?, claim_at=?
 WHERE id=? AND status=? AND assignee IS NULL
```

`status` is `ready`, or `claimed` for a row nobody holds. Zero rows affected
means another agent won the race; the CLI exits 3. A story already held when the
claim starts exits 2.

## Rechecking blocked stories

`tasks stale-blockers` lists each blocked story whose `blocked-by` names only
merged PRs. It changes nothing: a merged PR may be cited as evidence rather than
as the blocker, so check each story before you ready it.

## Package RFCs: the `backlog` status

Every trails package has one RFC with `status: backlog`, named for the package
alone (`rfcs/0301-arel`, title `arel`, cluster `packages`). It holds work on
that package that no RFC has taken up yet. trailmap lists them under the
Packages tab of `/rfcs`, and their open stories under the Packages filter of
`/backlog`.

- **It never closes.** Auto-close acts only on an `active` RFC. A standing
  backlog kept as `active` closes itself as soon as its last story lands:
  RFC 0023 went `active` → `closed` in a state sync (be8d4cbb0).
- **It never feeds the ready queue.** `claimable` requires an `active` RFC, so
  its stories are spawned by hand, one at a time, with "Spawn worker" on
  trailmap's story page.
- **It has no lifecycle moves.** `rfc-status` won't move one, or move any RFC
  into `backlog`. A story that grows into a body of work is rehomed into an
  RFC of its own (`tasks rehome <id> --to <rfc>`).
- **New packages get one automatically.** `scripts/package-backlogs.mjs
--trails <checkout>` files one for each package without one, with the next
  free number. A package is covered when a `backlog` RFC's dir is
  `<number>-<package>`; `packages:` is not the key, because `tasks new
  --packages` and `tasks rehome` widen it. `.github/workflows/package-backlogs.yml` runs it hourly against
  trails `main`, so these README files skip the 0000-placeholder and
  `finalize-rfc` step and do not follow `rfcs/0000-template`: they hold no
  design, only stories.
- **A package in its own repository gets one by hand.** The script reads only
  trails' `packages/`. `rfcs/0444-sidekiq` is the first, and ringo's
  `STORY_REPOS` must route it to that repository.

## trails is tracked from main, continuously

This CLI depends on trails, and the agents it dispatches are the ones editing
trails. That is a deadlock waiting to happen: consuming trails from the live
checkout means a broken trails `main` wedges the CLI that dispatches the agent
who would fix it.

The old answer was a static pin, which traded the deadlock for unbounded
staleness — it reached **538 commits behind** — and defeated the second half of
RFC 0136: trailmap is meant to be the _proving ground_ for trails, and a
proving ground that stale proves very little.

The answer now keeps both properties. `vendor/` still holds immutable packed
tarballs and `vendor/TRAILS_PIN` still records the SHA, so the installed bytes
are always a named commit and `git revert` of a bump is still the one
deliberate action that returns to a known-good state. What changed is that the
bump happens by itself, and only ever after the bytes have been proven:

```bash
pnpm trails:track     # scripts/track-trails.sh — the whole job, cron-safe
pnpm trails:status    # which trails am I on, how far behind, did the last run fail?
pnpm smoke            # the gate, on the currently installed trails
```

`track-trails.sh` builds trails main in a tracking clone of its own, vendors
and installs it in a **scratch worktree**, and runs `pnpm smoke` there. A red
trails main dies at that step, having touched nothing the fleet runs. Only a
candidate that passed is applied to this checkout — where it is installed and
smoked a second time, with a rollback to the previous pin if that fails — and
only then committed and pushed.

`pnpm smoke` is what "proven" means: connect, migrate, write through the
models, run the ready queue, and finally invoke `bin/tasks ready --json` as a
subprocess so the packaged `dist` is exercised the way an agent invokes it. CI
runs it too, so a hand-edited `vendor/` is held to the same bar and the gate
cannot rot between bumps.

**Failures are surfaced, never swallowed.** A held pin is the failure mode that
used to be invisible, so a failed run exits non-zero, records itself where
`pnpm trails:status` reads it back, and writes a ready-to-file story body with
the `pnpm tasks new` command to file it — per RFC 0136, a trails gap this
application hits is supposed to _become_ a story against the framework.
`pnpm trails:status` escalates to a non-zero exit once a failed run has held
the pin for more than 48h.

**Where the schedule lives: the host's crontab**, not btwhooks — promotion
writes the main checkout's `node_modules`, which the btwhooks container
bind-mounts, so the job must not run inside it. `scripts/track-trails-cron.sh`
is the entry; `scripts/track-trails-cron.sh --crontab`, run from the main
checkout, prints the line to install (hourly, at :17). It holds a lock so a
long build never overlaps the next hour's run, and it turns a failed run into
a GitHub issue on this repo titled "trails tracking is failing" — one issue,
commented on by each further failure and closed by the next success — because
cron's own report is mail nobody reads. A bump it makes is the
`chore(vendor): track trails <sha>` commit, so `git log --grep 'track trails'`
lists every move the job made. Each run also writes `pnpm trails:status` to
`trails-status.txt` in the main checkout's `.git`, beside `tasks.db`, and the
trailmap dashboard (`/dashboard`) shows it. A failed status run leaves the
previous snapshot in place.

Bumping by hand still works and is still a normal thing to do:

```bash
scripts/vendor-trails.sh              # re-pack from the trails checkout at HEAD
scripts/vendor-trails.sh ~/src/trails <ref>
pnpm install && pnpm smoke
```

`vendor-trails.sh` refuses to vendor when the checkout's HEAD is not the ref it
is recording, because packing reads the working tree — a pin that misdescribes
the installed bytes is worse than a stale one. `track-trails.sh` satisfies that
honestly with a detached checkout rather than working around it.

Never replace these with a `link:`/`file:` pointer at a working checkout: that
is the shape with no gate in front of it, and it is the deadlock.

## Editing this checkout

btwhooks fast-forwards this checkout whenever the repo is pushed, so it is not a
quiet place to work. It stashes a dirty tree before pulling and pops it after —
but a pop that conflicts is left in the stash, and an edit that vanishes
mid-keystroke reads as "nothing to commit, working tree clean" rather than as an
error.

Prefer a worktree (`scripts/start-worktree.sh <name>`) for anything non-trivial.
If you do edit here, commit in the same breath, and check `git stash list` if a
change seems to have evaporated. On Linux, a
`tasks` sync also puts there the edit held by a rebase that was killed before it
recorded its branch, as `tasks sync: autostash <sha> of an interrupted rebase`.
After any other killed rebase, and on macOS, the edit's commit is named only in
`.git/rebase-merge/autostash`: `git stash store <sha>` it before you remove that
directory.

## Requirements

Node 22.5+ for `node:sqlite` (pinned to 24.16.0 in `.tool-versions`). The
SQLite binding is the builtin — **no native modules** — which is what lets the
same host-installed `node_modules` run inside the musl-based btwhooks container.
Do not switch to `better-sqlite3`.
