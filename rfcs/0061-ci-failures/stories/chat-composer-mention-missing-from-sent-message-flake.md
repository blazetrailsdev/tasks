---
title: "chat-composer-mention-missing-from-sent-message-flake"
status: done
updated: 2026-12-12
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11385
claim: "2026-12-12T22:03:27Z"
assignee: "chat-composer-mention-missing-from-sent-message-flake"
blocked-by: null
closed-reason: null
---

## Context

The Chat System Tests job fails intermittently in `examples/chat/test/system/composer.test.ts`, in the flow that types `Hey @Jas`, picks the mention and sends. Each time one test of 31 fails, and `assertSelector(lastMessageSelector(".mention"), "Jason")` times out with "Matcher did not succeed in time ... expected 0 to be greater than 0":

- "mentioning a user with @ inserts a mention attachment", `composer.test.ts:135`: job 150694430169 (branch addressable-uri-idna-normalize-origin-and-equality-47ab)
- "editing a message with a mention keeps the mention", `composer.test.ts:150` (before the edit step): job 150698078852 (same branch) and job 150712081971 (trails#11380)

The two branches are unrelated. trails#11380 passed the same job on its two earlier pushes. The wait is for the sent message to show a mention, so either `pickMention` returned before the mention was inserted, or the message was sent or rendered without it. The cause has not been established.

## Acceptance criteria

- The cause is identified (test helper, composer, or message rendering) and fixed there; no retry and no longer timeout.
- Test names are unchanged.
- The two tests pass 20 consecutive runs under CPU load comparable to CI.
