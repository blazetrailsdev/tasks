---
title: "thread-aref-is-fiber-local"
status: draft
updated: 2026-12-21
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

MRI's `Thread#[]` / `Thread#[]=` read and write the _fiber_-local
`th->ec->local_storage` of the thread's current execution context
(`vendor/ruby/v3.3.11/thread.c:3498-3529`: "Returns the value of a fiber-local
variable (current thread's root fiber if not explicitly inside a Fiber)").
trails' `Thread#get` / `Thread#set` (`packages/ruby-compat/lib/thread.ts:568-590`)
key `_locals` by the `Thread` object only, so a value set on the root fiber is
visible inside `new Fiber(...).resume()`.

Surfaced by dalli's `test_deadline.rb` "applies only to the calling thread or
fiber and to other clients not at all"
(`vendor/dalli/v5.5.0/test/test_deadline.rb:94-104`), which asserts
`Fiber.new { Thread.current[key] }.resume` is `nil` inside `with_deadline`.
That test is `it.skip` with `BLOCKED:` naming this story in
`packages/dalli/test/test-deadline.test.ts`.

## Acceptance criteria

- [ ] `Thread#get` / `set` (and `fetch` / `isKey` / `keys` if ported) read and
      write storage of `Fiber.current()` within the thread, root fiber outside
      any Fiber, as `threadptr_local_aref` does.
- [ ] `Thread#threadVariableGet` / `Set` stay thread-wide.
- [ ] The dalli test above is un-skipped and passes.
