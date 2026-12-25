---
title: "letter-opener: Launchy.open raises before launching when a desktop session has no browser"
status: in-progress
updated: 2026-12-24
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11829
claim: "2026-12-24T23:37:30Z"
assignee: "launchy-open-finds-the-browser-before-launching"
blocked-by: null
closed-reason: null
---

## Context

launchy looks for a browser before it launches anything. `browser_cmdline`
(`vendor/launchy/v3.1.1/lib/launchy/applications/browser.rb:57-76`) joins `$BROWSER` and
the desktop's app list, and raises `Launchy::CommandNotFoundError` when both are empty.
The list is built by `nix_app_list` (`browser.rb:36-40`) from
`detect/nix_desktop_environment.rb`, keeping only the commands on `PATH`.

`Launchy.open` (`packages/letter-opener/lib/launchy.ts`, trails#11826) has no such search.
It raises when npm `open`'s bundled `xdg-open` exits with status 3, and ignores every
other status, because launchy never reads one (`runner.rb:21-31`). Status 3 covers a
machine with no desktop session. Inside one, `xdg-open` reports a missing browser
differently. Measured with a `PATH` that has no browser:

| `XDG_CURRENT_DESKTOP`                | Exit status | `Launchy.open`                |
| ------------------------------------ | ----------- | ----------------------------- |
| unset                                | 3           | raises `CommandNotFoundError` |
| `GNOME`, with `gio`                  | 4           | resolves, nothing opens       |
| `KDE`, without `KDE_SESSION_VERSION` | 0           | resolves, nothing opens       |

Status 4 also means "a browser was found and failed", which launchy does not report, so
raising on it is not the fix.

## Acceptance criteria

- [ ] On Linux, `Launchy.open` raises `Launchy.CommandNotFoundError` before it starts a
      process when neither `$BROWSER` nor the detected desktop gives a command on `PATH`,
      as `browser.rb:57-76` does.
- [ ] The error has the path of the file.
- [ ] A browser that is found and then exits non-zero still does not raise.
- [ ] Tests cover the three rows above, and fail on the current code for GNOME and KDE.
- [ ] The wait for exit status 3 is removed if the search makes it unnecessary.
- [ ] The playground still works: its stand-in for `open` has no `PATH` to search
      (`playground-opens-launched-urls`).
