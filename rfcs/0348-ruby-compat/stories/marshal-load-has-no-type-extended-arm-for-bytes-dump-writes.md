---
title: "Marshal.load has no TYPE_EXTENDED arm, so it cannot load an extended object Marshal.dump writes"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "verify 2026-12-18: already fixed on main: Marshal.load has a TYPE_EXTENDED arm"
---

## Context

Surfaced by trails#8520, which ported `w_extended`
(`vendor/ruby/v3.3.11/marshal.c:550-569`) into
`packages/ruby-compat/lib/marshal.ts`. `Marshal.dump` of an object `extend`ed
with a named module now writes `TYPE_EXTENDED` (`e`) plus the module path
before the object, as MRI does. `Marshal.load` has no `TYPE_EXTENDED` arm
(`r_object_for`, `marshal.c:1899-1933`), so trails cannot load bytes it writes:
the `e` byte falls to the format-error default.

MRI's arm reads the path, `rb_path_to_class`, pushes the module on `extmod`,
loads the inner object with `extmod` threaded through `r_object0`
(`marshal.c:1861-1865`), and then `rb_extend_object`s each module; the
`TYPE_USRMARSHAL` arm applies `append_extmod` (`marshal.c:1841-1850,2225-2228,2242-2245`).
The prepended-class half (`RB_TYPE_P(m, T_CLASS)`, `marshal.c:1905-1920`) has no
trails seat: nothing is prepended to a singleton class.

Fixture bytes Ruby dumped for `Geo::Shape.new(:circle).extend(Geo::Kind)`:
`0408653a0e47656f3a3a4b696e646f3a0f47656f3a3a5368617065063a0a406b696e643a0b636972636c65`
(already asserted on the dump side in `marshal.trails.test.ts`).

## Converged so far

Checked against trails `68bf2aeacf` on 2026-12-01.

- ruby-compat/lib/marshal.ts:1251 is the TYPE_EXTENDED arm with extmod threaded and appendExtmod is ported (:1183).
- the fixture is not in marshal.fixtures.\*.
- ruby-compat/test marshal test "loads TYPE_EXTENDED as the object extended with the module" (:511) covers it.

## Acceptance criteria

- [ ] The fixture above moves into `marshal.fixtures.rb` / `.json`, loads to an
      object `extend`ed with `Kind`, and round-trips.
- [ ] `Marshal.load`'s JSDoc drops `TYPE_EXTENDED` from its "not ported" list.

## Verification

`pnpm vitest run packages/ruby-compat/lib/marshal.trails.test.ts`.
