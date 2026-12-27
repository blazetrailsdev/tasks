---
title: "Builder: text that starts with a colon is a String, not a Symbol"
status: in-progress
updated: 2026-12-27
rfc: "0466-ruby-symbols-in-data-positions"
cluster: builder
packages: ["builder", "actionview"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11959
claim: "2026-12-27T20:41:51Z"
assignee: "builder-colon-text-is-a-string"
blocked-by: null
closed-reason: null
---

## Context

Builder gives a Symbol a different meaning from a String in three places: the first argument of `tag!`
(a namespace), an attribute value, and an argument of `declare!`
(`vendor/builder/v3.3.0/lib/builder/xmlbase.rb:43`, `xmlmarkup.rb:222,326-333`). The port decides by the
leading colon (`packages/builder/lib/xmlbase.ts:44-46`, `xmlmarkup.ts:46,113,154`), so text that starts
with a colon takes the Symbol arm. For `xml.title(":hi there")` Ruby answers
`<title>:hi there</title>` and trails answers `<title:hi there/>`.

ActionView's `AtomFeedBuilder` (`packages/actionview/lib/helpers/atom-feed-helper.ts`) goes through the
same code. It ships before the rest of the RFC, so its PR also adds the data-position rule to
CLAUDE.md, which today forbids a JS `Symbol` for a Ruby one. The trailmap audit
`js-symbols-strategy` has more cases to test.

## Acceptance criteria

- [ ] `tagBang`, `_attrValue`, `declareBang` and the text paths take the Symbol arm only for a JS symbol (`typeof x === "symbol"`), and read its name from `description`.
- [ ] Every string is text: as an argument and as an attribute value it gives Ruby Builder's output. A trails test pins each case in the audit, and fails on the unfixed code.
- [ ] A trails test pins an atom feed entry whose title starts with a colon.
- [ ] `markupbuilder.test.ts` spells Ruby's Symbols as `Symbol.for("RDF")`; test names and expected output do not change.
- [ ] `_method_missing`'s tag name and the `quote:` option are code-only positions and keep their spelling.
- [ ] CLAUDE.md, "A Ruby Symbol is a JS string, never a JS `Symbol`", states the three positions of the RFC's Design section, with one example each.

## Definition of done

Checking the text against a name pattern does not close this story. The type decides, not the content.

## Verification

```bash
pnpm vitest run packages/builder/test
```
