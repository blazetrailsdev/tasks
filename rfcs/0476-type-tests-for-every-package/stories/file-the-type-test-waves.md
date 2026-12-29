---
title: "File the stories that give every remaining package a type test"
status: in-progress
updated: 2026-12-29
rfc: "0476-type-tests-for-every-package"
cluster: package-type-tests
packages: ["scripts"]
deps: ["type-tests-for-pundit-kaminari-and-jwt", "guard-every-package-has-a-type-test"]
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12030
claim: "2026-12-29T17:36:05Z"
assignee: "file-the-type-test-waves"
blocked-by: null
closed-reason: null
---

## Context

The RFC's target is no published package without a type test. Its other stories cover the five packages that have one and the three in the pilot. The rest are filed here, once the pilot has measured what a package costs. Without this story the RFC could run out of open stories far from its target.

## Acceptance criteria

- Every package in `parity/type-tests-pending.json` is named in exactly one story of this RFC, in the order the RFC's Rollout suggests.
- Each story's `est-loc` comes from the pilot's cost per package and is under the 700 LOC limit.
- A package whose README leads with a model macro depends on the story that types that macro.
- The RFC's Rollout names the stories.
