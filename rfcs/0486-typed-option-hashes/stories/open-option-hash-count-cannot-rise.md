---
title: "A package's count of option hashes that name no key cannot rise"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: gate
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12171
claim: "2027-01-01T15:34:17Z"
assignee: "complete-rfc-486-in-one-pr-a47e"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:types:unknown` (`packages/parity/lib/unknown-count.ts`) builds the base branch in a temporary worktree and compares each emitted `.d.ts` file with it. It counts members that return bare `unknown` and callbacks with a `never` parameter. Neither sees `options: Record<string, unknown>`.

A script that read the same files with the type checker counted 859 such parameters on trails `a52ae9f89e`. The gate reads syntax and follows aliases only within a package, so its number will differ. That does not matter to a comparison with the base branch.

RFC section "The gate" settles what counts and the receipt.

## Acceptance criteria

- The command fails when a declaration file has more option parameters that name no key than at the merge base. It counts parameters named `options`, `opts` or `kwargs`, or ending in one of those in camelCase (`htmlOptions`), on exported functions, constructors and public members.
- A destructured parameter counts when its type names no key, whatever the pattern says: `{ ...options }: Record<string, unknown>` and `{ root }: Record<string, unknown>` both do. `tsc` keeps the pattern in the `.d.ts`, so it has no name to match.
- These count: `Record<string, unknown>`, `Record<string, any>`, an index signature alone, `unknown`, `object` and `any`, alone or in a union with `null`, a function or a ruby-compat `Hash`. An alias for one of them counts.
- These do not: a type that names a key, `@internal`, private and protected members, as in the command's `never` count.
- `FormBuilder#textField`, declared through the `FieldHelper` alias at `a52ae9f89e`, counts.
- `@openOptions <parameter> PERMANENT` and `@openOptions <parameter> CONVERGEABLE <story-id>` leave that parameter out. Another shape fails, as does a receipt for a parameter that is not open or does not exist. A destructured parameter is named by its rest element. One with no rest element takes no receipt, because the pattern already names its keys. `packages/parity/eslint/no-freeform-comments.mjs` keeps the tag.
- `--list` prints this count per package as well.
- `packages/parity/test/unknown-count.test.ts` covers each point above, and a file that was renamed.
- `docs/parity-gates.md` says what to do when it fails: name the keys Ruby reads, or use the `PERMANENT` receipt when there is no key to name: the keys belong to the app, or Ruby reads none that an app would pass.
- The base branch is still built once. The PR body gives the time added, and the `--list` total at the commit before the first pilot story. The RFC's Verification section measures against that total.
