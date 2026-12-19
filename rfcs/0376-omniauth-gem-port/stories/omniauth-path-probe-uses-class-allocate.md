---
title: "omniauth: path_probe allocates through a ruby-compat Class#allocate port"
status: draft
updated: 2026-12-19
rfc: "0376-omniauth-gem-port"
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

`OmniAuth::Strategy#path_probe` (`vendor/omniauth/v2.4.2/lib/omniauth/strategy.rb`, `path_probe`) is `self.class.allocate` followed by an ivar copy. trails#11570 ports it at `packages/omniauth/lib/strategy.ts` (`pathProbe`) with an open-coded `Object.create(this.constructor.prototype)`, because ruby-compat exports no `Class#allocate` (`rb_obj_alloc`, `vendor/ruby/v3.3.11/object.c`). `include.ts` has a private `rbObjAlloc` that `rbObjDup` uses, which honors `rbDefineAllocFunc`.

## Acceptance criteria

- [ ] ruby-compat exports the `Class#allocate` port (honoring `rbGetAllocFunc`), with a test.
- [ ] `pathProbe` calls it in place of `Object.create`; omniauth tests stay green.
