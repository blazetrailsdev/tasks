---
rfc: "0408-redis-client-gem-port"
title: "@blazetrails/redis-client: port redis-client 0.32.0, rebase redis on it, and close Sidekiq's other gaps"
status: active
created: 2026-12-22
updated: 2026-12-23
owner: "@deanmarano"
packages:
  - redis-client
  - redis
  - ruby-compat
  - browser-runtime
  - parity
  - scripts
  - "net-smtp"
clusters:
  - redis-client-setup
  - redis-client-core
  - redis-client-connection
  - redis-client-extras
  - redis-client-tests
  - redis-rebase
  - sidekiq-prerequisites
  - parity-outside-monorepo
related-rfcs:
  - "0373-redis"
  - "0397-redis-parity-100"
  - "0272-parity-package-engine-and-per-package-registers"
  - "0423-parity-one-stack"
priority: 5
---

# RFC 0408 — `@blazetrails/redis-client`: port redis-client

## Summary

Port redis-client 0.32.0 (`https://github.com/redis-rb/redis-client`, tag
`v0.32.0`, SHA `f26d0fdf7bf5f99add0448aa5e2d94069f58c6e0`, MIT) to a new
published package, `@blazetrails/redis-client`. Then make `Redis::Client`
extend it, as redis-rb does, and drop ioredis from `@blazetrails/redis`.

This RFC also holds every other trails change that Sidekiq needs. When it
closes, all of Sidekiq's dependencies are ready, and the
`sidekiq-gem-port` RFC can become active.

## Motivation

- **Sidekiq needs it.** redis-client is the only runtime dependency of Sidekiq
  8.1.8 that trails has no package or module for (see the audit below).
- **redis is built on it.** redis-rb's `Redis::Client` is a subclass of
  `RedisClient`. trails wraps ioredis instead, with 44 `CONVERGEABLE
port-redis-client-and-rebase-redis-on-it` references in `packages/redis`. That story
  was parked on 2026-12-10 until Sidekiq was approved; the operator approved it
  on 2026-12-22.
- **The ioredis wrapper keeps producing stories.** Five open RFC 0397 stories
  exist because ioredis differs from redis-client, and
  `redis-api-lib-identity` cannot start without the real
  `Config#connection_prelude`.

### Sidekiq dependency audit

Checked on 2026-12-22 against trails `2201c76739`.

| Needed by Sidekiq 8.1.8                      | In trails                                            | Action                                                       |
| -------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------ |
| redis-client >= 0.29.0                       | **missing**                                          | this RFC                                                     |
| connection_pool >= 3.0.0                     | `@blazetrails/connection-pool` 3.0.3                 | none                                                         |
| rack >= 3.2.0                                | `@blazetrails/rack` 3.2.8                            | none                                                         |
| json >= 2.16.0                               | `ruby-compat/json`; json 3.0.1 is vendored           | none                                                         |
| logger >= 1.7.0                              | `ruby-compat/logger`, a port of 1.6.0                | none; Sidekiq uses nothing added in 1.7                      |
| rack-session, rack-test (Web UI tests)       | both ported                                          | none                                                         |
| railties, activejob, activerecord (Rails)    | all ported                                           | none                                                         |
| `Thread.handle_interrupt`                    | runs its block with **no mask**                      | `ruby-compat-handle-interrupt-masks`                         |
| `UNIXSocket`, `Socket.tcp`, `setsockopt`     | **missing**; only `TCPSocket.open`                   | `ruby-compat-unix-socket-and-socket-tcp`                     |
| TLS client certificates                      | `SSLContext#_setup` **drops** `cert` and `key`       | `ssl-context-setup-applies-cert-key-ciphers-verify-hostname` |
| parity gates in a separate repository        | `@blazetrails/parity` is **private to the monorepo** | the six `parity-` stories, below                             |
| Unix datagram socket (systemd notifications) | **missing**, and not in Node's standard library      | open question in the Sidekiq RFC                             |
| after_commit_everywhere (optional)           | missing                                              | none; only used before ActiveRecord 7.2                      |
| csv, vernier, ratatui_ruby (optional)        | missing                                              | none; those features are out of scope (Sidekiq RFC)          |
| redis-cluster-client (optional)              | missing                                              | none; only Sidekiq Enterprise uses it                        |

`Data`, `Forwardable`, `OptionParser`, `IO.pipe`, `Signal.trap`,
`Process.clock_gettime`, `SecureRandom`, `Zlib` and `YAML.safe_load` were
spot-checked by name only. A behaviour gap found in one of them during the
Sidekiq port is filed against ruby-compat then.

## Design

### Size

Measured by `pnpm parity:api` and `pnpm parity:test` on 2026-12-25, on the PR
that ports the gem.

| Count         |                         Ported |
| ------------- | -----------------------------: |
| Methods       |                        334/334 |
| Library files |                          15/15 |
| Tests         | 229/229, 3 of them never apply |
| Test files    |                          14/14 |

Three methods are scoped skips and not in the total: `PIDCache.update!` and
`_fork`, which need `fork`, and `RESP3.dump_symbol`, which has no Symbol to dump.

### Async shape

Every method that reaches the socket returns a promise, as
`@blazetrails/redis` already does. `BufferedIO` keeps Ruby's nonblocking
read-and-wait structure over `BasicSocket`. The parser must not await once per
element when the reply is already buffered; without that care this port would be
far slower than ioredis.

### Rebasing redis

`port-redis-client-and-rebase-redis-on-it` moves here from RFC 0373 and keeps
its id, because receipts and other stories name it. It is now only the rebase;
the port itself is split into the stories below.

### Parity outside the monorepo

The Sidekiq repository is the first to use `@blazetrails/parity` from outside
trails, with the same hooks, lint and CI as trails (operator, 2026-12-22). A
copy of the package run from outside trails on 2026-12-22 failed on all eight
commands tried, `--help` included.

