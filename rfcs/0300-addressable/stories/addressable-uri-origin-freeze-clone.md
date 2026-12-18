---
title: "addressable-uri-origin-freeze-clone"
status: draft
updated: 2026-12-18
rfc: "0300-addressable"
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

Unported `Addressable::URI` methods: `origin` / `origin=` (`vendor/addressable/addressable-2.10.0/lib/addressable/uri.rb:1440`, `:1459`), `freeze` (`:976`), `initialize_clone` (`:2880`), `prepare_to_freeze` (`:2890`). trails: `packages/addressable/lib/uri.ts`; `initializeCopy` exists, the freeze path does not. A 2026-12-12 ruling closed addressable-uri-idna-normalize-origin-and-equality as not wanted; the operator reversed it on 2026-12-18 with "get addressable to 100% parity, api and test".

uri_spec.rb describes in `packages/addressable/parity.config.ts`: "when frozen", "when frozen with components it holds", "when normalized and then deeply frozen", "when initialized from frozen individual components", "when parsed from a frozen string", "when cloned", "when assigned an origin", "when assigned an origin with an empty port"; spec file `origin_spec.rb`.

## Acceptance criteria

- The methods are ported under their Rails names; `rbObjClone` dispatches `initializeClone`.
- Those describes and `origin_spec.rb` are ported and removed from `parity.config.ts`.
