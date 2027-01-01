---
title: "Callbacks inside an aasm block are not macros of the model"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: extraction
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12186
claim: "2027-01-01T21:59:04Z"
assignee: "aasm-callbacks-are-not-model-macros"
blocked-by: null
closed-reason: null
---

## Context

`CALLBACK` (`packages/app-parity/lib/extract-ruby-app.rb:20`) matches every call named
`before_`, `after_` or `around_` in a model file, whatever block it is in:

```ruby
aasm do
  state :draft, initial: true
  after_all_transitions :log_it
end
```

`after_all_transitions` is counted as a macro of the model, and `scaffold` writes
`this.afterAllTransitions(":logIt")` on the class, which does not exist. A port that writes it
where the `@blazetrails/aasm` README does, inside `this.aasm((aasm) => { … })`, scores it as
missing, so a model that uses it can never reach 100%.

## Acceptance criteria

- [ ] `after_all_transitions`, `after_all_events` and the other callbacks inside an `aasm`
      block are not macros of the model, and `scaffold` does not write them on the class.
- [ ] A port written as the aasm README shows scores 100%.
- [ ] A callback outside the block, and `before_save` inside `with_options`, count as before.
- [ ] The PR states the change in the score on writebook.
