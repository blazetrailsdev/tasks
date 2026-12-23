---
title: "ringo: the CI fixer, worker prompts and merge refresh work for a repository other than trails"
status: blocked
updated: 2026-12-22
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-setup
packages: [sidekiq]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator-worked: lands in deanmarano/btwebooks, which has no GitHub remote and lands by commit to main plus dokku deploy. Unblock only to work it in an operator session."
closed-reason: null
---

## Context

ringo (`deanmarano/btwebooks`) already routes stories, PR links and cleanup for more than one repository. These parts still assume trails (read on 2026-12-22 at `20cc555`):

- **Unknown routes fall back to trails.** `repoForRFC` (`webhook/storyrepo.go`) returns trails for any RFC missing from `STORY_REPOS`, and `parseStoryRepos` skips a malformed entry silently. For this RFC a typo would put LGPL code in the MIT repository.
- **CI fixer.** `createFixerStory` files every fixer under the one RFC in `CI_FAILURES_RFC` (0061), which routes to trails. A red Sidekiq `main` would get a fixer working in trails.
- **Worker prompts** (`buildPrompt`, `buildBundlePrompt`) call the worktree "a trails checkout".
- **Merge refresh.** `refreshDefaultWorktree` runs `vendor:fetch` after a merge only when the repository is `trails`.

It has no GitHub remote for PRs: it lands by commit to main and a dokku deploy.

## Acceptance criteria

- [ ] An RFC whose `packages` include `sidekiq` is never spawned into trails. If its route is missing or malformed the loop refuses the story and shows why.
- [ ] A CI fixer story for a repository is filed in an RFC that routes to that repository.
- [ ] Worker prompts name the repository the worker is in.
- [ ] The merge refresh fetches vendored sources for any repository whose `package.json` has a `vendor:fetch` script.
- [ ] Go tests cover each point with a second repository configured.
