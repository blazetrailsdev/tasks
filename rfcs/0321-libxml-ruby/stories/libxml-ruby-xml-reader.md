---
title: "libxml-ruby-xml-reader"
status: draft
updated: 2026-12-20
rfc: "0321-libxml-ruby"
cluster: null
packages: []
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

`LibXML::XML::Reader` (`vendor/libxml-ruby/6.0.0/ext/libxml/ruby_xml_reader.c:1149`, `rb_define_class_under(mXML, "Reader", rb_cObject)`) has no trails port. `test_error.rb:21-57` (`test_handler`, `test_reset_handler`) drive `LibXML::XML::Reader.string('<foo').read` to raise through the error handler, so `packages/libxml-ruby/test/test-error.test.ts` skips them as `BLOCKED:` on this story. `test_reader.rb` is likewise unported.

## Acceptance criteria

- [ ] Port `XML::Reader` (`reader.ts`) with `Reader.string`, `Reader.file`, `Reader.io`, `Reader.document` and `#read`, raising `XML::Error` through `Error.getHandler()` like `ruby_xml_reader.c`.
- [ ] Un-skip `handler` and `reset handler` in `test-error.test.ts`.
