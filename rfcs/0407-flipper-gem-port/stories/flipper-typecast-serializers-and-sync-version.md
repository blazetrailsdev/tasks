---
title: "flipper: port Typecast, the serializers, Registry and SyncVersion"
status: in-progress
updated: 2026-12-25
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-package-setup"]
deps-rfc: []
est-loc: 660
priority: null
pr: trails#11866
claim: "2026-12-25T21:44:32Z"
assignee: "flipper-typecast-serializers-and-sync-version"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 7: gate keys and values are stored data and keep Ruby's spelling.
`Typecast.to_feature_name` cleans names through `scrub`,
`\p{Default_Ignorable_Code_Point}` and `[[:space:]]`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/typecast.rb` (141 lines)
- `lib/flipper/serializers/json.rb` (17 lines)
- `lib/flipper/serializers/gzip.rb` (22 lines)
- `lib/flipper/registry.rb` (68 lines)
- `lib/flipper/sync_version.rb` (61 lines)
- `spec/flipper/typecast_spec.rb` (294 lines, 61 examples)
- `spec/flipper/serializers/json_spec.rb` (13 lines, 2 examples)
- `spec/flipper/serializers/gzip_spec.rb` (13 lines, 2 examples)
- `spec/flipper/registry_spec.rb` (140 lines, 14 examples)
- `spec/flipper/sync_version_class_spec.rb` (44 lines, 7 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] `Registry` is synchronous: its `Mutex` guards no I/O, and
      `Flipper.register` must stay callable without `await`.
- [ ] Examples about a String in another encoding are parked with a
      `PERMANENT-SKIP:` line citing `docs/porting/strings.md`.
