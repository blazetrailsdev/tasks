---
title: "digest-instance-lazy-hash"
status: in-progress
updated: 2026-12-19
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11594
claim: "2026-12-19T22:09:41Z"
assignee: "digest-instance-lazy-hash"
blocked-by: null
closed-reason: null
---

## Context

packages/ruby-compat/lib/digest.ts DigestInstance creates its hash object in the constructor. csrfTokenHmac (packages/actionpack/lib/action-controller/metal/request-forgery-protection.ts:579) builds OpenSSL::Digest::SHA256.new only to name the HMAC's digest, so every form pays for a createHash it never uses: about 240 ms in a room-page profile.

This is on the chat bench's room page (RFC 0381), where every message renders reaction-button forms through form_with.

## Acceptance criteria

- The hash object is created on first use, so an HMAC's digest argument costs no createHash.
- The change carries its @perf receipt, and the touched package's tests pass.
