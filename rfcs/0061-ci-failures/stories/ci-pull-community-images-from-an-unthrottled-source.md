---
title: "ci-pull-community-images-from-an-unthrottled-source"
status: draft
updated: 2026-12-18
rfc: "0061-ci-failures"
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

`.github/workflows/ci.yml:1778` (`chrislusf/seaweedfs`) and `ci.yml:1781` (`fsouza/fake-gcs-server`) in the Active Storage Cloud Tests job name no registry, so they are pulled anonymously from Docker Hub. That can fail with the same `toomanyrequests` refusal that `ci-pull-official-images-from-an-unthrottled-source` (trails#11567) addressed for the official images. `mirror.gcr.io` caches only frequently pulled images, so these two may not be served from it.

## Acceptance criteria

- [ ] Both images are pulled from a source whose documented limits do not refuse a shared runner address, with the tag and digest unchanged.
- [ ] At least five full CI runs pass with no refused pull in Active Storage Cloud Tests.
