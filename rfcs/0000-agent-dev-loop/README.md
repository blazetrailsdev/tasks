---
rfc: "0000-agent-dev-loop"
title: "Agent dev loop: slim CLAUDE.md, fast parity:changed, less tool overhead"
status: draft
created: 2026-12-16
updated: 2026-12-16
owner: "@deanmarano"
packages: [parity, scripts]
clusters:
  - claude-md-slim
  - parity-changed-speed
  - local-tool-overhead
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — Agent dev loop: slim CLAUDE.md, fast parity:changed, less tool overhead

## Summary

Three fixes to the agent dev loop, both measured over the 250 most recent merged trails PRs with an agent session (trailmap audits `dev-tooling-time` and `claude-md`, 2026-12-16):

- **Part 1 — CLAUDE.md.** The root `CLAUDE.md` is 2,206 lines (18,623 words, about 25k tokens), loaded whole by every session. Cut it to the rules every session needs (≤ 4,000 words), move narrow rulings to topic docs, delete ruling provenance and "Moved to" tombstones, and fix the comment-rule contradiction.
- **Part 2 — `parity:changed`.** A rerun of `pnpm parity:changed`, which the pre-push hook requires, re-measures every changed package even when only one changed since the last pass. Record a pass per unit, with explicit invalidation, so that a rerun measures only what changed. The structural rewrite of the path belongs to RFC 0285, not to this RFC.
- **Part 3 — local tool overhead.** Agents spent about 253h of Bash wall time across the sample. Four tools have a fixed cost per call that dominates: vitest (50h), `pnpm build` (20h), the `tasks` CLI (15h) and `git commit` hooks (11h). Cut each one's per-call overhead.

## Motivation

### Part 1 — CLAUDE.md

- **A contradiction costs time.** `CLAUDE.md:58` names `no-freeform-comments` only at the end of a sentence about receipt tags, while `:472` says "Only add comments for non-obvious context". The rule fired in 84/250 sessions, 130 times, costing about 6.5h to clear. Agents name it in their own messages only 5 times: they write the comment, then delete it.
- **Provenance is noise.** 44 lines are "Ruled by the operator on …", "(trails#N)" or similar history. They carry no instruction; history belongs in `docs/claude-md-decision-history.md`.
- **Tombstones.** 33 sections are only "Moved to `packages/<pkg>/CLAUDE.md`; unchanged, heading kept for citations". They exist because 117 code citations (`CLAUDE.md, "Section"`) name them.
- **Narrow sections dominate.** About 8,000 words (around 45%) are single-mechanism or single-package rulings cited in 0–15 of the 250 sessions. Examples: Runtime facts Node does not expose (898 words, 13 sessions), importmap/propshaft and Vite (834 words, 9), A Ruby module is a JS object or a JS class (819 words, 7), Call-time constant resolution (804 words, 7), Ruby protocol methods (595 words, 2), Method visibility (543 words, 5), Ruby Strings (508 words, 3).
- **Everyday rules are buried.** Worktrees, no subagents, draft PRs, `/link`, no CI polling, push once per round, no full suite, the LOC ceiling, no attribution and no stacking are spread through 1,600 words of "Working in this repo" and "Conventions".

### Part 2 — `parity:changed`

Asked to push a 45-package change, an agent answered: "The pre-push hook refuses the push until that check has run on all 45 packages … within about 20 minutes." Across the 250 sessions, `parity:changed` took 18.7h (987 runs, median 46s, p90 142s). Part of that sample predates trails#11423.

Prior work owns most of this problem:

