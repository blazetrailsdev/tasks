---
rfc: "0000-running-an-app-in-production"
title: "Running an app in production"
status: draft
created: 2026-12-30
updated: 2026-12-30
owner: "@deanmarano"
packages:
  - actionpack
  - activejob
  - activerecord
  - activestorage
  - activesupport
  - devise
  - i18n
  - mysql2
  - oauth2
  - pg
  - rack-timeout
  - rackup
  - redis
  - ruby-compat
  - solid-queue
  - sqlite3
  - trailties
clusters:
  - connections
  - server
  - process-lifecycle
  - errors-and-logs
related-rfcs:
  - "0251-clustered-serving"
  - "0299-activesupport"
  - "0333-pg"
  - "0343-rackup"
  - "0348-ruby-compat"
  - "0375-request-path-tail-latency-and-gc-promotion"
  - "0413-omniauth-oauth2-gem-port"
  - "0468-a-new-app-works-as-generated"
  - "0469-active-record-silent-wrong-answers"
priority: 5
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the
     assigned number at merge. -->

# RFC — Running an app in production

## Summary

An app that works on a laptop should still work under load, behind TLS, through a deploy, and when something it depends on fails. Today a trails app connects to PostgreSQL without encryption unless told otherwise, can show one visitor another visitor's language, ignores its thread setting, and loses the errors an async error tracker fails to send. This RFC takes 29 open stories from the package RFCs, and adds one end-to-end check, about connecting, serving, stopping and reporting.

## Motivation

Every story below was read, and its claims were compared with trails `main` at `b4a4ce85df` (2026-12-30). Three words say how far each fault was confirmed:

- **Ran:** the fault was reproduced by running that commit.
- **Read:** the code at that commit still has the shape the story describes. It was not run.
- **Reported:** only the story says so.

**What I ran, and what happened:**

| Case                                                                    | Ruby or Rails              | trails                                                          |
| ----------------------------------------------------------------------- | -------------------------- | --------------------------------------------------------------- |
| Two overlapping async `withLocale` blocks, `fr` and `de`, over `en`     | each reads its own locale  | `fr` reads `de`, `de` reads `en`, and the process stays in `fr` |
| Connect to PostgreSQL with no `sslmode`                                 | asks for TLS first         | sends its startup message unencrypted                           |
| `threads(1, 20)` in `config/puma.ts`                                    | up to 20 threads           | always 0 to 5                                                   |
| A cluster worker that exits before it listens                           | replaced at the next check | never replaced; the cluster stays empty                         |
| `stop` with a worker that ignores TERM                                  | KILL after a timeout       | still waiting after 8 s, with no timeout in the code            |
| A gzip body served as a binary String                                   | the same 25 bytes          | 39 different bytes                                              |
| A connection accepted while the event loop was blocked past its timeout | connects                   | 10 of 20 raised `ETIMEDOUT`                                     |
| `mappedMset` with a `Map`                                               | sends the pairs            | sends no pairs                                                  |
| An error subscriber that rejects, with a logger set                     | logged with `logger.fatal` | not logged, and an unhandled rejection                          |
| A process killed while it holds a file lock                             | the kernel frees the lock  | the lock stays until someone deletes a file                     |

**Three settings are accepted and do nothing.** The generated `config/puma.ts` passes `TRAILS_MAX_THREADS` to `threads`, and the server never reads it (ran). `sslrootcert`, `sslcert`, `sslkey` and `channel_binding` are valid PostgreSQL options that never reach the connection (read). `config.logFileSize` reaches the logger, which never rotates its file (ran).

**Real deployments met some of this.** The PostgreSQL stories come from deploying to Netlify Database. The `bin/jobs` hang, the double-counted database time and the locked change counter come from trailmap.

The estimates add up to 4,100 LOC.

### Where the stories come from

One story is new: `a-production-app-survives-a-killed-worker-a-restart-and-a-term`, the end-to-end check. The other 29 were moved here, in the PR that adds this RFC, from these package RFCs: 0348-ruby-compat (7), 0343-rackup (7), 0333-pg (3), 0299-activesupport (3), 0328-mysql2 (2), 0296-activerecord (1), 0298-activestorage (1), 0316-i18n (1), 0351-solid-queue (1), 0352-sqlite3 (1), 0373-redis (1), 0414-oauth2 (1).

## Design

### Rules for every story

- Start with a test that fails on `main`. A fault in timing, signals or sockets needs a real child process or a real socket in the test, not a mock.
- Match the Ruby source: libpq and the `pg` gem, MRI's `signal.c` and `io.c`, Puma 8.0.2, or the Rails file the story cites.
- An option that trails accepts must act or raise. It must not be ignored.
- A test that waits says what it waits for. It does not sleep for a fixed time and hope.

### Partly done already

Each story file has a "Re-checked 2026-12-30" note with what is left. These have less work than their original text suggests:

