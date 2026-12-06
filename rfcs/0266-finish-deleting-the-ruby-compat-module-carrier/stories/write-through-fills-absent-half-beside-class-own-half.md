---
title: "write-through-fills-absent-half-beside-class-own-half"
status: in-progress
updated: 2026-12-06
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11176
claim: "2026-12-06T00:55:05Z"
assignee: "ruby-compat-native-form-orphan-scan-members-and-test"
blocked-by: null
closed-reason: null
---

## Context

`rbModDefineMethod` (`packages/ruby-compat/lib/method-cache.ts`, own arm near :381) keeps an includer's whole own descriptor when any half of it is class-own. So with `own = {get: class-own}` and a reopened module that defines `title` as `{get, set}`, `k.title = x` reaches no setter. Ruby keeps `title` and `title=` as separate method entries (`rb_add_method`, `vendor/ruby/v3.3.11/vm_method.c:1146`; `rb_include_module`, `vendor/ruby/v3.3.11/class.c:1179`), so the class's `title` wins and the module's `title=` still resolves. Rails' `test_included_module_overwrites_association_methods` (`vendor/rails/v8.0.5.2/activerecord/test/cases/associations_test.rb:1607-1620`) has this shape: `MyModule#comments` shadows the reader while `comments=` from `GeneratedAssociationMethods` still works. A non-configurable own property cannot be redefined at all, which bounds the fix (trails#11163 review).

## Acceptance criteria

- Where the own descriptor is configurable, a class-own half is kept and the module supplies the absent half (setter or getter), per half.
- A non-configurable own property is left untouched; the limit is recorded at the call site.
- An `include.test.ts` case covers a class-own getter plus a reopened `{get, set}`: the getter answers the class's value and assignment reaches the module's setter.
