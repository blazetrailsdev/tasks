---
title: "A package's count of members typed bare unknown cannot rise"
status: in-progress
updated: 2026-12-29
rfc: "0476-type-tests-for-every-package"
cluster: gates
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12030
claim: "2026-12-29T17:35:47Z"
assignee: "bare-unknown-count-per-package"
blocked-by: null
closed-reason: null
---

## Context

`no-explicit-any` stops `any`, so an untyped result in a newer package is written `unknown`. On 2026-12-28 about 5,400 of 69,600 members in the shipped declarations returned or held bare `unknown` or `Promise<unknown>`. `Pundit.policyScope` (`packages/pundit/lib/pundit.ts`) is one that should not: `Authorization.policyScope` in the same package returns `ResolvedScope<T>`.

Many are correct, so this is a ratchet and not a target. The RFC ("Counting bare `unknown`") settles what is counted and the receipt.

## Acceptance criteria

- A gate counts, per emitted `.d.ts` file, the exported functions and the public or protected members whose type is `unknown` or `Promise<unknown>`. It fails a file above its count at the base ref, which it builds in a temporary worktree. No list is committed.
- Removing the annotation from a function whose inferred result is `unknown` does not lower the count.
- A member with `@returnsUnknown PERMANENT`, or `@returnsUnknown CONVERGEABLE <story-id>`, is not counted. Any other shape fails, as does a receipt on a member that is not `unknown`. `no-freeform-comments` accepts the tag.
- A new file whose only `unknown` members carry a receipt passes.
- A command prints the count per package, highest share first.
- Private members, parameters and type arguments such as `Record<string, unknown>` are not counted.
- The PR body gives the time the gate takes, both builds included.
- `docs/parity-gates.md` says what to do when it fails: give the real type, or use the receipt.
