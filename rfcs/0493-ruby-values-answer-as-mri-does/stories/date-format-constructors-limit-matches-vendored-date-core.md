---
title: "date: limit: on rfc2822, httpdate and DateTime.iso8601 matches the vendored date_core.c"
status: draft
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#12225 let the format constructors take `limit:` after any positional argument. Four differ from the vendored ruby 3.3.11 (`ruby --disable-gems -rdate`):

| Call                                                         | trails       | ruby 3.3.11                                                      |
| ------------------------------------------------------------ | ------------ | ---------------------------------------------------------------- |
| `Date.rfc2822(str, limit: 100)`, `.rfc822`, `.httpdate`      | the date     | `TypeError: no implicit conversion to float from nil`            |
| `DateTime.iso8601(str, limit: 100)`, with or without a start | the DateTime | `ArgumentError: wrong number of arguments (given 0, expected 1)` |

`date_s_rfc2822` and `date_s_httpdate` (`vendor/ruby/v3.3.11/ext/date/date_core.c:4862`, `:4930`) lack the `if (!NIL_P(opt)) argc--` their siblings have, and `datetime_s_iso8601` (`:8484-8503`) does `argc2--` where its siblings do `argc2++`. The date 3.6.0 gem answers all four as trails does.

## Acceptance criteria

- [ ] The four constructors in `packages/date/lib/date.ts` and the vendored `date_core.c` agree. Vendoring a ruby whose date carries the upstream fix converges them with no code change; until then the converged shape is the C's own argc handling.
- [ ] The `limit:` tests in `packages/date/test/date.trails.test.ts` and `test-date-strftime.test.ts` match the vendored version's answers.
