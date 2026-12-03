---
rfc: "0000-ruby-compat-differential-fuzzing"
title: "ruby-compat differential fuzzing against MRI"
status: draft
created: 2026-12-03
updated: 2026-12-03
owner: "@deanmarano"
packages:
  - ruby-compat
clusters:
  - divergences
  - specs
  - tooling
---

<!-- Unnumbered until merge -->

# RFC — ruby-compat differential fuzzing against MRI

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
   statuses below.

### Statuses that are not divergences

JS cannot hold some Ruby values. The fuzzer reports them under their own
status, not as mismatches:

- `lossy_input`: an integral Float or a Symbol as input.
- `int_float`: an unboxed number returned where Ruby returns a Float.
- `encoding`: an ASCII-8BIT String, which ruby-compat represents as a `Uint8Array`.

These are language shortcomings, not debt, and no story converges them. A
Ruby Symbol is a JS string and a binary String is a `Uint8Array` (trails
CLAUDE.md "Ruby Strings are JS string primitives" and "A Ruby Symbol is a JS
string"). A Ruby Float is a JS `number`: the operator ruled on 2026-12-03 that
a ported method such as `kernelFloat` does not box its result to keep `1.0`
apart from `1`, so `int_float` is permanent.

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
2. Wire support for structured values: `compat-fuzz-wire-carries-structured-values`.
3. Specs by area: `compat-fuzz-specs-string-remaining`, `compat-fuzz-specs-array-and-enumerable`, `compat-fuzz-specs-hash`, `compat-fuzz-specs-numeric-tower`, `compat-fuzz-specs-format-and-inspect`, `compat-fuzz-specs-stdlib-helpers`.
4. Schedule: `compat-fuzz-scheduled-run`.

## Verification

Every ruby-compat export with an MRI counterpart either has a spec matching
on 100% of 2,000 cases at the scheduled seed, apart from the JS-representation
statuses, or carries a ratified `PERMANENT` receipt. `pnpm compat:fuzz history`
shows the match rate per spec over time.

## Open questions

- Should the scheduled run also rotate its seed, trading reproducibility for discovery?
