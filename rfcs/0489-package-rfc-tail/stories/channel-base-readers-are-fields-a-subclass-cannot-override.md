---
title: "Channel::Base params, connection and identifier are fields a subclass getter cannot override"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

Rails declares `attr_reader :params, :connection, :identifier`
(`vendor/rails/v8.1.4.1/actioncable/lib/action_cable/channel/base.rb:118`) and its `initialize` writes the instance variables.
A channel that defines `def params` overrides the reader, and the framework calls the override. In
`packages/actioncable/lib/channel/base.ts:100-102` the three are `readonly` fields that the constructor assigns (`:147-149`),
so each channel has an own property that hides a subclass's `get params()`, and a getter without a setter makes the
constructor's assignment throw. Found in trails#12139, whose `packages/app-parity/README.md` tells apps to redeclare the
field instead.

## Acceptance criteria

- [ ] `params`, `connection` and `identifier` are read through prototype accessors over the values the constructor stores.
- [ ] A channel subclass with `get params()` constructs, and `channel.params` returns the override's value.
- [ ] The sentence on `params` of `ActionCable::Channel::Base` in `packages/app-parity/README.md` is removed or names a
      property that still behaves so.
