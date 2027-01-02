---
title: "html-sanitizer-subclass-allowed-tags-nil"
status: in-progress
updated: 2027-01-02
rfc: "0315-html-sanitizer"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12196
claim: "2027-01-02T01:10:23Z"
assignee: "html-sanitizer-subclass-allowed-tags-nil"
blocked-by: null
closed-reason: null
---

# html-sanitizer: a SafeListSanitizer subclass does not inherit allowed_tags

## Context

`Scrubber::SafeList.included` (`vendor/rails-html-sanitizer/v1.7.2/lib/rails/html/sanitizer.rb:146-154`)
opens `class << klass; attr_accessor :allowed_tags; attr_accessor :allowed_attributes; end` and assigns
both on `klass`. The value is an ivar of that one class, so a subclass that does not assign its own reads
`nil` (run under ruby 3.3.11), and `scrub` (`sanitizer.rb:160-172`) takes its
`else fragment.scrub!(:strip)` arm.

trails' included hook (`packages/html-sanitizer/lib/sanitizer.ts:270`) assigns plain statics
(declared at `:355`). A JS subclass reads its parent's static through the prototype chain, so it
sanitizes with the parent's tags and the `strip` arm is unreachable.

## Acceptance criteria

- `allowedTags` and `allowedAttributes` on a subclass of `HTML4.SafeListSanitizer` /
  `HTML5.SafeListSanitizer` that assigns neither answer `null`, and its `sanitize` scrubs with `strip`.
- A subclass that assigns its own is unaffected, and so is its parent.
- A test covers the subclass and fails on the plain statics.
