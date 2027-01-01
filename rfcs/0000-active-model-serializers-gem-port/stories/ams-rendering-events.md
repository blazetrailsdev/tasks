---
title: "Render callbacks, the notification and the log line"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: core
packages: ["active-model-serializers"]
deps: ["ams-attributes"]
deps-rfc: []
est-loc: 190
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Each render sends `render.active_model_serializers` with the serializer and the adapter, and logs
`Rendered PostSerializer with ActiveModelSerializers::Adapter::Attributes (1.2ms)`.

`notify` wraps `serializable_hash`, `as_json` and `to_json` by `alias_method`. The wrapped methods
are async, so the event must finish, and the log tag must be removed, after the promise settles.
`instrument` and `tagged` in `activesupport` already wait for a promise.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/`:

- `callbacks.rb` (15 lines)
- `logging.rb` (73 lines)
- `serializable_resource.rb` (`include Logging` and the `notify` lines, about 4 lines)

`vendor/active_model_serializers/v0.10.16/test/active_model_serializers/`:

- `logging_test.rb` (64 lines, 7 tests)

## Acceptance criteria

- [ ] `SerializableResource` sends the event from `serializableHash`, `asJson` and `toJSON`.
- [ ] The event's duration includes awaited associations, and a rejected render still finishes the event.
- [ ] The log line's class names are the Ruby names, so an app's log parser keeps working.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
