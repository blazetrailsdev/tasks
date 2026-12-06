---
title: "rig.sh resolves the Ubuntu AMI without ssm:GetParameter"
status: in-progress
updated: 2026-12-06
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11178
claim: "2026-12-06T01:50:17Z"
assignee: "conduit-cpu-per-request-below-rails"
blocked-by: null
closed-reason: null
---

## Context

`scripts/bench/conduit/rig.sh` resolves the Ubuntu 24.04 AMI with
`aws ssm get-parameter --name /aws/service/canonical/ubuntu/server/24.04/stable/current/amd64/hvm/ebs-gp3/ami-id`.
The operator's IAM user is not allowed `ssm:GetParameter`, so on 2026-12-05 (trails#11177) the rig failed
before it launched an instance (`AccessDeniedException`). That blocked
`rebench-after-second-profile-fixes`, `conduit-cpu-per-request-below-rails` and the rig half of
`request-graph-outlives-a-scavenge-interval`. The same AMI resolves with EC2 permissions alone:
`aws ec2 describe-images --owners 099720109477 --filters "Name=name,Values=ubuntu/images/hvm-ssd-gp3/ubuntu-noble-24.04-amd64-server-*" --query 'sort_by(Images,&CreationDate)[-1].ImageId'`
(which returned `ami-0f3cf53976cd62294` that day).

## Acceptance criteria

- `rig.sh` resolves the AMI with `ec2 describe-images` (Canonical owner 099720109477), or falls back to it when the SSM read is denied.
- A rig run with credentials that have no SSM access gets past the AMI step.
