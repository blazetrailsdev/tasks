import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { execFile, execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { Base } from "@blazetrails/activerecord";
import { migrate } from "./migrator.js";
import { Rfc, Story } from "./models/index.js";
import { resolveTrailsDir, trailsCitationReport } from "./trails-citations.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), "trails-citations-"));
const trails = join(tmp, "trails");
const database = join(tmp, "tasks.db");

beforeAll(async () => {
  const git = (...args: string[]) =>
    execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", ...args], {
      cwd: trails,
    });
  mkdirSync(join(trails, "scripts"), { recursive: true });
  mkdirSync(join(trails, "packages", "a"), { recursive: true });
  writeFileSync(join(trails, "scripts", "stale-story-references.ts"), "export {};\n");
  writeFileSync(
    join(trails, "packages", "a", "x.ts"),
    "const a = 1;\n/** @missingRailsCall b — CONVERGEABLE port-the-thing */\n// port-the-thing-later\n",
  );
  git("init", "-q");
  git("add", ".");
  git("commit", "-q", "-m", "x");
  git("update-ref", "refs/remotes/origin/main", "HEAD");

  await Base.establishConnection({ adapter: "node-sqlite", database, pool: 1 });
  await migrate();
  await Rfc.create({ id: "0001-r", status: "active", title: "R" });
  for (const id of ["port-the-thing", "port-the-other", "cited-nowhere-at-all"])
    await Story.create({ id, rfc_id: "0001-r", status: "ready", title: id });
  await Base.connection.disconnect?.();
});

afterEach(() => vi.unstubAllEnvs());

describe("trailsCitationReport", () => {
  it("lists each line that names the story, and not a longer id", async () => {
    const report = await trailsCitationReport(["port-the-thing"], trails);
    expect(report.split("\n").filter((l) => l.startsWith("  "))).toEqual(["  packages/a/x.ts:2"]);
    expect(report).toContain(
      "will fail stale-story-references if any of these promises work in it",
    );
  });

  it("says nothing when trails does not name the story", async () => {
    expect(await trailsCitationReport(["cited-nowhere-at-all"], trails)).toBe("");
  });

  it("reads an id with regexp characters literally", async () => {
    const report = await trailsCitationReport(["const a = 1;", "missingRailsCall ("], trails);
    expect(report).toContain("  packages/a/x.ts:1");
    expect(await trailsCitationReport(["("], trails)).toBe("");
  });

  it("says it could not search without a checkout, or without origin/main", async () => {
    expect(await trailsCitationReport(["port-the-thing"], null)).toContain("no trails checkout");
    const bare = join(tmp, "no-ref");
    execFileSync("git", ["init", "-q", bare]);
    expect(await trailsCitationReport(["port-the-thing"], bare)).toContain("could not search");
  });

  it("finds the checkout around the cwd, and obeys TRAILS_DIR", () => {
    vi.stubEnv("TRAILS_DIR", "");
    expect(resolveTrailsDir(join(trails, "packages", "a"))).toBe(trails);
    vi.stubEnv("TRAILS_DIR", join(tmp, "missing"));
    expect(resolveTrailsDir(trails)).toBeNull();
  });
});

describe("the CLI", () => {
  const tasks = (dir: string, ...args: string[]) =>
    promisify(execFile)(join(root, "bin", "tasks"), args, {
      env: { ...process.env, TASKS_DB: database, TASKS_DIR: tmp, TRAILS_DIR: dir },
    });

  it("status-set reports for done and closed only", async () => {
    const drafted = await tasks(trails, "status-set", "port-the-thing", "draft");
    expect(drafted.stderr).not.toContain("x.ts");
    for (const status of ["done", "closed"]) {
      const set = await tasks(trails, "status-set", "port-the-thing", status);
      expect(set.stderr).toContain("  packages/a/x.ts:2");
    }
  }, 120_000);

  it("close reports on stderr and exits 0, and so does done", async () => {
    const closed = await tasks(trails, "close", "port-the-thing", "--reason", "PERMANENT: x");
    expect(closed.stderr).toContain("  packages/a/x.ts:2");
    expect(closed.stdout).not.toContain("x.ts");
    const done = await tasks(join(tmp, "missing"), "done", "port-the-other");
    expect(done.stderr).toContain("no trails checkout");
  }, 120_000);
});
