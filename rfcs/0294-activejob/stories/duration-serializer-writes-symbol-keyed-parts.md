---
title: "DurationSerializer writes Symbol-keyed parts without zeros"
status: draft
updated: 2026-12-27
rfc: "0294-activejob"
cluster: packages
packages: ["activejob"]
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

`DurationSerializer#serialize` (`packages/activejob/lib/serializers/duration-serializer.ts`) serializes
`toA(duration.parts)`. In Rails (`activejob/lib/active_job/serializers/duration_serializer.rb`) `parts` is a
Hash with Symbol keys that holds only the parts the duration has. For `16.years + 1.minute`:

    Rails:  "parts":[[{"_aj_serialized":"ActiveJob::Serializers::SymbolSerializer","value":"years"},16],[{…,"value":"minutes"},1]]
    trails: "parts":[["years",16],["months",0],["weeks",0],["days",0],["hours",0],["minutes",1],["seconds",0]]

So a job enqueued by trails and run by Rails gets a Duration whose `parts` has String keys. Found by fuzzing.

## Acceptance criteria

- [ ] The serialized parts match Rails: Symbol keys through `SymbolSerializer`, no zero parts, in the duration's own order.
- [ ] Deserializing reads what Rails writes, and a round trip gives an equal Duration.
- [ ] A test pins the JSON above.
