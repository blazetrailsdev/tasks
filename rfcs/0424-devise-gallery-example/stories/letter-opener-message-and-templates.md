---
title: "letter-opener: port Message and its two templates"
status: in-progress
updated: 2026-12-24
rfc: "0424-devise-gallery-example"
cluster: letter-opener
packages: ["letter-opener"]
deps: ["letter-opener-package-setup"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11829
claim: "2026-12-24T23:37:30Z"
assignee: "launchy-open-finds-the-browser-before-launching"
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 4.
`lib/letter_opener/message.rb` (139 lines), `templates/default.html.erb` (138) and
`templates/light.html.erb` (11), with `spec/letter_opener/message_spec.rb` (33 examples).

`render` evaluates the template with `ERB.new(template).result(binding)`. trails compiles
templates at build time: `packages/ruby-compat/lib/tse.ts` explains `TSE`, and
`packages/devise/package.json`'s `build:templates` script is an example of the build step.

## Acceptance criteria

- [ ] `Message` is ported method for method, including `<=>`, `autoLink`,
      `attachmentFilename` and `renderedMessages`.
- [ ] All 33 examples pass, with the ISO-2022-JP subject among them.
- [ ] A message's subject, addresses and body are escaped in the page. A test sends HTML
      in each.
- [ ] An attachment name cannot write outside the message's directory: the characters
      Ruby's `tr` replaces are replaced.
- [ ] An unknown `messageTemplate` raises the same error Ruby's `File.read` would.
- [ ] Both templates ship compiled in the built package.
