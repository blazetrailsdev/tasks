---
rfc: "0274-ruby-compat-differential-fuzzing"
title: "ruby-compat differential fuzzing against MRI"
status: active
created: 2026-12-03
updated: 2026-12-04
owner: "@deanmarano"
packages:
  - ruby-compat
clusters:
  - divergences
  - specs
  - tooling
priority: 5
---

# RFC 0274 — ruby-compat differential fuzzing against MRI

## Summary

Every ruby-compat export with an MRI counterpart is fuzzed against that
counterpart with `pnpm compat:fuzz`, and converged until it matches. The tool
landed in trails#11066 with specs for 59 scalar functions. This RFC extends the
specs to the rest of the package, converges each divergence the specs find,
and runs the specs on a schedule so a regression is caught.

## Motivation

ruby-compat has no `parity:api` comparison. Its fidelity anchor is a citation
to `vendor/ruby/v3.3.11`, and a citation does not check behaviour. In
trails#11066 the first 54 specs found about 20 divergences from MRI 3.3.11,
none of them caught by an existing test:

- `String#succ` carried through the wrong character classes.
- Case mapping read the JS engine's newer Unicode data instead of Onigmo's 15.0 tables.
- `Integer#**` crashed with "Maximum BigInt size exceeded" where MRI answers a Float.
- `rbCheckToInt` refused an Integer.
- Error messages for `Float()`, `Hash()`, URI and `Warning.[]` differed from MRI.

At that hit rate the untested surface (an estimated 300–400 methods) holds
many more.

## Design

### The loop

Each story picks a ruby-compat area and repeats the trails#11066 loop:

1. Write one spec per method in `packages/ruby-compat/fuzz/specs/`.
2. Run it with a fixed seed and a broad generator (`charset: "any"` for strings).
3. For each mismatch, read the MRI source, converge the port line for line,
   and pin the case in a `*.trails.test.ts` regression test. The fuzzer is not
   a CI test, so the pin is what holds the fix.
4. Ship when every spec in the area matches, apart from the JS-representation
   statuses and the permanent gaps below.

A divergence whose fix exceeds about 150 LOC, or that needs new generated
tables, is not fixed inside the area story. It gets its own story in this RFC's
`divergences` cluster (as `grapheme-clusters-port-mri-grapheme-rules` does), and
the area story's spec records the case with a `CONVERGEABLE <story-id>`
receipt (see "Permanent gaps") until that story lands.
This bounds each area story to its specs and small fixes.

### Statuses that are not divergences

JS cannot hold some Ruby values. The fuzzer reports them under their own
status, not as mismatches:

- `lossy_input`: an integral Float or a Symbol as input.
- `int_float`: an unboxed number returned where Ruby returns a Float.
- `encoding`: an ASCII-8BIT String, which ruby-compat represents as a `Uint8Array`.
- `symbol`: an equal result whose String starts with `:`, which `rbInspect`
  renders as the Symbol ruby-compat reads it as.

