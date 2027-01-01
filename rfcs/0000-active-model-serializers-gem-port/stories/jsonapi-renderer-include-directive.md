---
title: "Create @blazetrails/jsonapi-renderer with IncludeDirective"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: setup
packages: ["jsonapi-renderer"]
deps: ["ams-vendor-sources"]
deps-rfc: []
est-loc: 340
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`IncludeDirective` parses `"author,comments.author"` and its hash and array forms, with the `*`
and `**` wildcards. It is the only part of the gem that active_model_serializers uses.

- Keys are often the request's `include` parameter, so an unknown, empty or `__proto__` segment
  must behave as in Ruby.
- `valid_json_key_name_regex` uses `^` and `$`, which match at line breaks in Ruby. Port it
  with the `m` flag.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/jsonapi-renderer/v0.2.2/lib/jsonapi/`:

- `include_directive.rb` (57 lines)

`vendor/jsonapi-renderer/v0.2.2/lib/jsonapi/include_directive/`:

- `parser.rb` (51 lines)

`vendor/jsonapi-renderer/v0.2.2/spec/`:

- `include_directive_spec.rb` (78 lines, 10 tests)

`vendor/jsonapi-renderer/v0.2.2/spec/include_directive/`:

- `parser_spec.rb` (67 lines, 7 tests)

## Acceptance criteria

- [ ] `packages/jsonapi-renderer` exists, is published and parity-enrolled. The files of `jsonapi-renderer-documents` are `CONVERGEABLE` `unportedFiles` rows naming that story.
- [ ] Trails-only: `__proto__` and `constructor` as include paths raise or miss as any other unknown name does.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