- `ruby-compat-kernel-at-exit`: `atExit` exists. Only Solid Queue's pidfile hook is left.
- `error-reporter-handle-and-record-rescue-an-async-block`: a rejected block is rescued now. Waiting for the report is left.
- `io-waits-are-interruptible-blocking-regions`: `BasicSocket#waitReadable` and `#waitWritable` can be interrupted. Blocking reads, pipes and the HTTP adapter cannot.
- `ruby-compat-logger-log-device-file-arms`: `File.open` takes integer flags now. Creating the file, rotating it and the locks around both are left.

### Order inside this RFC

The story files carry these dependencies in `deps`, because the stories change the same code:

- `pg-sslmode-prefer…` comes before the other two `pg` stories.
- `vendor-puma…` comes before every story that ports Puma. After it, `…spawn-workers-tops-up`, `…worker-shutdown-timeout` and `cluster-restart…` run in that order, and the thread pool story comes before `…worker-ping-stats`.
- `error-reporter-report-awaits…` comes before the other two error reporter stories.
- `http-adapter-connect-timeout…` comes before `io-waits…`, which changes the same connect function.
- `flock-lockfile…` comes before `ruby-compat-logger…`. Rotation takes a file lock, so a process killed while rotating would otherwise block the next one inside `Logger#write`.
- `a-production-app…` comes after the stories it exercises.

### `connections` (10)

The app reaches its databases and services, encrypted, and says why when it cannot.

- `pg-sslmode-prefer-and-allow-try-tls`: PostgreSQL connections try TLS by default, as libpq does. Ran.
- `pg-tls-file-and-channel-binding-params-reach-the-engine`: a private CA, a client certificate and channel binding work. Read.
- `pg-connect-failure-reports-every-address`: a failed connection names every address it tried. Ran.
- `ruby-compat-store-default-paths-ssl-cert-env`: `SSL_CERT_FILE` and `SSL_CERT_DIR` are honored. Read.
- `oauth2-default-adapter-ssl-proxy-open-timeout`: OAuth works behind a proxy or a private CA. Read.
- `http-adapter-connect-timeout-misses-an-accepted-connection`: a busy process does not report a good connection as a timeout. Ran.
- `mysql2-client-query-requires-connected`: a query on a lost connection raises the gem's error, which Rails maps to `ConnectionNotEstablished`. Read.
- `mysql2-client-connect-passes-only-the-gems-connect-arguments`: a Rails key in the database configuration prints no driver warning on each connection. Read.
- `redis-hash-arguments-drop-map-entries`: Redis writers send the pairs of a `Map`. Ran.
- `sqlite3-total-changes-answers-without-a-statement`: a locked database does not fail the change counter. Ran for two engines.

### `server` (7)

`trails server` obeys its configuration and keeps its workers alive.

- `vendor-puma-for-rackup-cluster-citations`: pin the Puma source that the next five stories port. Read.
- `rackup-cluster-spawn-workers-tops-up`: a worker that dies at boot is replaced. Ran.
- `rackup-cluster-worker-shutdown-timeout`: a stuck worker cannot block a stop or a restart. Ran.
- `cluster-restart-honours-stop-during-reboot`: a stop during a restart leaves no worker behind. Read.
- `rackup-cluster-worker-ping-stats`: the cluster can report what its workers are doing. Read.
- `rack-node-thread-pool-trim-shutdown-and-thread-options`: the configured thread counts take effect. Ran.
- `rackup-node-handler-writes-the-bytes-of-a-binary-string-body`: a binary body arrives unchanged. Ran.

### `process-lifecycle` (8)

Requests stay apart while the process runs, and it starts, stops and dies cleanly.

- `with-locale-isolates-an-async-block`: overlapping requests and jobs keep their own locale. Ran.
- `an-empty-storage-entry-fails-the-boot`: an unused storage service with no settings does not stop the boot. Ran.
- `bin-jobs-exits-after-its-supervisor-shuts-down`: a deploy does not wait for a worker that has finished. Reported.
- `ruby-compat-kernel-at-exit`: Solid Queue removes its pidfile on exit. Read.
- `at-exit-runs-on-every-default-handler-signal`: exit hooks run for every signal that Ruby runs them for. Ran.
- `flock-lockfile-survives-holder-death`: a killed process does not leave its lock behind. Ran.
- `io-waits-are-interruptible-blocking-regions`: `Rack::Timeout` ends a request that waits on a socket. Ran for one wait.
- `a-production-app-survives-a-killed-worker-a-restart-and-a-term`: the end-to-end check for this RFC. New.

### `errors-and-logs` (5)

What went wrong is recorded, and the numbers are right.

- `error-reporter-report-awaits-an-async-subscriber`: a failing error tracker is logged, not lost. Ran; needs a decision.
- `error-reporter-callers-await-report`: the framework waits for the report. Read by its author on 2026-12-09.
- `error-reporter-handle-and-record-rescue-an-async-block`: `handle` and `record` wait for it too. Ran.
- `overlapping-queries-are-counted-once-in-db-runtime`: database time is never more than elapsed time. Ran.
- `ruby-compat-logger-log-device-file-arms`: a log file rotates at the size the app sets. Ran.

## Non-goals