These are language shortcomings, not debt, and no story converges them. A
Ruby Symbol is a JS string and a binary String is a `Uint8Array` (trails
CLAUDE.md "Ruby Strings are JS string primitives" and "A Ruby Symbol is a JS
string"). A Ruby Float is a JS `number`: the operator ruled on 2026-12-03 that
a ported method such as `kernelFloat` does not box its result to keep `1.0`
apart from `1`, so `int_float` is permanent.

### Coverage

`pnpm compat:fuzz coverage` counts the ruby-compat exports that cite
`vendor/ruby/`. As of trails#11084 there are 979: 62 called by a spec, 208
excluded as unfuzzable (I/O, threads, process, sockets), and 709 uncovered.

### Permanent gaps

Some divergences are not JS-representation statuses and cannot be fixed
inside an area story. For example, `Regexp.escape` leaves `-`, `#` and space
unescaped, because those escapes are invalid under a `u`-flagged JS pattern.
The operator declined to rule that one permanent on 2026-12-04, so it is
recorded as `CONVERGEABLE regexp-escape-escapes-dash-hash-space`.
A spec records each such case in a `permanent` field: a list of
`{ match, receipt }` entries. `match(args, ts, rb)` is a predicate over the
decoded input and both outcomes, narrowed to the one difference the receipt
names, and
`receipt` takes one of trails' two receipt shapes:

- `PERMANENT <citation>`: the citation is a trails CLAUDE.md section or a
  dated operator ruling, which ratifies the receipt. The spec author alone
  never does.
- `CONVERGEABLE <story-id>`: the story is a split-off story in this RFC's
  `divergences` cluster, and the entry is deleted in the PR that lands it. The fuzzer reports a matched case as
  `permanent`, counts it apart from mismatches, and `run` does not fail on it. A
  receipt that no case matches any longer is reported as stale. This is the one
  place a spec may accept a divergence. A spec story adds no `PERMANENT` entry that the
  operator has not ruled on.

### Unicode version

MRI 3.3 reads Unicode 15.0 through Onigmo, while V8's `\p{…}` classes and
`Intl` APIs carry a newer version. Where a ported body tests a character
class or a case mapping, it reads the tables generated from
`vendor/ruby/<version>/enc/unicode/` (`lib/onigmo-ctype.ts`,
`scripts/generate-onigmo-ctype.ts`). It does not read the engine's Unicode
data. A Ruby bump regenerates the tables.

### Schedule

A scheduled CI job runs every spec at a fixed seed, and reds on any new
mismatch. It is not a PR gate, since a run needs `ruby` and takes minutes.

## Non-goals

- **A PR-time gate:** CI runners have no matching `ruby`, and a full run is too slow for every push.
- **Performance parity:** the tool records ns/op, but this RFC does not set speed targets.
- **Boxing Float results:** ruled out by the operator (2026-12-03); see "Statuses that are not divergences".
- **Gems outside ruby-compat:** `date`, `psych`, `nokogiri` and others carry their own Ruby tests.

## Related RFCs

- `0129-ruby-compat` and `0138-ruby-compat-residual-convergence` ported and converged ruby-compat by reading MRI. This RFC checks those ports' behaviour against MRI.
- `0154-ruby-compat-surfaced-deviations` stays the bucket for a one-off divergence found outside this loop. A divergence a spec finds belongs to the story for that spec's area.

## Alternatives considered

- **File divergences as one-off stories in `ruby-compat-surfaced-deviations`:** they share one loop and one tool, and filing them singly hides the coverage goal.
- **Port MRI's own test suite (`test/ruby/`):** it asserts on Ruby internals and rarely reaches the edge inputs fuzzing found.

## Rollout

1. Known divergence: `grapheme-clusters-port-mri-grapheme-rules`.
2. Tooling: `compat-fuzz-coverage-report` (also builds the `permanent` field), `compat-fuzz-wire-carries-structured-values`.
3. Specs by area: `compat-fuzz-specs-string-remaining`, `compat-fuzz-specs-array-and-enumerable`, `compat-fuzz-specs-hash`, `compat-fuzz-specs-numeric-tower`, `compat-fuzz-specs-set-and-struct`, `compat-fuzz-specs-format-and-inspect`, `compat-fuzz-specs-stdlib-helpers`.
4. Schedule: `compat-fuzz-scheduled-run`.

## Verification

`pnpm compat:fuzz coverage` (from `compat-fuzz-coverage-report`) lists every
ruby-compat export with a `vendor/ruby/<version>/` citation, which the
`ruby-compat-needs-mri-citation` lint requires of each one. The RFC is done when
that report shows no uncovered export outside its committed exclusion list,
and every spec matches on 2,000/2,000 cases at the scheduled seed, apart from
the JS-representation statuses and its `permanent` entries. `pnpm compat:fuzz history`
shows the match rate per spec over time.

## Open questions

1. **Does the scheduled run rotate its seed?** Options: a fixed seed only (reproducible, finds nothing new); a rotating seed only (finds new cases, but a red cannot be replayed without the logged seed); or both. Recommendation: both. A fixed-seed run reds the job. A rotating-seed run (seed from the date, printed and logged in SQLite) runs in the same workflow and only reports, filing new mismatches for triage. `compat-fuzz-scheduled-run` is written to this recommendation unless the operator rules otherwise.

## Changelog

- 2026-12-03: initial RFC.
- 2026-12-03: operator ruling: Float results are not boxed; `int_float` is a permanent JS-representation status, and the boxed-Float story is dropped.
- 2026-12-03: review: added permanent gaps (`PERMANENT` / `CONVERGEABLE` receipts), the coverage report, the split rule for large fixes, and Set and Struct specs.
