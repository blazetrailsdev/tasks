---
title: "Node handler loads config/puma/<env>.ts and honours -C as Puma does"
status: done
updated: 2026-11-30
rfc: "0251-clustered-serving"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: 1
pr: trails#10939
claim: "2026-11-30T13:13:38Z"
assignee: "puma-config-env-specific-and-config-flag"
blocked-by: null
closed-reason: null
---

## Context

`packages/rackup/lib/handler/node.ts` `Node.run` reads only `config/puma.ts`
(via `DSL#loadFrom`, `packages/rackup/lib/dsl.ts`). Puma's Rack handler
(`lib/rack/handler/puma.rb`, not vendored) builds `Puma::Configuration`, whose
default config paths are `config/puma/<environment>.rb` and then
`config/puma.rb`, and it honours `-C` / `options[:config_files]`. trails
ignores the env-specific file and `-C`.

## Acceptance criteria

- `Node.run` loads `config/puma/<environment>.ts` if it exists, otherwise `config/puma.ts`, in Puma's default-path order.
- An explicit config file (Puma's `-C`) overrides the default lookup.
- A trails test covers both lookups.
