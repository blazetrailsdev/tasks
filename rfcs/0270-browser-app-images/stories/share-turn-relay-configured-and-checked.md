---
title: "Configure Cloudflare TURN for shares and check a relayed connection"
status: blocked
updated: 2026-12-13
rfc: "0270-browser-app-images"
cluster: null
packages: ["website"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: "2026-12-13T22:36:05Z"
assignee: "playground-popout-button-says-this-browser-only"
blocked-by: "Operator action: create a Cloudflare TURN key and add TURN_KEY_ID and TURN_KEY_API_TOKEN as repo secrets (neither exists on 2026-12-13), then run the Share signaling workflow. The live /ice and iceTransportPolicy relay checks need them."
closed-reason: null
---

## Context

The signaling Worker's `iceServers` (`packages/website/playground/signaling/worker.ts`) answers Cloudflare STUN only unless the `TURN_KEY_ID` and `TURN_KEY_API_TOKEN` secrets are set. Neither is, so a guest whose network blocks direct connections (a symmetric NAT, a strict firewall) cannot connect. On trails#11382's live preview a share connected between two browsers on one machine and, by hand, from a second computer. No share has been tried through TURN, and the credential-minting arm has never run against Cloudflare.

`share-signaling.yml` already passes both secrets to the Worker when they exist.

## Acceptance criteria

- [ ] The operator creates a Cloudflare TURN key and adds both values as repo secrets, and the Share signaling workflow stores them on the Worker.
- [ ] `GET /shares/:share/ice` on the deployed Worker answers TURN servers with credentials as well as STUN.
- [ ] A share connects with `iceTransportPolicy: "relay"`, which forces the TURN path, and the guest can submit a form.
