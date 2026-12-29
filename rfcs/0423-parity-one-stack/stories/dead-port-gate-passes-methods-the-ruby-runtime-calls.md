---
title: "The dead-port gate passes the methods the Ruby runtime calls itself"
status: in-progress
updated: 2026-12-29
rfc: "0423-parity-one-stack"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12020
claim: "2026-12-29T15:58:43Z"
assignee: "dead-port-gate-passes-methods-the-ruby-runtime-calls"
blocked-by: null
closed-reason: null
---

## Context

The dead-port gate's `unreadPrivate` shape (`packages/parity/lib/api-compare/lint-dead-ports.ts`, `unreadPrivates`) reports a private member that no scanned source reads. It finds readers only in the packages of the repository it runs in.

A gem port in its own repository installs `@blazetrails/ruby-compat` from npm, so its reads are not scanned. A private `methodMissing` is then reported, although `methodMissingPrototype` (`packages/ruby-compat/lib/method-missing-proxy.ts`) calls `receiver.methodMissing(prop, ...args)`. A private `respondToMissing` is reported too, although it ports `respond_to_missing?`, which the Ruby runtime calls itself (`basic_obj_respond_to`, `vendor/ruby/v3.3.11/vm_method.c:2864`). Inside trails, ruby-compat is scanned and other packages read both names, which hides the fault.

The `initialize_copy` family has the same fault: Ruby makes `initialize_copy`, `initialize_dup`, `initialize_clone` and `respond_to_missing?` private whatever the source says, and `rbObjDup` / `rbObjClone` call their ports.

`HOOK_DEFINITION_NAMES` (`packages/app-parity/lib/ruby-conventions.ts:20`) is not the list to reuse. It holds `method_missing`, `respond_to_missing?`, `respond_to?`, `extended`, `included`, `inherited`, `append_features` and `prepend_features`. It lacks the `initialize_copy` family, and `included`, `extended` and `inherited` port as symbol-keyed members, so a member with the plain name is one the runtime never calls.

## Acceptance criteria

- [ ] In a repository that is one gem, a private `methodMissing` and a private `respondToMissing` that nothing there reads are not reported, nor are the `initialize_copy` family.
- [ ] An ordinary private member that nothing reads still fails the gate there, as does a spelling the runtime does not call (`isRespondToMissing`).
- [ ] No mark is raised or added.
- [ ] A synthetic one-gem fixture covers both hooks and the ordinary member.
