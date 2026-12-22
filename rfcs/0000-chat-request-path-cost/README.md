---
rfc: "0000-chat-request-path-cost"
title: "Chat request path: the cost of a rendered page"
status: draft
created: 2026-12-22
updated: 2026-12-22
owner: "@deanmarano"
packages:
  - "actionpack"
  - "actiontext"
  - "actionview"
  - "activemodel"
  - "activerecord"
  - "activesupport"
  - "date"
  - "html-sanitizer"
  - "i18n"
  - "nokogiri"
  - "ruby-compat"
  - "solid-cache"
  - "sqlite3"
clusters:
  - copies
  - forms
  - html
  - database
---

<!-- Unnumbered until merge -->

# RFC — Chat request path: the cost of a rendered page

## Summary

On the chat benchmark, trails uses twice the web CPU per request that Rails does.
This RFC holds a story for each framework site over 1% of busy CPU in the first
profile, and proposes targets.

## Motivation

`chat-bench-first-profile` ran trails `main` (`fd602ef16f`) beside Campfire on the
Solid stack (Rails 8.1.4.1, Ruby 3.4.13 with YJIT) on one c7i.4xlarge boot,
2026-12-22, two rounds of each pass:

| Pass               | Metric                | trails      | Rails       | trails / Rails |
| ------------------ | --------------------- | ----------- | ----------- | -------------- |
| plain, 25 users    | web CPU per request   | 143, 155 ms | 79, 72 ms   | 1.97×          |
| plain, 25 users    | requests per second   | 5.8, 5.2    | 9.2, 9.8    | 0.58×          |
| plain, 25 users    | p95                   | 7.1, 7.1 s  | 4.5, 3.8 s  | 1.71×          |
| plain, 25 users    | anonymous RSS         | 394, 398 MB | 286, 287 MB | 1.38×          |
| plain, 2 users     | web CPU per request   | 169 ms      | 79 ms       | 2.15×          |
| cable, 100 sockets | web CPU per delivery  | 805, 788 µs | 641, 614 µs | 1.27×          |
| cable, 100 sockets | delivery p95          | 156, 135 ms | 173, 171 ms | 0.85×          |
| cable, 100 sockets | web memory per socket | 195, 193 KB | 415, 450 KB | 0.45×          |

The allocation pass read 51 MB allocated and 2.5 MB promoted per trails request.
The k6 mix has no think time, so one web core is saturated at any user count; the
2-user round shows that the CPU ratio does not come from queueing.

No single site explains the gap. The largest package, `ruby-compat`, is 20% of busy
CPU, `sqlite3` 15%, `activesupport` 9%, `activerecord` 8%, `actionview` 7%,
`nokogiri` 5%, garbage collection 5%, `actionpack` 5%.

## Design

One story per site. Each keeps the Rails behavior and citation, and changes only what
the work costs. Three of them first count the work against Rails (statements, cache
writes, parses, records), because a cost that comes from doing more than Rails does is
a fidelity bug and is fixed as one.

| Story                                          | Cluster  | Site                                                                    |
| ---------------------------------------------- | -------- | ----------------------------------------------------------------------- |
| `rb-obj-dup-array-takes-the-descriptor-path`   | copies   | rbObjDup copies an Array through property descriptors                   |
| `unpack1-hex-fast-path`                        | copies   | unpack1 "H\*" appends one character at a time                           |
| `csrf-token-encoding-and-hmac-cost`            | forms    | Masked CSRF tokens: Base64 and HMAC cost per form                       |
| `button-default-label-translation-cost`        | forms    | A button's default label throws and catches on each missing translation |
| `named-route-url-generation-cost`              | forms    | Named route helpers: URL generation cost                                |
| `form-with-and-tag-helper-cost`                | forms    | form_with and tag helpers: per-tag cost                                 |
| `html5-fragment-parse-and-dup-per-message`     | html     | HTML5 fragments: parse and dup per message body                         |
| `chat-sqlite-statements-match-rails`           | database | Chat's SQLite time: statements per request against Rails                |
| `solid-cache-entry-write-cost`                 | database | Solid Cache writes: serializing and upserting an entry                  |
| `record-instantiation-and-time-zone-cast-cost` | database | Record instantiation and time zone casts                                |
| `delegation-send-or-read-second-pass`          | copies   | sendOrRead: what is left after the first fix                            |

### Sites over 1% with no story

| Site                                                 | Share                 | Rails counterpart                                                           | Why it stays                                                                                       |
| ---------------------------------------------------- | --------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Garbage collection                                   | 5.1%                  | MRI's GC                                                                    | It follows allocation, which the stories above cut                                                 |
| `processChunkSync` (zlib)                            | 2.3%                  | `Zlib::Deflate.deflate` in `Coder#dump_compressed`                          | The same zlib work on the same payload                                                             |
| `runMicrotasks`                                      | 1.7%                  | none: Ruby blocks                                                           | The cost of awaiting; `request-path-settles-synchronous-work-without-a-promise` (RFC 0375) owns it |
| `Notifications.instrument`, `capture`, `rbCallSuper` | inclusive only        | `ActiveSupport::Notifications.instrument`, `CaptureHelper#capture`, `super` | They wrap the work above; each is under 0.5% self                                                  |
| `autoLinkText`, `avatarTag`, `messagePresentation`   | 2.5 to 4.4% inclusive | Campfire's helpers of the same names                                        | App code; its cost is the framework calls listed above                                             |

## Targets (proposed)

For the operator to accept or change before this RFC is activated. One rig boot, two
rounds or more, trails `main` against Campfire on the Solid stack:

| Metric                                    | Now         | Target           |
| ----------------------------------------- | ----------- | ---------------- |
| Web CPU per request, plain                | 1.97× Rails | at most 1.3×     |
| p95, plain                                | 1.71× Rails | at most 1.3×     |
| Allocated bytes per request               | 51 MB       | at most 25 MB    |
| Anonymous RSS, plain                      | 1.38× Rails | at most 1.2×     |
| Web CPU per delivery, cable               | 1.27× Rails | at most 1.1×     |
| Delivery p95 and memory per socket, cable | below Rails | stay below Rails |

## Non-goals

- **Conduit's figures.** RFC 0375 holds its targets.
- **The Solid Queue worker.** Trails' worker uses about a third less CPU per request than Rails'.
- **Preparing unpreparable statements.** RFC 0271 records that ruling as the operator's.

## Alternatives considered

- **Add the stories to RFC 0375:** its targets are conduit's and it finishes on conduit.
- **Add them to RFC 0381:** that RFC is the benchmark, and names fixes as a non-goal.

## Rollout

1. `rb-obj-dup-array-takes-the-descriptor-path` and `unpack1-hex-fast-path`: the smallest, with a known cause.
2. The counting stories: `chat-sqlite-statements-match-rails`, `solid-cache-entry-write-cost`, `html5-fragment-parse-and-dup-per-message`, `record-instantiation-and-time-zone-cast-cost`.
3. The rest, in any order. Then a rig pass for Verification.

## Verification

The targets above, on one rig boot, with the figures added to the Changelog and to
`scripts/bench/chat/README.md`.

## Open questions

1. **Are the proposed targets right?** The operator decides before activation.
   Recommendation: accept them. 1.3× needs about a third of today's web CPU per
   request removed, which takes most of the stories here; nothing measured so far
   supports a target of 1.0×.

## Changelog

- 2026-12-22: initial RFC, from `chat-bench-first-profile`
