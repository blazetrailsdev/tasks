---
title: "date: a day before jd 0 is refused, or read twelve years off, at the PlainDate seat"
status: draft
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: dates-and-times
packages: ["date"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in the review of trails#12215, and the same on `main` before it. Checked
against ruby 3.3.11 with its own date library (`ruby --disable-gems -rdate`).
`Temporal.PlainDate` holds years down to -271821, so none of these is a limit of
the type.

| Call                                                                                          | trails                      | ruby                                         |
| --------------------------------------------------------------------------------------------- | --------------------------- | -------------------------------------------- |
| `Date.jd(-1)`                                                                                 | `Date::Error: invalid date` | `-4713-12-31`                                |
| `Date.civil(-4713, 12, 31)`                                                                   | `Date::Error: invalid date` | `-4713-12-31`                                |
| `new Date(seat).toS()`, where `seat` is the PlainDate `-004713-11-24` under the default start | `-4701-11-24`               | `Date.civil(-4713, 11, 24)` is `-4713-11-24` |

`new Date(-4713, 12, 31)` is already right. There are two causes, both in
`packages/date/lib/date.ts`:

- `plainDateFromJd` (`:3520`) raises for any `nth !== 0n` unless the start is
  `Date.GREGORIAN`. MRI's `date_s_jd`
  (`vendor/ruby/v3.3.11/ext/date/date_core.c:3353`) only calls `decode_jd` and
  keeps the `nth`; it refuses nothing.
- The `PlainDate` arm of the `Date` constructor (`:4579`), and the
  `PlainDateTime` / `ZonedDateTime` arm of the `DateTime` constructor (`:5964`),
  always call `decodeYear(year.year, -1)`, the Gregorian style, and then read the
  residue year with `virtualSg(nth, sg)`. MRI picks the style with
  `guess_style(y, sg)` (`date_core.c:1410`), as `valid_civil_p` does (`:2234`),
  so a year before the reform under the default start decodes as Julian.

`Date#hash`, `eql?` and `===` on a `PlainDate` seat go through that constructor,
so they read the wrong day for years before -4712 as well.

The converged shape is `guessStyle(y, sg)` in place of the fixed `-1`, through
the ported `validCivilP` where it fits, and a `plainDateFromJd` that converts
the year with `encodeYear` as `m_real_year` does instead of raising.

## Acceptance criteria

- [ ] `Date.jd(-1)` and `Date.civil(-4713, 12, 31)` answer the seat of
      `-4713-12-31`, and the other `Date` class-method allocators answer the day
      ruby does before jd 0.
- [ ] `new Date(seat)` reads a `PlainDate` before year -4712 as the same year,
      month and day under the default start, and `jd` is what ruby answers for
      `Date.civil` of those fields. The `DateTime` constructor does the same for
      a `PlainDateTime`.
- [ ] `hash`, `eql?` and `===` agree between such a seat and the `Date` it seats.
- [ ] A day `Temporal.PlainDate` cannot hold still raises `invalid date`.
- [ ] Trails tests pin each case, with every expectation checked by running
      `ruby --disable-gems -rdate`.
