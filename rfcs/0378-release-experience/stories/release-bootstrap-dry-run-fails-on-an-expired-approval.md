---
title: "release-bootstrap-dry-run-fails-on-an-expired-approval"
status: draft
updated: 2026-12-16
rfc: "0378-release-experience"
cluster: null
packages: []
deps:
  - bootstrap-asks-npm-nothing-when-nothing-is-new
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trails (`scripts/release/bootstrap-packages.sh`).

## Context

During alpha0.14's retry, the operator missed Pre-flight's npm 2FA link. npm failed with `E404 GET https://registry.npmjs.org/-/v1/done?authId=…` and printed a full Node error object into the run log, including Cloudflare `set-cookie` values. The script still exited 0. The step showed **ok**, and Bootstrap asked again with a new link.

## Acceptance criteria

- A failed or expired Trusted Publishers check fails the step with one line: `npm approval expired (link issued HH:MM, ~5 min lifetime)`. It does not print npm's raw error object.
- Response headers and cookies never reach the log.
- The script retries an expired approval once with a fresh link, and says so ("approval 1 expired; asking again"). The run page's banner picks up the new link (see `release-run-page-npm-banner-tracks-the-live-link`).
