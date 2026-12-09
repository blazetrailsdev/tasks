#!/usr/bin/env node
// Give every trails package a backlog RFC: one `status: backlog` RFC per
// package, whose stories never feed the ready queue and are spawned by hand.
// A backlog RFC never closes, so once one exists for a package this script
// leaves it alone; it only creates the ones that are missing.
//
//   node scripts/package-backlogs.mjs --trails <trails checkout> [--dry-run]
//
// A package is a directory under `<trails>/packages`. A package has its
// backlog when some RFC has `status: backlog` and `packages: [<package>]`,
// whatever its number or slug. New RFCs take the next free numbers, as
// finalize-rfc.mjs assigns them. Prints each RFC it creates.
//
// Run by .github/workflows/package-backlogs.yml, so a package added to trails
// gets its backlog without anyone remembering to file one.
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { REPO_ROOT, parseFrontmatter } from "./lib.mjs";

const RFCS = join(REPO_ROOT, "rfcs");

export function backlogReadme(id, number, pkg, today) {
  return `---
rfc: "${id}"
title: "${pkg} backlog"
status: backlog
created: ${today}
updated: ${today}
owner: "@deanmarano"
packages:
  - "${pkg}"
clusters:
  - "backlog"
---

# RFC ${number} — ${pkg} backlog

The standing backlog for \`${pkg}\`: work worth doing that no RFC has taken up yet.

A backlog RFC never closes and never feeds the ready queue. Its stories are
spawned by hand, one at a time, from trailmap's story page or the RFC's
"Spawn batch". When a story here grows into a body of work, rehome it into an
RFC of its own (\`pnpm tasks rehome <id> --to <rfc>\`).
`;
}

/** Packages under `<trailsDir>/packages`, sorted. */
export function trailsPackages(trailsDir) {
  const dir = join(trailsDir, "packages");
  return readdirSync(dir)
    .filter((name) => !name.startsWith(".") && statSync(join(dir, name)).isDirectory())
    .sort();
}

/** Packages that already have a backlog RFC, and the highest RFC number in use. */
export function existingBacklogs(rfcsDir = RFCS) {
  const covered = new Set();
  let max = 0;
  for (const name of readdirSync(rfcsDir)) {
    const m = name.match(/^(\d{4})-/);
    if (!m) continue;
    max = Math.max(max, Number(m[1]));
    const readme = join(rfcsDir, name, "README.md");
    if (!existsSync(readme)) continue;
    const { frontmatter: data } = parseFrontmatter(readme);
    if (data?.status === "backlog" && Array.isArray(data.packages) && data.packages.length === 1) {
      covered.add(data.packages[0]);
    }
  }
  return { covered, max };
}

export function createMissingBacklogs({ trailsDir, rfcsDir = RFCS, dryRun = false, today }) {
  const { covered, max } = existingBacklogs(rfcsDir);
  let next = max + 1;
  const created = [];
  for (const pkg of trailsPackages(trailsDir)) {
    if (covered.has(pkg)) continue;
    const number = String(next++).padStart(4, "0");
    const id = `${number}-${pkg}-backlog`;
    created.push(id);
    if (dryRun) continue;
    mkdirSync(join(rfcsDir, id), { recursive: true });
    writeFileSync(join(rfcsDir, id, "README.md"), backlogReadme(id, number, pkg, today));
  }
  return created;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const at = args.indexOf("--trails");
  const trailsDir = at >= 0 ? args[at + 1] : process.env.TRAILS_DIR;
  if (!trailsDir) {
    console.error(
      "usage: node scripts/package-backlogs.mjs --trails <trails checkout> [--dry-run]",
    );
    process.exit(1);
  }
  const created = createMissingBacklogs({
    trailsDir,
    dryRun: args.includes("--dry-run"),
    today: new Date().toISOString().slice(0, 10),
  });
  for (const id of created) console.log(id);
  if (created.length === 0) console.error("every package has a backlog RFC");
}
