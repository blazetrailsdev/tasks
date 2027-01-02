---
title: "AmbiguousSourceReflectionForThroughAssociation takes Rails' five arguments and prints its message"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: configuration-and-errors
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 70
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

`AmbiguousSourceReflectionForThroughAssociation` in trails takes `(owner, association, sources)` and has a message of its own: "Ambiguous source reflection for through association 'x' on Y. Possible sources: ... Specify :source to resolve." (`packages/activerecord/lib/associations/errors.ts`, raised at `packages/activerecord/lib/reflection.ts:1323`).

Rails takes `(klass, macro, association_name, options, possible_sources)`, copies `options` with `source` set to the first possible source, and prints an example declaration (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/errors.rb:203-216`):

    Ambiguous source reflection for through association. Please specify a :source directive on your declaration like:

      class <klass> < ActiveRecord::Base
        <macro> :<association_name>, <example_options>
      end

## Acceptance criteria

- The constructor has Rails' five parameters in Rails' order, and the message is Rails' text, with the options rendered as Ruby prints a Hash.
- The raise site in `ThroughReflection#sourceReflectionName` passes the same five values Rails passes.
- A test asserts the whole message.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

The constructor still takes three arguments and has its own message.
