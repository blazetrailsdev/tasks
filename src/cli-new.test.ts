/**
 * `tasks new` commits, pushes and ingests into the shared DB, so its dry run
 * and its refusals are checked at the CLI, where a dropped flag mapping or an
 * ignored typo would push for real.
 */
import { beforeEach, describe, expect, it } from "vitest";
import { execFile, execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { promisify } from "node:util";
import { Base } from "@blazetrails/activerecord";
import { migrate } from "./migrator.js";
import { Rfc } from "./models/index.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const git = (cwd: string, args: string[]): string =>
  execFileSync("git", args, { cwd, encoding: "utf8" }).trim();

let dir: string;
let origin: string;
let database: string;
let bodyFile: string;

beforeEach(async () => {
  const tmp = mkdtempSync(join(tmpdir(), "cli-new-"));
  database = join(tmp, "tasks.db");
  await Base.establishConnection({ adapter: "node-sqlite", database, pool: 1 });
  await migrate();
  await Rfc.create({ id: "0001-a", status: "active", title: "A" });
  await Base.connection.disconnect?.();

  origin = join(tmp, "origin.git");
  git(tmp, ["init", "-q", "--bare", "-b", "main", origin]);
  dir = join(tmp, "repo");
  mkdirSync(join(dir, "rfcs", "0001-a", "stories"), { recursive: true });
  git(dir, ["init", "-q", "-b", "main"]);
  git(dir, ["config", "user.email", "t@example.com"]);
  git(dir, ["config", "user.name", "t"]);
  writeFileSync(join(dir, "rfcs", "0001-a", "README.md"), "# A\n");
  git(dir, ["add", "-A"]);
  git(dir, ["commit", "-q", "-m", "seed"]);
  git(dir, ["remote", "add", "origin", origin]);
  git(dir, ["push", "-q", "origin", "main"]);
  bodyFile = join(tmp, "body.md");
  writeFileSync(
    bodyFile,
    "## Context\n\nAt src/x.ts:1.\n\n## Acceptance criteria\n\n- It works.\n",
  );
});

const run = async (args: string[]): Promise<{ code: number; stdout: string; stderr: string }> => {
  try {
    const { stdout, stderr } = await promisify(execFile)(join(root, "bin", "tasks"), args, {
      env: { ...process.env, TASKS_DB: database, TASKS_DIR: dir },
    });
    return { code: 0, stdout, stderr };
  } catch (e) {
    const err = e as { code: number; stdout: string; stderr: string };
    return { code: err.code, stdout: err.stdout, stderr: err.stderr };
  }
};

describe("tasks new at the CLI", () => {
  it("--dry-run commits, pushes and ingests nothing", async () => {
    const r = await run(["new", "0001-a", "story-one", "--body-file", bodyFile, "--dry-run"]);
    expect(r.code).toBe(0);
    expect(r.stdout).toContain("would ingest: story story-one");
    expect(git(origin, ["log", "--format=%s", "main"])).toBe("seed");
  }, 60_000);

  it.each([["--dryrun"], ["-n"], ["-h"]])(
    "refuses %s and writes nothing",
    async (typo) => {
      const r = await run(["new", "0001-a", "story-one", "--body-file", bodyFile, typo]);
      expect(r.code).toBe(1);
      expect(r.stderr).toContain("usage: tasks new");
      expect(git(origin, ["log", "--format=%s", "main"])).toBe("seed");
    },
    60_000,
  );

  it("prints help and exits 0 for --help", async () => {
    const r = await run(["new", "--help"]);
    expect(r.code).toBe(0);
    expect(r.stdout).toContain("INGESTS");
  }, 60_000);

  it("refuses a short slug with the 5-character rule", async () => {
    const r = await run(["new", "0001-a", "a-b", "--body-file", bodyFile]);
    expect(r.code).toBe(1);
    expect(r.stderr).toContain("5 characters");
    expect(git(origin, ["log", "--format=%s", "main"])).toBe("seed");
  }, 60_000);
});
