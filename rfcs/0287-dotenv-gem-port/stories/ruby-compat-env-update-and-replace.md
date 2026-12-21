---
title: "ruby-compat: port ENV.update (with its conflict block) and ENV.replace"
status: in-progress
updated: 2026-12-21
rfc: "0287-dotenv-gem-port"
cluster: dotenv-ruby-compat
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 220
priority: null
pr: trails#11655
claim: "2026-12-21T10:20:54Z"
assignee: "ruby-compat-env-update-and-replace"
blocked-by: null
closed-reason: null
---

## Context

RFC §4. `ENV` in trails is ruby-compat's `env` mirror
(`packages/ruby-compat/lib/process-adapter.ts:96-102`), written one key at a
time through `setEnv` (`:752-760`, MRI `env_aset` / `env_delete`). dotenv calls
two bulk writers that have no port (`grep -rn "env_update\|env_replace"
packages/ruby-compat/lib` is empty) and no native JS form:

- `ENV.update(hash) { |key, old_value, new_value| … }`
  (`vendor/dotenv/v3.2.0/lib/dotenv.rb:101-112`): MRI `env_update`
  (`vendor/ruby/v3.3.11/hash.c:6637`), whose block arm is
  `env_update_block_i` (`:6590`) — the block runs only for a key that already
  exists, and its result is what is stored — and whose blockless arm is
  `env_update_i` (`:6583`).
- `ENV.replace(hash)` (`dotenv.rb:91`): MRI `env_replace` (`:6565`), which
  sets every pair and then deletes each name the hash did not hold
  (`env_replace_i`, `:6537`).

## Acceptance criteria

- [ ] Both are ported in `packages/ruby-compat/lib/process-adapter.ts` beside
      `setEnv`, each with its MRI citation, writing through `setEnv` so the
      host environment and the mirror stay in step.
- [ ] `ENV.update` returns `ENV`, takes more than one hash as MRI's `argc`
      loop does, and with a block stores the block's result for an existing
      key and the new value for an absent one.
- [ ] `ENV.replace` removes names absent from the argument and returns `ENV`.
- [ ] A non-String value raises `TypeError` as `env_aset` does, if `setEnv`
      does not already (read `hash.c:4975-4985` before deciding).
- [ ] Tests are ported from `vendor/ruby/v3.3.11/spec/ruby/core/env/update_spec.rb`
      and `replace_spec.rb`, mapped as `packages/parity/lib/test-compare/compare.ts:135-141`
      maps ruby-compat's other ruby/spec files. `merge_spec.rb` beside them
      covers `ENV.merge!`, the same C function; port the alias with it if the
      spec file is shared, else leave it.
- [ ] `ENV.to_h`, `ENV.keys` and `ENV.key?` get no helper: they are
      `{ ...ENV }`, `Object.keys(ENV)` and `Object.hasOwn(ENV, key)`.

## Verification

```sh
pnpm vitest run packages/ruby-compat/test/process-adapter
pnpm parity:api:extra --package ruby-compat
```
