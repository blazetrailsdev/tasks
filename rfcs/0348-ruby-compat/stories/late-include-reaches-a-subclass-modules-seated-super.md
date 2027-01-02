---
title: "late-include-reaches-a-subclass-modules-seated-super"
status: draft
updated: 2027-01-02
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`include` into a reopenable module does not reach a subclass whose own module already has a seated `super`. Found in review of trails#12189; the same result was on main before it.

```ruby
# A < Root includes m0 (no greet); B < A includes m1 (greet calls super); then m0 includes m4 (greet)
B.new.greet # MRI 3.3.11: "m1+m4+root"
```

trails answers `"m1+root"`. Reproduced with `include`, `reopenable` and `rbCallSuper` from `packages/ruby-compat/lib/include.ts`. `rbModAppendFeatures` seats `m1`'s `super` on `B.prototype` as `Root`'s `greet` when `m1` is included, and `_includeIntoIncluders` / `rbModAppendFeaturesBelow` change only the prototypes that include `m0`, which is `A.prototype`. MRI keeps no seat: `super` searches the ancestry at call time (`vm_search_super_method`, `vendor/ruby/v3.3.11/vm_insnhelper.c:4680`), and `rb_include_module` adds the module to each includer's ancestry (`vendor/ruby/v3.3.11/class.c:1179-1215`).

docs/porting/modules.md, "A reopenable module", says a later `include` reaches the includers. "A seated `super` does not see a later include" in the same file is the ruled limit (RFC 0266 question 3) for another case, so check whether it covers this one first.

## Acceptance criteria

- [ ] `new B().greet()` is `"m1+m4+root"` for the sequence above, with a test in `packages/ruby-compat/test/include.test.ts`.
- [ ] The same holds when `B` defines `greet` itself and calls `super`, checked against MRI.
