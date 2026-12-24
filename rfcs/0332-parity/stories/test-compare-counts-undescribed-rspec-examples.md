---
title: "parity:test: count RSpec examples with no description (it { should ... })"
status: in-progress
updated: 2026-12-24
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11797
claim: "2026-12-24T13:43:50Z"
assignee: "test-compare-counts-undescribed-rspec-examples"
blocked-by: null
closed-reason: null
---

## Context

RSpec allows an example with no description, whose name is generated from its
matcher. lograge has three
(`vendor/lograge/v0.16.0/spec/lograge_spec.rb:195`, `:212`, `:217`):

```ruby
it { should eq(payload.merge(appended: true, custom_payload: { user_id: '24601' })) }
```

The Ruby test extractor drops them. `process_it`
(`packages/parity/lib/test-compare/extract-ruby-tests.rb:858-860`) returns when
there is no description, and `process_it_paren` (`:881-884`) falls back to
`generated_description`, which reads the `x.should == y`, `insist` and
`expect(...).to` forms but not a bare `should` on the implicit subject.

So `parity:test` reports lograge at 147/147 with three upstream examples missing
from the total. trails#11767 ported them, but nothing would fail if they were
deleted.

## Acceptance criteria

- [ ] `it { should <matcher> }`, `it { should_not <matcher> }` and `it { is_expected.to <matcher> }` are extracted, under a description generated the way the extractor's other generated descriptions are.
- [ ] Two undescribed examples in one group stay separate rows.
- [ ] lograge's three examples are counted and matched, and `parity:test` for lograge stays at 100%.
- [ ] Every other vendored RSpec suite is re-measured. Newly counted examples are ported, or filed against their package.
- [ ] A case in the extractor's tests covers each form.
