---
title: "activemodel/activesupport: generated_attribute_methods without live include"
status: in-progress
updated: 2026-12-05
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: conversion
packages: ["activemodel", "activesupport"]
deps:
  [claude-md-records-live-include-rulings, ruby-compat-define-method-writes-through-to-includers]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11136
claim: "2026-12-05T04:02:44Z"
assignee: "abstract-controller-rendering-drops-the-carrier"
blocked-by: null
closed-reason: null
---

## Context

`packages/activemodel/src/attribute-methods.ts:360` and
`packages/activesupport/src/current-attributes.ts:229` create
`generated_attribute_methods` as `new Module()`, include it at once, and
define attribute methods into it later. Rails:
`activemodel/lib/active_model/attribute_methods.rb` `generated_attribute_methods`,
`activesupport/lib/active_support/current_attributes.rb`.

## Acceptance criteria

- Each generated module is a plain-object module. Its methods are written to the
  including class at definition time with no carrier, under RFC 0266's question 1
  ruling as amended 2026-12-04 (RFC 0275's `reopenable` mark, methods defined with
  `rbModDefineMethod`; no hand-written write-through), and
  the Rails precedence is kept (a class body method outranks a generated one).
- activemodel attribute-method tests and current-attributes tests pass.
