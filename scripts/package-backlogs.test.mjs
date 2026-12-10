// Tests for package-backlogs.mjs, over scratch trees. Standalone runner, as
// lib.test.mjs: collect failures and exit non-zero at the end.
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  backlogReadme,
  createMissingBacklogs,
  existingBacklogs,
  trailsPackages,
} from "./package-backlogs.mjs";
import { parseFrontmatter } from "./lib.mjs";

const failures = [];
function test(name, fn) {
  try {
    fn();
  } catch (e) {
    failures.push(`${name}: ${e.message}`);
  }
}

function scratch() {
  const root = mkdtempSync(join(tmpdir(), "package-backlogs-"));
  const trails = join(root, "trails");
  const rfcs = join(root, "rfcs");
  for (const pkg of ["arel", "rack", "zeitwerk"])
    mkdirSync(join(trails, "packages", pkg), { recursive: true });
  writeFileSync(join(trails, "packages", "README.md"), "not a package");
  mkdirSync(join(rfcs, "0000-template"), { recursive: true });
  mkdirSync(join(rfcs, "0007-rack"), { recursive: true });
  writeFileSync(
    join(rfcs, "0007-rack", "README.md"),
    backlogReadme("0007-rack", "0007", "rack", "2026-12-09"),
  );
  mkdirSync(join(rfcs, "0012-arel-port"), { recursive: true });
  writeFileSync(
    join(rfcs, "0012-arel-port", "README.md"),
    '---\nrfc: "0012-arel-port"\nstatus: active\npackages:\n  - "arel"\n---\n\n# RFC 0012\n',
  );
  return { trails, rfcs };
}

test("a backlog whose packages list was widened still covers its package", () => {
  const { trails, rfcs } = scratch();
  const readme = join(rfcs, "0007-rack", "README.md");
  writeFileSync(
    readme,
    readFileSync(readme, "utf8").replace(
      '  - "rack"\n',
      '  - "rack"\n  - "activerecord"\n  - "scripts"\n',
    ),
  );
  assert.ok(existingBacklogs(rfcs).covered.has("rack"));
  assert.ok(
    !createMissingBacklogs({ trailsDir: trails, rfcsDir: rfcs, dryRun: true }).includes(
      "0013-rack",
    ),
  );
  assert.deepEqual(createMissingBacklogs({ trailsDir: trails, rfcsDir: rfcs, dryRun: true }), [
    "0013-arel",
    "0014-zeitwerk",
  ]);
});

test("backlogReadme writes a backlog-status RFC for one package", () => {
  const dir = mkdtempSync(join(tmpdir(), "package-backlogs-readme-"));
  writeFileSync(join(dir, "README.md"), backlogReadme("0042-pg", "0042", "pg", "2026-12-09"));
  const { frontmatter, body } = parseFrontmatter(join(dir, "README.md"));
  assert.equal(frontmatter.rfc, "0042-pg");
  assert.equal(frontmatter.status, "backlog");
  assert.deepEqual(frontmatter.packages, ["pg"]);
  assert.match(body, /^# RFC 0042 — pg$/m);
});

test("trailsPackages lists the package directories, sorted, and skips files", () => {
  assert.deepEqual(trailsPackages(scratch().trails), ["arel", "rack", "zeitwerk"]);
});

test("existingBacklogs counts only backlog RFCs, and the highest number in use", () => {
  const { covered, max } = existingBacklogs(scratch().rfcs);
  assert.deepEqual([...covered], ["rack"]);
  assert.equal(max, 12);
});

test("createMissingBacklogs files the missing ones after the highest number, then nothing", () => {
  const { trails, rfcs } = scratch();
  const created = createMissingBacklogs({ trailsDir: trails, rfcsDir: rfcs, today: "2026-12-09" });
  assert.deepEqual(created, ["0013-arel", "0014-zeitwerk"]);
  assert.match(readFileSync(join(rfcs, "0013-arel", "README.md"), "utf8"), /status: backlog/);
  assert.deepEqual(
    createMissingBacklogs({ trailsDir: trails, rfcsDir: rfcs, today: "2026-12-09" }),
    [],
  );
});

test("createMissingBacklogs with dryRun writes nothing", () => {
  const { trails, rfcs } = scratch();
  const before = readdirSync(rfcs).sort();
  const created = createMissingBacklogs({
    trailsDir: trails,
    rfcsDir: rfcs,
    dryRun: true,
    today: "2026-12-09",
  });
  assert.equal(created.length, 2);
  assert.deepEqual(readdirSync(rfcs).sort(), before);
});

if (failures.length > 0) {
  for (const f of failures) console.error(`FAIL ${f}`);
  process.exit(1);
}
console.log("package-backlogs.test.mjs: all passed");
