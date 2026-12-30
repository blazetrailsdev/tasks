---
title: "ar models:dump uses the app's inflections"
status: in-progress
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: models-dump
packages: [activerecord-cli]
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#12083
claim: "2026-12-30T18:48:47Z"
assignee: "thor-class-macros-type-check-in-a-subclass"
blocked-by: null
closed-reason: null
---

## Context

An app with `inflections("en", (i) => i.acronym("ISBN"))` in
`config/initializers/inflections.ts` calls its model `ISBNCode`. `ar models:dump` writes
`IsbnCode` for `isbn_codes`, since it loads no part of the app. The class then has another
name than the one the app's `classify` gives, so `className` defaults and `constantize`
look for a class that does not exist. Irregular plurals have the same problem.

## Acceptance criteria

- [ ] The command loads `config/initializers/inflections.ts` or `.js` when there is one,
      and nothing else of the app.
- [ ] `--inflections <path>` names another file. A file that throws stops the command with
      its message.
- [ ] `isbn_codes` gives `ISBNCode`, and an association to it needs no `className`.
- [ ] Class names agree with `classify` in the running app, for an acronym, an irregular
      plural and an uncountable word.
