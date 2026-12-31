---
title: "call-args-padding-resolves-a-callee-in-an-installed-package"
status: in-progress
updated: 2026-12-31
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12108
claim: "2026-12-31T03:09:23Z"
assignee: "parity-inlined-from-pairs-a-module-that-only-a-module-includes"
blocked-by: null
closed-reason: null
---

## Context

`parity:api:calls:args` drops the `nil` a TS call must write to reach a trailing
block (`stripBlockTailPadding`, `packages/parity/lib/api-compare/call-args.ts:887`)
only when `padsDefaultedParams` finds the callee's signature among the entities the
run extracted. A gem port in its own repository, which installs the published
`@blazetrails/*` packages, extracts only its own package. A callee that lives in an
installed package has no signature there, so the padding is reported as a
call-argument mismatch.

Ruby:

```ruby
class Greeter
  def call
    logger.info { "hello" }
  end
end
```

Port, with `Logger` imported from the installed `@blazetrails/ruby-compat`:

```ts
class Greeter {
  call(): void {
    this.logger.info(undefined, () => "hello");
  }
}
```

The gate prints `+ greeter  greeter.ts  call  info()`. The same source inside the
trails workspace is clean, because `packages/ruby-compat/lib/logger.ts:257` is in the
extracted manifest and its `progname` is optional. Seen with
`@blazetrails/parity` 0.1.0-alpha0.19.

## Acceptance criteria

- [ ] A callee declared in an installed package resolves to its signature from that
      package's `.d.ts`, and `undefined` or `null` padding of a defaulted parameter
      before a block is dropped there as it is in the workspace.
- [ ] A test covers a package whose callee is only in `node_modules`.
- [ ] Padding of a parameter the installed callee requires still fails.
