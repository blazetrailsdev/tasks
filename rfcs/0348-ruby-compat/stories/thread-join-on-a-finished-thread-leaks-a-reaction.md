---
title: "ruby-compat: Thread#join on a finished thread leaks a promise reaction per call"
status: draft
updated: 2027-01-01
rfc: "0348-ruby-compat"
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

`Thread#join` (`packages/ruby-compat/lib/thread.ts:656`) waits on
`Promise.race([this.#killed, body])`. `#killed` (`:556`) never settles for a thread that
finished without being killed, so every `join` of a finished thread leaves one more
reaction on it for as long as the thread is reachable. The reviewer of trails#12164
measured about 256 bytes per call, after a forced GC, over 100k-call rounds.

Ruby's `thread_join` (`vendor/ruby/v3.3.11/thread.c:1078`, called by `thread_join_m`, `:1179`)
waits only while the target has not finished. On a finished thread it returns at once and
keeps nothing.

trails#12164 stopped flipper's `Adapters::Poll` from joining on every read. Any other
caller that joins one finished thread repeatedly still leaks.

## Acceptance criteria

- [ ] `join`, with and without a limit, on a thread that has finished adds no reaction to
      `#killed`: memory stays flat over 100k joins of one finished thread.
- [ ] A finished thread's `join` still answers the thread, and a thread that died of an
      exception still raises it on every `join`.
- [ ] A killed thread's `join` still returns when its body cannot be woken.
