---
title: "variation-transformer-reads-active-storage-variant-transformer"
status: draft
updated: 2026-12-15
rfc: "0298-activestorage"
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

Rails' `ActiveStorage::Variation#transformer` is `ActiveStorage.variant_transformer.new(transformations.except(:format))` (`vendor/rails/v8.1.4.1/activestorage/app/models/active_storage/variation.rb:85`). `engine.rb:101-109` sets `variant_transformer` for each processor. trails hard-codes `Transformers.ImageProcessingTransformer` (`packages/activestorage/lib/app/models/active-storage/variation.ts`, `transformer()`). Found in review of trails#11449.

## Acceptance criteria

- Port `ActiveStorage.variant_transformer` and the engine initializer that sets it.
- `Variation#transformer` reads it, as Rails does.
