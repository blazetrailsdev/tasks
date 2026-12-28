---
title: "Attribute an on_load block's include to the hook's target class instead of dropping it"
status: draft
updated: 2026-09-04
rfc: "0332-parity"
cluster: null
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 180
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

An `include` inside `ActiveSupport.on_load(:hook)` lands on the class that runs the hook. The extractor
now records it per hook and resolves it onto that class as `bootMixins`
(`record_on_load_include`, `record_load_hook_target` and the resolution pass in
`packages/parity/lib/api-compare/extract-ruby-api.rb:1805-1820,6440`, trails#10046).

`record_load_hook_target` reads one shape only: a parenthesised call whose second argument is `self`.
Rails also writes the paren-less call that names the class:

```ruby
# actionpack/lib/action_dispatch/http/request.rb:546
ActiveSupport.run_load_hooks :action_dispatch_request, ActionDispatch::Request
```

So the two includes on that hook still land nowhere: `RequestCookieMethods`
(`actionpack/lib/action_dispatch/middleware/cookies.rb:93-95`) and `PermissionsPolicy::Request`
(`actionpack/lib/action_dispatch/http/permissions_policy.rb:191-193`). Active Record's and Action
Cable's `Base` hooks name a constant too (`activerecord/lib/active_record/base.rb:336`,
`actioncable/lib/action_cable/channel/base.rb:349`).

## Acceptance criteria

- `record_load_hook_target` reads the paren-less form and a constant second argument, resolved from the
  enclosing namespace.
- `RequestCookieMethods` resolves onto `ActionDispatch::Request`. `JobRuntime` stays off
  `ActiveRecord::Railtie`, and a hook with no known target still records nothing.
- Extractor tests cover the paren-less form and the constant argument.
- The PR body reports each package's expected-method count before and after.
