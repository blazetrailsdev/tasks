---
title: "AbstractController::Collector is a plain module with its Mime methods fixed before the include"
status: closed
updated: 2026-12-04
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: needs-ruling
packages: [actionpack]
deps: [claude-md-records-live-include-rulings]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11079
claim: "2026-12-04T01:16:25Z"
assignee: "collector-mime-methods-fixed-before-the-include"
blocked-by: null
closed-reason: "FALSIFIED: operator marked AbstractController::Collector reopenable (2026-12-04), reversing the fixed set for this site; respond_to_test.rb:334-337 registers Mime types after the include. Continues as 0275 collector-mime-methods-use-reopenable on trails#11079."
---

## Context

Split out of `routing-url-for-and-collector-plain-modules` (2026-12-03), whose other sites wait on RFC 0266 question 3.

`AbstractController::Collector` (`packages/actionpack/lib/abstract-controller/collector.ts`) defines one method per Mime type. Rails runs `generate_method_for_mime` from `Mime::Type.register_callback` (`vendor/rails/v8.0.5.2/actionpack/lib/abstract_controller/collector.rb:21-23`), so a type registered after the include adds a method to every includer. RFC 0266 question 2 ruled that case a permanent limit (option B): the set is fixed before the include.

## Acceptance criteria

- [ ] `Collector` is a plain-object module with no `new Module(` or `superMethod(`, and its methods for every Mime type registered at load are members before any includer includes it.
- [ ] A Mime type registered after the include does not reach existing includers. The definition cites the permanent limit in CLAUDE.md, and a test pins both arms.
- [ ] `pnpm parity:modules:tighten` lowers actionpack's marks.