| Gap                                                                             | Story                                               |
| ------------------------------------------------------------------------------- | --------------------------------------------------- |
| 24 modules import trails' `vendor/sources.ts`                                   | `parity-vendored-sources-load-from-the-consumer`    |
| The root is found from the package's own location; 19 modules import its config | `parity-tooling-runs-outside-the-monorepo`          |
| The list of gates lives in a trails shell script and `ci.yml`                   | `parity-comparison-stack-runs-as-one-command`       |
| The hooks call trails' scripts and expect `packages/<dir>/lib`                  | `parity-git-hooks-run-in-any-repository`            |
| Lint rules that any port needs are in trails' root `eslint/`                    | `parity-port-wide-lint-rules-ship-in-the-plugin`    |
| The package is private, and nothing shows its numbers are right outside trails  | `parity-package-publishes-and-matches-the-monorepo` |

The last story runs trails' own connection-pool port in both places and requires
equal numbers. That finds hidden assumptions on an MIT gem with a known answer,
before Sidekiq depends on the tool, and it stays in trails' CI afterwards.

RFC 0423, which superseded RFC 0285, improves the existing gates in place.
These stories change where a command looks, and add one; they do not change what any gate reports in trails.

### Stories this replaces

These RFC 0397 stories fix differences between ioredis and redis-client. The
rebase should settle most of them, so each now has
`port-redis-client-and-rebase-redis-on-it` in its `deps` and cannot be claimed
before it. The rebase story then closes or rewrites each one:

- `redis-config-url-config-fidelity`
- `redis-client-error-message-server-url`
- `redis-ioredis-stderr-warnings-and-info-ready-check`
- `redis-tls-handshake-error-message`
- `redis-ssl-params-verify-callback-and-depth`: the ruby-compat half stays real
  work, because `node:tls` has no verify callback. The whole story is held
  anyway: its call site moves from ioredis to `OpenSSL::SSL::SSLSocket` in the
  rebase, so doing it now would mean doing it twice.

## Non-goals

- **hiredis-client:** a C extension driver. `RubyConnection` is the only driver.
- **redis-cluster-client:** a separate gem.
- **CSV, vernier and ratatui_ruby:** they serve Sidekiq features the operator
  left out of scope on 2026-12-22.

## Alternatives considered

- **Wrap ioredis, as dalli wraps memjs.** Rejected by the operator on
  2026-12-22. Less code, but it keeps the differences listed above, and Sidekiq
  uses `Decorator`, `Config` and the error classes directly.
- **Port redis-client but leave redis on ioredis.** Rejected: trails would ship
  two Redis stacks.
- **Put the Sidekiq prerequisites in the Sidekiq RFC.** Stories in a draft RFC
  cannot be claimed, so the gate would block its own prerequisites.

## Rollout

1. **Setup and prerequisites, in parallel:**
   `redis-client-vendor-and-package-skeleton`,
   `ruby-compat-unix-socket-and-socket-tcp`,
   `ssl-context-setup-applies-cert-key-ciphers-verify-hostname`,
   `ruby-compat-handle-interrupt-masks`,
   `parity-vendored-sources-load-from-the-consumer`. The other parity stories
   follow that one, independently of the redis-client work:
   `parity-tooling-runs-outside-the-monorepo`, then
   `parity-comparison-stack-runs-as-one-command` and
   `parity-port-wide-lint-rules-ship-in-the-plugin`, then
   `parity-git-hooks-run-in-any-repository`, then
   `parity-package-publishes-and-matches-the-monorepo`.
2. **Core:** `redis-client-errors-middlewares-circuit-breaker-and-pid-cache`,
   which everything else uses. Then `redis-client-resp3-and-buffered-io` and
   `redis-client-config-url-config-and-command-builder`, then
   `redis-client-common-and-call`, `redis-client-pipelined-multi-and-pubsub` and
   `redis-client-ruby-connection`.
3. **Extras:** `redis-client-decorator-and-hash-ring`, `redis-client-pooled`,
   `redis-client-sentinel-config`.
4. **Tests:** `redis-client-test-servers-and-ci-lane`, then
   `redis-client-shared-client-tests`,
   `redis-client-client-pubsub-and-extras-tests`,
   `redis-client-connection-tests` and `redis-client-sentinel-tests`.
5. **Rebase:** `port-redis-client-and-rebase-redis-on-it`.
6. **Release:** `redis-client-first-npm-release`, which depends on every other
   story here, directly or through another.

The 26 stories are estimated at about 12,100 lines in total.

## Verification

- redis-client reads 100% on `parity:api` and `parity:test`, with only the
  Ractor tests skipped.
- `packages/redis` has no ioredis dependency and no
  `port-redis-client-and-rebase-redis-on-it` receipt.
- The benchmark in the rebase story shows no slowdown over 20% against ioredis,
  or a filed story for each one.
- connection-pool's parity numbers are the same inside and outside the monorepo.
- A project outside the monorepo installs the published package and talks to
  Redis.

## Open questions

1. **Test servers.** Whether CI starts the three sentinels, two replicas and
   toxiproxy through docker compose or as child processes like Ruby.
   Recommendation: docker compose, as `packages/redis` does. Deferred to
   `redis-client-test-servers-and-ci-lane`.

## Changelog

- 2026-12-22: initial RFC. Takes `port-redis-client-and-rebase-redis-on-it` from
  RFC 0373, and `ruby-compat-handle-interrupt-masks` and
  `ssl-context-setup-applies-cert-key-ciphers-verify-hostname` from RFC 0348.
- 2026-12-22: split the parity story into six, so the Sidekiq repository gets the
  same hooks, lint and CI as trails.