- **Speed:** p99, garbage collection and CPU belong to RFC 0375.
- **trailmap's own production checks:** RFC 0143. This RFC fixes the framework.
- **Memcached:** `memcachestore-descends-from-rack-session-dalli` stays in 0291-actionpack, under the operator's hold of 2026-10-15.
- **Faster Solid Queue boot:** `solid-queue-fork-supervisor-boot-fits-rails-timeouts` waits for a separate ruling on V8 snapshots.
- **SQLite deadlock detection and online backup:** real work, but each is about one engine's fidelity, not about keeping an app up. They stay in 0352-sqlite3.
- **The development server's address:** `node-handler-binds-every-localhost-address` stays in 0343-rackup. It is about the development default host.
- **Bundled and edge targets:** Cloudflare Workers and single-file boots have different limits.

## Alternatives considered

- **Silent wrong answers outside Active Record:** the package RFCs hold enough of them in `date`, `ruby-compat` and `rack`. Most are edge cases that no app has reported, and they share no code.
- **Parity tooling:** 0332-parity holds more open drafts than any other package RFC. They help trails' own developers and do nothing for an app.
- **`nokogiri`, `libxml-ruby` and `addressable` completeness:** each would be a one-package port, not a theme.
- **Move the stories after the merge, as RFC 0469 did:** the RFC would then exist without its stories, and need a second PR for `cluster` and `packages`.

## Rollout

1. **Merge.** The finalizer assigns the number, and `tasks ingest` moves 29 rows and adds one.
2. **Settle the open questions.** The operator answers each one, or defers it to the stories it blocks. Those stories then stay out of the ready queue and carry the question. `ruby-compat-logger-log-device-file-arms` is already `ready`, so unless question 5 is settled, move it back before step 3: `tasks status-set ruby-compat-logger-log-device-file-arms draft --from ready`.
3. **Activate**: `tasks rfc-status <rfc> active`.
4. **Mark stories ready**, one cluster at a time. `ruby-compat-kernel-at-exit` is already `ready`, and can stay so: no question blocks it. The hang in `bin-jobs-exits…` was not reproduced here, so reproduce it first. If it is gone, close the story with the evidence.
5. **Order of work.** Past the dependencies this is a preference. Start with these four, which are small or affect every app:
   1. `with-locale-isolates-an-async-block`
   2. `pg-sslmode-prefer-and-allow-try-tls`
   3. `rackup-node-handler-writes-the-bytes-of-a-binary-string-body`
   4. `vendor-puma-for-rackup-cluster-citations`, since five stories wait for it directly or through another.

## Verification

| Measure                                                                                  | Now         | Target   |
| ---------------------------------------------------------------------------------------- | ----------- | -------- |
| Rows of the table under "What I ran" that match Ruby or Rails, each held by a test       | 0 of 10     | 10 of 10 |
| Settings under "Three settings are accepted and do nothing" that act or raise            | 0 of 3      | 3 of 3   |
| Stories closed by a code change whose test failed before it                              | none yet    | all      |
| The end-to-end check in `a-production-app-survives-a-killed-worker-a-restart-and-a-term` | not written | passes   |
| Stories open                                                                             | 30          | 0        |

## Open questions

1. **How does the error reporter own an async subscriber's promise?** The choices are (a) `report` answers `null`, or a promise when a subscriber answered one; (b) `report` stays synchronous and the subscriber runs on a `Thread`; (c) `report` is always async. Recommendation: (a). A rejection then reaches the reporter's own rescue, and code with only synchronous subscribers does not change.
   Blocks: the three `error-reporter-*` stories.
2. **Does `at_exit` cover SIGUSR1?** Node uses that signal to start its debugger. Recommendation: leave it out, with a receipt that gives this reason.
   Blocks: one criterion of `at-exit-runs-on-every-default-handler-signal`.
3. **What replaces the lock file?** Node has no `flock(2)`. The choices are a native addon, or a lock file that records its holder's process id and start time, so that a later locker can tell that the holder is dead. Recommendation: the second. It adds no native dependency, but it does not work between machines that share a disk, so the story must say so. It also needs a place other than beside the file, for read-only directories.
   Blocks: `flock-lockfile-survives-holder-death`, and `ruby-compat-logger-log-device-file-arms` through it.
4. **What carries `ssl`, `proxy` and `openTimeout` for OAuth?** The choices are undici, `node:https`, or ruby-compat's `Net::HTTP`. This reverses the refusal recorded in RFC 0413, open question 1. Recommendation: `Net::HTTP`, which adds no dependency, and only when one of the three options is set. The story then also depends on `http-adapter-connect-timeout-misses-an-accepted-connection`, since its `openTimeout` would come from that connect path.
   Blocks: `oauth2-default-adapter-ssl-proxy-open-timeout`.
5. **May the logger use synchronous file calls?** Rotation renames and reopens the file inside `write`, which is synchronous. Recommendation: yes. The device is already opened with the synchronous `File.open`, and rotation is rare.
   Blocks: `ruby-compat-logger-log-device-file-arms`.

## Changelog

- 2026-12-30: initial RFC
