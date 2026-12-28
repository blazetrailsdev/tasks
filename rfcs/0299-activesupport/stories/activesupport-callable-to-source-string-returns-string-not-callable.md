---
title: "_callableToSourceString returns a rendered String and strips return/; where Rails returns the callable"
status: blocked
updated: 2026-12-08
rfc: "0299-activesupport"
cluster: null
packages: ["activesupport"]
deps:
  - rb-obj-as-string-has-no-proc-arm
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Still live on origin/main: rbObjAsString (packages/ruby-compat/lib/object.ts:~2418) now has a typeof-function arm, but only for classes (non-writable prototype → rbModToS); no Proc arm. 0154 rb-obj-as-string-has-no-proc-arm still draft. Unblock when it lands."
closed-reason: null
---

## Context

Rails' `_callable_to_source_string` (`activesupport/lib/active_support/testing/assertions.rb`) returns
the source only for a `{ … }` Proc body that is single-line and takes no arguments. Otherwise it returns
the **callable itself**, which the message's `#{code_string}` renders through `to_s`.

trails' `_callableToSourceString` (`packages/activesupport/lib/testing/assertions.ts:684-702`) differs
twice:

- it returns `rbAnyToS(callable)`, a String, where Rails returns the callable;
- it strips a leading `return` and a trailing `;` from a brace body, an arm Rails does not have.

This waited for `rb-obj-as-string-has-no-proc-arm`. That story was closed on 2026-12-18 as worked
around through `rbAnyToS`, so nothing is left to wait for: the interpolation sites can apply `rbAnyToS`
to a returned function themselves.

## Acceptance criteria

- [ ] `_callableToSourceString` returns `callable` on every arm where Rails does, and the interpolation
      sites in `assertDifference`, `assertChanges` and `assertNoChanges` render it as Ruby's `to_s`
      would.
- [ ] The `return` / `;` stripping is gone, or tied to a documented trails spelling of `{ expr }`.
- [ ] The message tests ported from `activesupport/test/test_case_test.rb` stay green with unchanged
      bodies.
