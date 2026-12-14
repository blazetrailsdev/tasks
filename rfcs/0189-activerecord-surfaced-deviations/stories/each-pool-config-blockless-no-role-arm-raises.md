---
title: "PoolManager#eachPoolConfig: a blockless no-role call answers the mapping, as each_value(&nil) does"
status: draft
updated: 2026-12-03
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`PoolManager#eachPoolConfig` (`packages/activerecord/lib/connection-adapters/pool-manager.ts`, no-role arm) calls `block!(pool)` for each pool of each shard map. When the call has no block, that throws `TypeError`.

Rails (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/connection_adapters/pool_manager.rb:26-34`):

```ruby
def each_pool_config(role = nil, &block)
  if role
    @role_to_shard_mapping[role].each_value(&block)
  else
    @role_to_shard_mapping.each_value do |shard_map|
      shard_map.each_value(&block)
    end
  end
end
```

With no block, the inner `shard_map.each_value(&nil)` returns an Enumerator that is thrown away, and the call returns the mapping. This came up in review of trails#11056. Nothing calls it that way today.

## Acceptance criteria

- The no-role arm mirrors Rails' inner `shard_map.each_value(&block)`. A blockless call returns `this._roleToShardMapping` and does not raise.
- The converged inner call adds no arm Rails lacks. One option is ruby-compat `eachValue(shardMap, block)` for the inner call, whose blockless form returns an enumerator.
- `pool-manager.trails.test.ts` covers a blockless `eachPoolConfig(null)`.
