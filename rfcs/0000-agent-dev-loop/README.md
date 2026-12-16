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

Two fixes to the agent dev loop, both measured over the 250 most recent merged trails PRs with an agent session (trailmap audits `dev-tooling-time` and `claude-md`, 2026-12-16):

- **Part 1 — CLAUDE.md.** The root `CLAUDE.md` is 2,206 lines (18,623 words, about 25k tokens), loaded whole by every session. Cut it to the rules every session needs (≤ 4,000 words), move narrow rulings to topic docs, delete ruling provenance and "Moved to" tombstones, and fix the comment-rule contradiction.
- **Part 2 — `parity:changed`.** A wide change makes `pnpm parity:changed`, which the pre-push hook requires, take about 20 minutes, because `scripts/ci/scoped-comparison.sh` redoes the whole-repo Ruby extraction and several repo-wide gates once per package. Let one run take a set of packages and extract once.

## Motivation

### Part 1 — CLAUDE.md

- **A contradiction costs time.** `CLAUDE.md:58` names `no-freeform-comments` only at the end of a sentence about receipt tags, while `:472` says "Only add comments for non-obvious context". The rule fired in 84/250 sessions, 130 times, costing about 6.5h to clear. Agents name it in their own messages only 5 times: they write the comment, then delete it.
- **Provenance is noise.** 44 lines are "Ruled by the operator on …", "(trails#N)" or similar history. They carry no instruction; history belongs in `docs/claude-md-decision-history.md`.
- **Tombstones.** 33 sections are only "Moved to `packages/<pkg>/CLAUDE.md`; unchanged, heading kept for citations". They exist because 117 code citations (`CLAUDE.md, "Section"`) name them.
- **Narrow sections dominate.** About 8,000 words (around 45%) are single-mechanism or single-package rulings cited in 0–15 of the 250 sessions. Examples: Runtime facts Node does not expose (898 words, 13 sessions), importmap/propshaft and Vite (834 words, 9), A Ruby module is a JS object or a JS class (819 words, 7), Call-time constant resolution (804 words, 7), Ruby protocol methods (595 words, 2), Method visibility (543 words, 5), Ruby Strings (508 words, 3).
- **Everyday rules are buried.** Worktrees, no subagents, draft PRs, `/link`, no CI polling, push once per round, no full suite, the LOC ceiling, no attribution and no stacking are spread through 1,600 words of "Working in this repo" and "Conventions".

### Part 2 — `parity:changed`

Asked to push a 45-package change, an agent answered: "The pre-push hook refuses the push until that check has run on all 45 packages … within about 20 minutes." Across the 250 sessions, `parity:changed` took 18.7h (987 runs, median 46s, p90 142s), and `parity:class-paths:check` had a median of 108s per run.

- `steps()` (`packages/parity/lib/changed.ts:103-117`) calls `scripts/ci/scoped-comparison.sh <pkg>` once per changed package, serially. CI's Scoped comparison job does the same (`.github/workflows/ci.yml:2739-2745`), so CI pays this too.
- Within one call, gates already run concurrently through `scripts/ci/bg-gates.mjs`, and the whole-repo `unscoped` gates already run only on the first call (`COMPARISON_UNSCOPED_RAN`, `scoped-comparison.sh:113`). The waste is in the per-package spec, which repeats whole-repo work on every call:
  - `ruby-api`: `API_COMPARE_FORCE=1 ruby extract-ruby-api.rb`, a forced re-extraction;
  - `ruby-tests`: `extract-ruby-tests.rb`;
  - `inlined`: `lint-inlined-from.ts`, which takes no `--package`;
  - `class-paths`: `class-paths.ts --check --package $pkg`;
  - `privates-manifest` and the `rails-private` eslint pass.
- A scoped run narrows `LIB_PATHS_JSON` / `TEST_PATHS_JSON` to one package (`scoped-comparison.sh:55-58`), and `rails-api.json` then holds only that package (`changed.ts` comment on `steps`). So the extraction cannot simply be shared across calls as written. It has to be done over the union of packages.
- The pre-push check (`packages/parity/lib/pre-push.ts`, `unmeasured`) compares each package's `lib`/`test`/`parity` tree objects with the single tree the last run recorded. A rerun after fixing one package therefore re-measures every changed package.

