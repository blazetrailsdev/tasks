---
title: "json-unsafe-walks-a-ruby-compat-hash"
status: in-progress
updated: 2026-12-30
rfc: "0409-sidekiq-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: sidekiq#21
claim: "2026-12-30T22:48:12Z"
assignee: "json-unsafe-walks-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

`lib/sidekiq/job-util.ts:30` (`jsonUnsafe`, sidekiq repository) looks inside plain objects only. A ruby-compat `Hash`, which is a Ruby Hash too, is reported as unsafe itself, so the strict-arguments message names the whole Hash. Ruby walks the Hash and names the first key that is not a String, or the first unsafe value.

Seen with `Client.push({ class: "EchoJob", args: [hash] })` where `hash` is a ruby-compat `Hash` holding `Symbol.for("a")` => 1: the port says the `{:a=>1}` Hash is unsafe, Ruby says `:a` is a Symbol. A `Hash` whose keys are all Strings and whose values are all safe is refused by the port and accepted by Ruby.

Found while fuzzing the alpha0.21 bump (sidekiq#19). The generator leaves the input out for now, and `fuzz/README.md` names this story.

## Acceptance criteria

- [ ] A ruby-compat `Hash` argument is walked in insertion order as Ruby walks a Hash, and a subclass of `Hash` is still refused.
- [ ] A safe `Hash` argument is accepted and stored with the JSON Ruby stores.
- [ ] `fuzz/gen.ts` generates Symbol keys in plain Sidekiq arguments, `fuzz/README.md` drops the exclusion, and `pnpm fuzz --seed 1 --count 3000` exits 0.
