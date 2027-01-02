---
title: "loofah-document-scrub-bang-is-declaration-only"
status: draft
updated: 2027-01-02
rfc: "0315-html-sanitizer"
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

Once `parity:api` reads a `declare` class property as a declaration without a body (`declare-class-property-is-not-extracted-as-bodyless`, RFC 0492), these names have only a `declare` in the file their Rails file maps to, so they count as declaration-only:

- `scrubBang` in `packages/html-sanitizer/lib/loofah/html4/document.ts`, `html5/document.ts` and `xml/document.ts`

Rails: `vendor/loofah/v2.25.3/lib/loofah/concerns.rb:32` (`ScrubBehavior::Node#scrub!`), included by each Document class. The port's body is in `loofah/concerns.ts`, and the comparison does not connect the include to it.

## Acceptance criteria

- [ ] The mixin's `scrubBang` body is credited to the three Document classes through their include, or each class is given the form Rails has.
- [ ] The names leave the `DeclOnly` column of `pnpm parity:api --package loofah`, with no baseline row added.
