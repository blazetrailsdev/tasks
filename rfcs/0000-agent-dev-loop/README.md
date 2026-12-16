---
rfc: "0000-agent-dev-loop"
title: "Agent dev loop: slim CLAUDE.md and fast parity:changed"
status: draft
created: 2026-12-16
updated: 2026-12-16
owner: "@deanmarano"
packages: [parity]
clusters:
  - claude-md-slim
  - parity-changed-speed
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — Agent dev loop: slim CLAUDE.md and fast parity:changed

## Summary

Two fixes to the agent dev loop, each measured over 250 merged-PR sessions. **Part 1** slims the root `CLAUDE.md`. **Part 2** makes `pnpm parity:changed`, and the pre-push hook that requires it, fast on a wide change.

### Part 1 — CLAUDE.md

trails' root `CLAUDE.md` has grown into a dumping ground: 2,206 lines, 18,623 words (about 25k tokens), 60 sections, edited in 252 commits in three months. Every agent session loads it whole. This RFC cuts it to the rules every session needs, under 4k words. Everything else moves to topic docs and package `CLAUDE.md` files that code citations already lead to. It also deletes ruling provenance and "Moved to" tombstones, and fixes the comment-rule contradiction that costs agents measurable time.

## Motivation

From the trailmap audits `claude-md` and `dev-tooling-time` (250 merged-PR sessions, measured 2026-12-16):

- **A contradiction costs time.** `CLAUDE.md:58` mentions `no-freeform-comments` only at the end of a sentence about receipt tags, while `:472` says "Only add comments for non-obvious context". The rule fired in 84/250 sessions, 130 times, at about 6.5h total to clear. Agents name it in their own messages only 5 times: they write the comment and then delete it.
- **Provenance is noise.** 44 lines are "Ruled by the operator on …" or PR history. They carry no instruction. The history belongs in `docs/claude-md-decision-history.md`.
- **Tombstones.** 33 sections exist only as "Moved to `packages/<pkg>/CLAUDE.md`; heading kept for citations". 117 code citations (`CLAUDE.md, "Section"`) target them.
- **Narrow sections dominate.** About 8,000 words (around 45%) are single-mechanism or single-package rulings cited in 0–15 of 250 sessions. Examples: Runtime facts (898 words, 13 sessions), Vite (834 words, 9), A Ruby module is a JS object (819 words, 7), Call-time constant resolution (804 words, 7), Ruby protocol methods (595 words, 2), Method visibility (543 words, 5), Ruby Strings (508 words, 3).
- **Everyday rules are buried.** Worktrees, no subagents, draft PRs, `/link`, no CI polling, push once per round, no full suite, LOC ceiling, no attribution and no stacking are spread through 1,600 words of "Working in this repo" and "Conventions".

## Design

1. **One comment rule.** Replace `:472` and the `:58` clause with a single bullet in the workflow list: no prose comments; a comment is a receipt tag or a listed JSDoc tag.
2. **No provenance.** Delete every "Ruled by the operator …" / "(trails#N)" / "operator decision" sentence. Dates and PRs worth keeping move to `docs/claude-md-decision-history.md`.
3. **No tombstones.** Delete the 33 pointer sections. Rewrite each citation to `packages/<pkg>/CLAUDE.md, "Section"` or `docs/<file>.md, "Section"`. Add a guard test asserting that every `<file>.md, "Heading"` citation in `packages/`, `scripts/` and `eslint*` resolves to a heading in the file it names, and register it in `pnpm guards`.
4. **Topic split.** Move each narrow section into `docs/porting/<topic>.md`, or into the package `CLAUDE.md` when it concerns one package, and rewrite its citations.
5. **Target shape** (≤ 4k words): Fidelity is the job (~500 words), the Ruby idiom tables, the Workflow list, Tasks (ownership table and verbs), Before you open the PR (one line per step, linking `docs/parity-gates.md`), and an Index with one link per topic doc.

## Part 2 — `parity:changed` on a wide change

### Motivation

An agent asked to push on a 45-package change answered: "The pre-push hook refuses the push until that check has run on all 45 packages … within about 20 minutes." Across the 250 sessions, `parity:changed` took 18.7h (987 runs, median 46s, p90 142s), and `parity:class-paths:check` had a median of 108s and p90 274s per run. The cost is structural, in `packages/parity/lib/changed.ts`:

- `steps()` (`changed.ts:103-117`) runs `scripts/ci/scoped-comparison.sh <pkg>` **once per changed package, serially**. Each run costs 20–30s at minimum.
- Each scoped run starts about a dozen `pnpm exec tsx` processes (api-compare, test-compare, class-paths, privates manifest, eslint), each paying Node, tsx and transform startup again.
- Repo-wide checks run per package. `class-paths.ts --check --package $pkg` (`scoped-comparison.sh:97`) repeats a walk that one unscoped pass answers for every package.
- `unitsOf` (`changed.ts:45-54`) assigns a non-source file in a unit folder to every unit in it, so a cross-package sweep fans out to dozens of units. CI runs the comparison unscoped once.

The pre-push cache (`pre-push.ts`, `unmeasured`) compares each package's `lib`/`test`/`parity` tree objects with the last measured tree, which is sound. The cost is that the measurement itself is N serial scoped runs.

### Design

1. **Collapse past a threshold.** When `plan().run.length` exceeds N (default 5, overridable by env), run the unscoped stack once, as CI does, and record every package as measured.
2. **Hoist repo-wide steps.** Class-paths check, Ruby manifest, naming-shape and privates manifest run once per invocation, not once per package.
3. **Bounded parallelism** for the remaining scoped runs: a pool of 3–4 workers, with output buffered per package.
4. **Per-package results.** `Result` records a measured tree per package, so after fixing one package a rerun measures only that package, and pre-push accepts the rest.

### Verification

- A 45-package change completes `parity:changed` in under 5 minutes on the dev host (from about 20).
- Across the next 250 sessions, `parity:changed` total wall time is ≤ 6h (from 18.7h).

## Non-goals

- **Changing any rule's substance:** this RFC moves and dedupes text; a ruling's content is unchanged.
- **Package CLAUDE.md slimming:** they are loaded only on demand; revisit after this lands.

## Alternatives considered

- **Keep tombstones, delete only provenance:** leaves 33 sections that carry no instruction, and the next move adds more.
- **Inline citations as URLs:** brittle across moves; a heading plus a guard is checkable.

## Rollout

1. `claude-md-one-comment-rule`, `claude-md-drop-ruling-provenance` (docs only, independent)
2. `claude-md-citations-resolve-guard-and-drop-tombstones`
3. `claude-md-split-narrow-sections-into-topic-docs` (after 2: it moves headings the guard checks)
4. Part 2, independent of Part 1: `parity-changed-collapses-to-unscoped-past-threshold`, `parity-changed-hoists-repo-wide-steps`, `parity-changed-parallel-scoped-runs`, `parity-changed-per-package-results`

## Verification

- `wc -w CLAUDE.md` ≤ 4,000 (from 18,623).
- `grep -c "Ruled by\|ruled by the operator\|^Moved to\|^Ratified in" CLAUDE.md` = 0.
- The citation guard is green with zero tombstone sections.
- A re-run of the `claude-md` audit shows `no-freeform-comments` firing in under 10% of sessions (from 34%).

## Open questions

- Should topic docs live under `docs/porting/` or as package `CLAUDE.md` sections where the topic spans packages?
