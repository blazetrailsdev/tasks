---
title: "responders: port HttpCacheResponder, CollectionResponder and ControllerMethod"
status: in-progress
updated: 2026-12-08
rfc: "0273-devise-gem-port"
cluster: responders
packages: ["responders"]
deps: [responders-action-controller-responder]
deps-rfc: []
est-loc: 420
priority: null
pr: trails#11267
claim: "2026-12-08T20:54:43Z"
assignee: "devise-module-config-and-orm"
blocked-by: null
closed-reason: null
---

## Context

`vendor/responders/v3.2.1/lib/responders/http_cache_responder.rb` (46),
`collection_responder.rb` (33), `controller_method.rb` (42), with tests
`http_cache_responder_test.rb` (125), `collection_responder_test.rb` (84),
`controller_method_test.rb` (74). `ControllerMethod#responders` builds a
responder subclass by including the named modules.

## Acceptance criteria

- Three files and three tests ported and passing.
- `packages/responders/lib/responders.ts` imports `./responders/controller-method.js`, the port
  of `require "responders/controller_method"` (`vendor/responders/v3.2.1/lib/responders.rb:16`).
