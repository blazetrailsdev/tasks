---
title: "A def in an instance_eval block is a singleton method"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12103
claim: "2026-12-31T01:30:42Z"
assignee: "a-def-in-instance-eval-is-a-singleton-method"
blocked-by: null
closed-reason: null
---

## Context

A `def` in a `base.instance_eval` block defines a singleton method of `base`. `visit_call_node` in
`packages/app-parity/lib/extract-ruby-app.rb` handles that block like a `class_eval` one, so the method is
recorded as an instance method, and the port's static method does not match it:

```ruby
def self.included(base)
  base.instance_eval do
    def lookup(id) = find(id)
  end
end
```

It was read so before trails#12080 too. `instance_exec` does the same.

## Acceptance criteria

- [ ] A `def` in an `instance_eval` or `instance_exec` block of a hook's parameter is a singleton method.
- [ ] Macros and filters in the block count as they do today, and a `def` in `class_eval` stays an instance method.
- [ ] A test covers both.
