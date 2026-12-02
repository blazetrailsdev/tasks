---
title: "trailmap web keeps serving after clients disconnect mid-request"
status: in-progress
updated: 2026-12-02
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: 0
pr: trails#11027
claim: "2026-12-02T20:37:28Z"
assignee: "web-survives-clients-that-disconnect-mid-request"
blocked-by: null
closed-reason: null
---

## Context

trailmap's web process can be hung on demand, and it is very likely the cause of the 2026-11-25 hang that `web-hang-is-detected-and-diagnosed` (trailmap#210) left undiagnosed. Each hang takes trailmap down until someone runs `dokku ps:restart trailmap web`.

It was reproduced on production on 2026-11-28 while benchmarking trails against trailmap-rails:

- `ab -c 8 -t 5 http://<trailmap web listener>/` ran cleanly, 280 req/s, every request `Completed 200`. `ab -t` ends by abandoning its in-flight connections when the time is up.
- From that moment, 03:59:17 UTC, the process served nothing. `/up` timed out after 10 s from the host, and later requests did not log `Started GET` at all, so they stop before the request logger.
- The SIGUSR2 report (the #210 one-liner, taken before the restart) shows an **idle** process: `javascriptStack` is empty, there is no synchronous native call in progress, the listener on 0.0.0.0:8080 is active, and libuv holds only a handful of handles. In the container the listen backlog is empty (`/proc/net/tcp`, LISTEN rx_queue 0) and there are 8 ESTABLISHED connections with nothing unread. The kernel accepts and node reads the requests, and then each request waits on a promise that never settles.
- The full report is in `~/trailmap-hang-2026-11-28T0410Z.log` on the box.
- A Node client that sends the same load but lets every request finish before stopping (trailmap's `scripts/bench-rails-vs-trails.mjs`, 8 clients over 10 pages) does not hang the process. The trigger is the client disconnecting mid-request, not the load.

trailmap's own code (`config/`, `lib/`) holds no mutex, semaphore or concurrency limit. The thing left held is most likely in the vendored trails stack in front of the logger: the rack server adapter, the executor or reloader (an interlock or a "running" flag that is only released on response finish), or a connection-pool checkout that is never returned when the response is aborted. The 2026-11-25 hang matches: held `/fleet/read` relays timing out are clients giving up mid-request.

## Shape expected

1. Reproduce locally, not on production. Run `trails server` in production mode against copies of the databases, then `ab -c 8 -t 5 http://localhost:PORT/` and check that `curl -m 5 /up` afterwards times out. If that does not trigger it, try `curl -m 0.05` in a loop against a slow page such as `/backlog`.
2. Find what is held. Instrument or bisect the middleware stack (remove middleware until `/up` survives). Check every acquire/release pair that is released on `finish` but not on `close`/`aborted`.
3. Fix it where it lives. If it is in trails, fix it in blazetrailsdev/trails with a test that aborts a request mid-response and then expects the next request to be served, and bump trailmap's vendored packages. If it is in trailmap, fix it there with the same test.
4. Verify on production: rerun the `ab` command that hung it and then `curl /up`.

## Acceptance criteria

- A test (in trails or trailmap, wherever the fix lands) aborts N concurrent requests mid-response, then expects the next request to be served within a second. It fails before the fix and passes after.
- On the deployed trailmap, `ab -c 8 -t 5 http://<web listener>/` followed by `curl -m 5 http://<web listener>/up` returns 200, three runs in a row.
- docs/deploy.md's hang section names this cause, so the next person to see a hang checks for it first.
