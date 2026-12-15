---
title: "StatsSyncJob failures alert like the cron wrapper did"
status: closed
updated: 2026-12-14
rfc: "0123-blocked-convergence-holding"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trailmap#127
claim: "2026-11-07T04:46:56Z"
assignee: "api-compare-gem-ports-without-api-rows"
blocked-by: null
closed-reason: "Already fixed: StatsSyncJob mails EMAIL on failure (trailmap#127), and btwhooks' STATS_SYNC_LOG now names stats-sync-job.log (checked on the running container 2026-12-14)."
---

cron-wrapper.sh mails EMAIL through msmtp on failure; StatsSyncJob writes only the verdict line. Port the alert, and point the btwhooks stats watcher at stats-sync-job.log, before the crontab is removed.
