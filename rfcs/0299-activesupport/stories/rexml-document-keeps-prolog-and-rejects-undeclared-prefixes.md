---
title: "rexml Document keeps nodes outside the root and rejects undeclared prefixes"
status: draft
updated: 2026-12-24
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/activesupport/lib/rexml/document.ts` is the in-repo stand-in for the rexml gem. `ActiveSupport::XmlMini_REXML` parses with it, and since trails#11808 `LetterOpenerWeb::Letter` parses, edits and writes with it. Two behaviours still differ from rexml 3.4.4, both checked with local Ruby while porting trails#11808:

- `Document#toString` returns `this.root.toString()`, and the parser discards every comment and instruction outside the root element. In rexml a Document is an Element whose children include the XML declaration, doctype, comments and instructions, and `rexml/formatters/default.rb` `write_document` writes them all. `REXML::Document.new('<?xml version="1.0"?><!DOCTYPE r><!-- c --><r/><?pi x?>').to_s` is `<?xml version='1.0'?><!DOCTYPE r><!-- c --><r/><?pi x?>`; the port returns `<r/>`.
- An undeclared namespace prefix is accepted. `rexml/parsers/baseparser.rb` raises `REXML::UndefinedNamespaceException`, a `ParseException` (`rexml/undefinednamespaceexception.rb:4-6`), with the message `Undefined prefix a found` for `REXML::Document.new("<a:r/>")`; the port returns a document.

`Letter` (letter_opener_web v3.0.0 `app/models/letter_opener_web/letter.rb:82,114`) only writes fragments with no prolog, so neither shows there today.

## Acceptance criteria

- [ ] `Document` keeps the nodes outside the root as its own children, and `toString` writes them in source order as rexml does, for the example above and for a document with only a root.
- [ ] Parsing an undeclared element or attribute prefix raises `UndefinedNamespaceException`, a subclass of `ParseException`, with rexml's message; a declared prefix and `xml:` still parse.
- [ ] Trails tests in `packages/activesupport/test/rexml/document.trails.test.ts` cover both and fail without the change.
- [ ] The XmlMini REXML engine tests and the letter-opener tests still pass.