## Design

### Part 1 — CLAUDE.md

1. **One comment rule.** Replace `:472` and the `:58` clause with one bullet in the workflow list, worded from what `no-freeform-comments` actually allows.
2. **No provenance.** Delete every ruling and PR-history sentence. Anything worth keeping moves to `docs/claude-md-decision-history.md`.
3. **No tombstones.** Delete the 33 pointer sections and rewrite the citations to the file each section now lives in. A guard test (registered in `pnpm guards`) asserts that every `<file>.md, "Heading"` citation resolves, so a later move never needs a tombstone.
4. **Topic split.** Move each narrow section verbatim into `docs/porting/<topic>.md`, or into the package `CLAUDE.md` when it concerns one package, and rewrite its citations.
5. **Target shape (≤ 4,000 words).** Fidelity is the job (~500 words); the Ruby idiom tables; one Workflow list; Tasks (ownership table and verbs); Before you open the PR (one line per step, linking `docs/parity-gates.md`); and an Index with one link per topic doc.

### Part 2 — `parity:changed`

1. **A scoped run takes a package set.** `scoped-comparison.sh` accepts several packages. It narrows the path JSONs to their union, runs `ruby-api`, `ruby-tests`, `privates-manifest`, `inlined` and one `class-paths --check` once over that union, and then runs the per-package gates for each package in the same `bg-gates` spec. `parity:changed` and CI's Scoped comparison job each make one call.
2. **Per-package results.** `parity:changed` records the tree object it measured for each package. A package whose `lib`/`test`/`parity` objects still match is skipped (`--force` overrides), and `pre-push.ts` reads the per-package map.

## Non-goals

- **Changing any rule's substance.** Part 1 moves, dedupes and deletes provenance; no ruling changes meaning.
- **Slimming the package CLAUDE.md files.** They load only when a session works in that package; revisit after Part 1 lands.
- **Changing which gates run.** Part 2 removes repeated work; every gate a scoped run applies today still applies to every changed package.

## Alternatives considered

- **Keep tombstones and delete only provenance.** This leaves 33 sections that carry no instruction, and every later move adds more.
- **Cite sections by URL.** URLs break on moves; a heading plus a resolving guard is checkable.
- **Fall back to an unscoped compare past N packages.** There is no unscoped gate stack to fall back to: CI itself loops scoped runs, and `parity:changed --full` adds only the unscoped `parity:api` compare.
- **Run scoped calls in a process pool.** Gates within a call already run concurrently, and concurrent calls would race on the shared manifests (`rails-api.json`) and add load to an already contended host.

## Rollout

1. Part 1, docs only, independent: `claude-md-one-comment-rule`, `claude-md-drop-ruling-provenance`.
2. Part 1: `claude-md-citations-resolve-guard-and-drop-tombstones`, then `claude-md-split-narrow-sections-into-topic-docs`, which moves headings the guard checks.
3. Part 2, independent of Part 1: `scoped-comparison-takes-a-package-set` and `parity-changed-per-package-results`, then `parity-changed-hoists-repo-wide-steps` (once on the package-set path: `class-paths`, `inlined`, privates).

## Verification

- `wc -w CLAUDE.md` ≤ 4,000 (from 18,623).
- `grep -cE "Ruled by|ruled by the operator|^Moved to|^Ratified in" CLAUDE.md` = 0.
- The citation guard is green.
- In a re-run of the `claude-md` audit, `no-freeform-comments` fires in under 10% of sessions (from 34%).
- A 45-package change completes `parity:changed` in under 5 minutes on the dev host (from about 20), and CI's Scoped comparison step gets faster by a comparable amount on a wide PR.
- In a re-run of the `dev-tooling-time` audit, total `parity:changed` wall time is ≤ 6h (from 18.7h).

## Open questions

- Should a narrow topic that spans packages go to `docs/porting/<topic>.md`, or to the package `CLAUDE.md` of its main package? The Part 1 split story defaults to `docs/porting/`.