- RFC 0380 `parity-changed-slowdown-is-explained` (done, trails#11423) measured the per-package cost and partly fixed `class-paths`. It also tried sharing one whole Ruby extraction between packages and dropped the idea: every gate then parses a 55 MB manifest, and thor went from 14.5s to about 21.5s.
- RFC 0285 `parity-check-changed-scopes-in-process` (ready, under a draft RFC) replaces `changed.ts` → `scoped-comparison.sh` with a one-process runner that computes the closure from a fact index and re-extracts only the affected shards. Its baseline stories (`parity-baseline-wall-time-and-memory`) own the per-gate measurement of a wide run.

What neither covers is the rerun. `parity:changed` writes one `Result` (`{ tree, failed }`), and `pre-push.ts` `unmeasured` compares each `packages/<dir>` with that one tree. So an agent that fixes one package re-measures every changed package, often several times per session (about 4 runs per session in the sample).

### Part 3 — local tool overhead

Measured per call at `7ab5d2a92d` (trailmap audit `dev-tooling-time`):

| Tool         | sample total       | median | fixed cost found                                                                                                                                                                                 |
| ------------ | ------------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `vitest run` | 50.1h / 3,818 runs | 26s    | A one-file ruby-compat run takes about 20s, of which about 10s is transform and 4.5s setup, because `otherSetupFiles` loads ActiveRecord, nokogiri and mail setup for every `other`-project file |
| `pnpm build` | 20.3h / 1,102      | 54s    | `build-templates.mjs` reruns all 16 steps on an unchanged tree (13.4s)                                                                                                                           |
| `tasks`      | 15.3h / 2,033      | 6.1s   | `bin/tasks` transpiles `src/cli.ts` with tsx on every call (5.6s; 7.0s through `pnpm`)                                                                                                           |
| `git commit` | 11.1h / 1,811      | 10.5s  | lint-staged plus the `parity staged` arms; which part dominates is unmeasured                                                                                                                    |

These wall times include contention: load average was 22–38 during measurement, and the same vitest command ranged from 21s to 55s.

## Design

### Part 1 — CLAUDE.md

1. **One comment rule.** Replace `:472` and the `:58` clause with one bullet in the workflow list. The bullet names every kind of comment `packages/parity/eslint/no-freeform-comments.mjs` keeps (the repo JSDoc flags and their reasons, plus tool directives such as `eslint-*`, `@ts-*`, `boundary:`, `PERMANENT-SKIP:` and `BLOCKED:`), and the trees `eslint.config.mjs` exempts.
2. **No provenance.** Delete every ruling and PR-history sentence. Anything worth keeping moves to `docs/claude-md-decision-history.md`.
3. **Citation guard, then no tombstones.** First add a guard test, registered in `pnpm guards`, that every `<file>.md, "Heading"` or `§ "Heading"` citation in the repo resolves; at `7ab5d2a92d` there are 827 citations. Then delete the 33 pointer sections, after confirming that any rule text below a pointer is present in its target, and rewrite the citations.
4. **Topic split.** Move each mechanism or scoping section verbatim. A section cited only from one package goes to that package's `CLAUDE.md`; every other section goes to `docs/porting/<topic>.md`.
5. **Condense what stays.** Moving sections alone leaves about 9,900 words, because the always-loaded sections are themselves long: Fidelity 2,719 words, Working in this repo 1,540, Before you open the PR 812, Conventions 671. Condense them:
   - Fidelity: the idiom tables (~1,540 words) plus ~500 words of prose;
   - Workflow: one list of ~700 words, with the Task-state table kept;
   - Before you open the PR: one line per step, ~250 words;
   - Index: ~300 words.

   That totals about 3,800 words. Rewording is allowed here; dropping a rule is not, and the PR maps each old bullet to its new line.

### Part 2 — `parity:changed`

1. **A recorded pass per unit.** `Result` is keyed by the unit `plan()` runs. Each entry records a pass or a failure, and the inputs it was measured against: the unit's own `lib`/`test`/`parity` trees, its mixin closure, `ruby-compat` and `activesupport`, `packages/parity`, the `parity.config.ts` files, `vendor/sources.lock.json` and `vendor/sources.ts`, and the runner scripts `scripts/ci/scoped-comparison.sh` and `scripts/ci/bg-gates.mjs`. Only a pass whose inputs are unchanged is skipped. The repo-wide `reasons` and `legacy` gates, which `steps()` attaches to the first unit, still run whenever any unit runs or is skipped. `pre-push.ts` accepts a directory once every unit mapped to it has a valid pass. Story: `parity-changed-per-package-results`.

This is an interim fix to the old path. It is dropped at RFC 0285's cutover, unless the new runner adopts the same rule.

### Part 3 — local tool overhead

1. **Template steps skip unchanged inputs** (`build-templates-skips-unchanged-inputs`): a content-hash cache over each step's declared inputs. This completes the cache that RFC 0380's concurrency story left open.
2. **Light vitest setup for runtime packages** (`vitest-runtime-packages-skip-heavy-setup`): map each heavy setup file to the packages that need it, and stop applying it to the others.
3. **A tasks CLI without per-call transpile** (`tasks-cli-starts-without-tsx-transpile`): a prebuilt entry or native type stripping, in the tasks repo.
4. **Measure the commit hooks, then cut** (`commit-hook-cost-is-measured-and-cut`): time each part, then fix the largest without letting a generated file go stale.
5. **`pnpm exec`, not `npx`** (`agents-run-tools-with-pnpm-exec-not-npx`): 2,571 `npx` calls in the sample all ran workspace tools. `npx` costs about 0.6s more per call, and can silently download the latest version from the registry (seen once, with `prettier@3.10.2`).
6. **Pinned versions in every agent shell** (`agent-shells-resolve-repo-tool-versions`): outside the worktree, asdf falls back to node 26.15.0 and pnpm 10.27.0 instead of the `.tool-versions` pins. Some shells lose node entirely (16 "not found" errors), and 10 sessions hard-coded `~/.asdf/installs/...` paths as a workaround.

## Non-goals

- **Dropping or changing a rule.** Part 1 moves, condenses and deletes provenance. Every instruction survives, possibly reworded (Design step 5).
- **Slimming the package CLAUDE.md files.** They load only when a session works in that package; revisit after Part 1 lands.
- **Restructuring `parity:changed`.** RFC 0285 owns that. Part 2 changes only what a rerun skips.
- **Manifest query commands to replace ad-hoc python.** The audit found the 26.5h of `python3` calls are mostly file edits, not queries. Lookups are covered by RFC 0285 `parity-explain-absorbs-rails-find`.
- **Host concurrency limits.** Agent spawning lives in btwhooks, outside trails and tasks. Part 3 reduces the load at its source instead.

## Alternatives considered

- **Keep the tombstones and delete only the provenance.** That leaves 33 sections that carry no instruction, and every later move adds more.
- **Cite sections by URL.** URLs break when a file moves; a heading plus a resolving guard is checkable.
- **Move sections verbatim without condensing.** That stops at about 9,900 words, since the always-loaded sections are the bulk.
- **One `scoped-comparison.sh` call over a package set.** The shared artifacts (`ts-api.json`, `api-comparison*.json`, `call-mismatches*.json`) are not package-named, and `scopeOf`, `class-paths` and `scopeMismatch` assume one package. RFC 0380 also measured a shared whole extraction as slower per gate (thor 14.5s → about 21.5s). RFC 0285's in-process runner is the structural fix.
- **Fall back to CI's unscoped `rails-comparison` stack past N packages.** It exists (51 gates), but costs about 818s cold, more than most scoped runs it would replace.

## Rollout

1. Part 1, docs only, independent of each other: `claude-md-one-comment-rule`, `claude-md-drop-ruling-provenance`, and `claude-md-citation-guard` (code).
2. `claude-md-drop-tombstones`, after the guard.
3. `claude-md-move-porting-mechanism-sections` and `claude-md-move-scope-and-runtime-sections`, after the tombstones.
4. `claude-md-condense-always-loaded-sections`, last.
5. Part 2, independent of Part 1: `parity-changed-per-package-results`.
6. Part 3, each story independent: `build-templates-skips-unchanged-inputs`, `vitest-runtime-packages-skip-heavy-setup`, `tasks-cli-starts-without-tsx-transpile`, `commit-hook-cost-is-measured-and-cut`, `agents-run-tools-with-pnpm-exec-not-npx`, `agent-shells-resolve-repo-tool-versions`.

## Verification

- `wc -w CLAUDE.md` ≤ 4,000 (from 18,623).
- `grep -cE "Ruled by|ruled by the operator|^Moved to|^Ratified in" CLAUDE.md` = 0.
- The citation guard is green in `pnpm guards`.
- In a re-run of the `claude-md` audit over the next 250 merged-PR sessions, `no-freeform-comments` fires in under 10% of sessions (from 34%).
- Rerunning `parity:changed` after editing one of three changed packages measures only that package's unit.
- On an unchanged tree, `scripts/build-templates.mjs` takes under 2s (from 13.4s).
- A one-file ruby-compat vitest run has a Duration under 5s (from about 20s).
- `tasks where` takes under 1s (from 5.6s).
- In a re-run of the `dev-tooling-time` audit over the next 250 sessions, the combined total for vitest, build, `tasks` and `git commit` falls by at least a third (from 96.8h), noting the host load at the time.

## Open questions

None. Design Part 1 step 4 settles where a moved section goes.

## Changelog

- 2026-12-16: initial RFC.
- 2026-12-16: review round 1. Part 2 narrowed to per-unit results (the structural fix stays with RFC 0285; prior art from RFC 0380 cited). Part 1 gains a citation guard, a separate tombstone story, two move stories and a condense story, sized to reach 4,000 words. Comment-rule wording follows the rule's source. Open question resolved.
- 2026-12-16: review round 2. Part 2 invalidation inputs completed; the comment-rule story cites `KEPT_TAG_NAMES` / `DIRECTIVE_RE`; the stale open question was removed.
- 2026-12-16: Part 3 added (local tool overhead from the `dev-tooling-time` audit: build template cache, vitest setup, tasks CLI startup, commit hooks). The audit's query-command and concurrency items are recorded as non-goals.
- 2026-12-16: Part 3 adds `pnpm exec` over `npx`, and pinned tool versions in agent shells.
