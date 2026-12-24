/**
 * Syncing main while another process works in the same checkout. Run through the
 * CLI, because what git prints on the way is part of what must not reach a
 * reader. The other process is the remote's `uploadpack` command, which git runs
 * in the middle of our fetch, so each interleaving happens every time.
 */
import { beforeEach, describe, expect, it } from "vitest";
import { execFile, execFileSync, spawn } from "node:child_process";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  utimesSync,
  writeFileSync,
} from "node:fs";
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
const README = join("rfcs", "0001-a", "README.md");

let tmp: string;
let dir: string;
let origin: string;
let database: string;

beforeEach(async () => {
  tmp = mkdtempSync(join(tmpdir(), "sync-"));
  database = join(tmp, "tasks.db");
  await Base.establishConnection({ adapter: "node-sqlite", database, pool: 1 });
  await migrate();
  await Rfc.create({ id: "0001-a", status: "active", title: "A" });
  await Base.connection.disconnect?.();

  origin = join(tmp, "origin.git");
  git(tmp, ["init", "-q", "--bare", "-b", "main", origin]);
  dir = join(tmp, "repo");
  mkdirSync(join(dir, "rfcs", "0001-a"), { recursive: true });
  git(dir, ["init", "-q", "-b", "main"]);
  git(dir, ["config", "user.email", "t@example.com"]);
  git(dir, ["config", "user.name", "t"]);
  writeFileSync(join(dir, README), "# A\n");
  git(dir, ["add", "-A"]);
  git(dir, ["commit", "-q", "-m", "seed"]);
  git(dir, ["remote", "add", "origin", origin]);
  git(dir, ["push", "-q", "origin", "main", "main:other"]);
});

/** Run `script` in the checkout, once, during each fetch the CLI makes. */
function duringFetch(script: string): void {
  const file = join(tmp, "upload-pack.sh");
  writeFileSync(
    file,
    `#!/bin/sh
if [ -z "$NESTED" ]; then
  (cd "${dir}" && NESTED=1 && export NESTED && ${script}) >/dev/null 2>&1
fi
exec git-upload-pack "$@"
`,
  );
  chmodSync(file, 0o755);
  git(dir, ["config", "remote.origin.uploadpack", file]);
}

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

describe("syncing main beside another git process", () => {
  it("is not confused by a concurrent fetch of another branch", async () => {
    duringFetch("git fetch --append origin other");
    const r = await run(["ingest"]);
    expect(r.stderr).not.toContain("multiple branches");
    expect(r.stderr).not.toContain("could not sync");
    expect(r.code).toBe(0);
  }, 60_000);

  it("never passes on git's `reset --hard` advice when HEAD moves under it", async () => {
    // Someone's uncommitted edit, to a file each of the commits below changes.
    writeFileSync(join(dir, "notes.md"), "notes\n");
    git(dir, ["add", "-A"]);
    git(dir, ["commit", "-q", "-m", "notes"]);
    git(dir, ["push", "-q", "origin", "main"]);
    writeFileSync(join(dir, "notes.md"), "being edited\n");
    duringFetch(
      `tree=$(printf '100644 blob %s\\tnotes.md\\n' $(echo $$ | git hash-object -w --stdin) | git mktree) && ` +
        `git update-ref refs/heads/main $(git commit-tree -p HEAD -m theirs $tree)`,
    );
    const r = await run(["ingest"]);
    expect(r.stderr).not.toContain("reset --hard");
  }, 60_000);

  it("fails `new`, saying so, when the story could not be pushed", async () => {
    const hook = join(origin, "hooks", "pre-receive");
    writeFileSync(hook, "#!/bin/sh\nexit 1\n");
    chmodSync(hook, 0o755);
    const body = join(tmp, "body.md");
    writeFileSync(body, "## Context\n\nAt src/x.ts:1.\n\n## Acceptance criteria\n\n- It works.\n");

    const r = await run(["new", "0001-a", "story-one", "--body-file", body]);

    expect(r.code).toBe(1);
    expect(r.stderr).toContain("story not written");
    expect(r.stdout).not.toContain("created");
    expect(git(origin, ["log", "--format=%s", "main"])).toBe("seed");
  }, 60_000);

  it("rebases local commits onto what origin gained", async () => {
    const other = join(tmp, "clone");
    git(tmp, ["clone", "-q", origin, other]);
    writeFileSync(join(other, "theirs.md"), "theirs\n");
    git(other, ["add", "-A"]);
    git(other, ["-c", "user.name=o", "-c", "user.email=o@x", "commit", "-q", "-m", "theirs"]);
    git(other, ["push", "-q", "origin", "main"]);
    git(dir, ["commit", "-q", "--allow-empty", "-m", "ours"]);
    writeFileSync(join(dir, README), "# A, being edited\n");

    expect((await run(["ingest"])).code).toBe(0);

    expect(git(dir, ["log", "--format=%s"]).split("\n")).toEqual(["ours", "theirs", "seed"]);
    expect(existsSync(join(dir, "theirs.md"))).toBe(true);
    expect(readFileSync(join(dir, README), "utf8")).toBe("# A, being edited\n");
  }, 60_000);
});

describe("ingest --to", () => {
  it("refuses a commit ahead of the checkout, so a later ingest still creates its stories", async () => {
    const seed = git(dir, ["rev-parse", "HEAD"]);
    expect((await run(["ingest"])).code).toBe(0);

    const other = join(tmp, "clone");
    git(tmp, ["clone", "-q", origin, other]);
    mkdirSync(join(other, "rfcs", "0001-a", "stories"));
    writeFileSync(
      join(other, "rfcs", "0001-a", "stories", "story-one.md"),
      "---\ntitle: One\nstatus: ready\nrfc: 0001-a\n---\n\nBody.\n",
    );
    git(other, ["add", "-A"]);
    git(other, ["-c", "user.name=o", "-c", "user.email=o@x", "commit", "-q", "-m", "story"]);
    git(other, ["push", "-q", "origin", "main"]);
    git(dir, ["fetch", "-q", "origin"]);
    const ahead = git(dir, ["rev-parse", "origin/main"]);

    const refused = await run(["ingest", "--to", ahead]);
    expect(refused.code).toBe(1);
    expect(refused.stderr).toContain(ahead);
    expect(refused.stderr).toContain(seed);
    expect(refused.stderr).toContain("without --to");

    // The range it prints starts at the stored watermark.
    const later = await run(["ingest"]);
    expect(later.stdout).toContain(`ingest ${seed.slice(0, 9)}..${ahead.slice(0, 9)}: 1 created`);
  }, 60_000);

  it("stores the sha of a ref, not its name", async () => {
    expect((await run(["ingest", "--to", "HEAD"])).code).toBe(0);
    const later = await run(["ingest"]);
    expect(later.stdout).toContain(`ingest ${git(dir, ["rev-parse", "HEAD"]).slice(0, 9)}..`);
  }, 60_000);
});

describe("syncing main after a rebase died holding an autostash", () => {
  const state = (): string => join(dir, ".git", "rebase-merge");
  const autostash = (): string => join(state(), "autostash");
  const stashes = (): string => git(dir, ["stash", "list", "--format=%H %gs"]);
  let sha: string;

  /** What git leaves when killed between writing `autostash` and `head-name`. */
  beforeEach(() => {
    writeFileSync(join(dir, README), "# A, being edited\n");
    sha = git(dir, ["stash", "create"]);
    git(dir, ["checkout", "-q", "--", README]);
    mkdirSync(state());
    writeFileSync(autostash(), `${sha}\n`);
    utimesSync(autostash(), new Date(0), new Date(0));

    const other = join(tmp, "clone");
    git(tmp, ["clone", "-q", origin, other]);
    git(other, ["config", "user.email", "o@example.com"]);
    git(other, ["config", "user.name", "o"]);
    git(other, ["commit", "-q", "--allow-empty", "-m", "theirs"]);
    git(other, ["push", "-q", "origin", "main"]);
  });

  const newStory = (): ReturnType<typeof run> => {
    const body = join(tmp, "body.md");
    writeFileSync(body, "## Context\n\nAt src/x.ts:1.\n\n## Acceptance criteria\n\n- It works.\n");
    return run(["new", "0001-a", "story-one", "--body-file", body]);
  };

  it("stashes the edit, moves the directory aside, and syncs", async () => {
    const r = await run(["ingest"]);

    expect(r.code).toBe(0);
    expect(r.stderr).not.toContain("could not sync");
    expect(git(dir, ["log", "--format=%s"]).split("\n")).toEqual(["theirs", "seed"]);
    expect(stashes()).toBe(
      `${sha} tasks sync: autostash ${sha.slice(0, 9)} of an interrupted rebase`,
    );
    const aside = readdirSync(join(dir, ".git")).filter((f) => f.startsWith("rebase-merge"));
    expect(aside).toEqual([expect.stringMatching(/^rebase-merge\.stale-\d+$/)]);
    expect(readFileSync(join(dir, ".git", aside[0], "autostash"), "utf8")).toBe(`${sha}\n`);
  }, 60_000);

  it("leaves a rebase that recorded its branch alone", async () => {
    writeFileSync(join(state(), "head-name"), "refs/heads/main\n");
    const r = await run(["ingest"]);
    expect(r.stderr).toContain("could not sync");
    expect(existsSync(autostash())).toBe(true);
    expect(stashes()).toBe("");
  }, 60_000);

  it("leaves a directory written moments ago alone", async () => {
    utimesSync(autostash(), new Date(), new Date());
    const r = await run(["ingest"]);
    expect(r.stderr).toContain("could not sync");
    expect(existsSync(autostash())).toBe(true);
    expect(stashes()).toBe("");
  }, 60_000);

  it("leaves an autostash file that records no commit alone, and says what blocks the sync", async () => {
    writeFileSync(autostash(), "");
    utimesSync(autostash(), new Date(0), new Date(0));
    const r = await run(["ingest"]);
    expect(r.stderr).toContain("there is already a rebase-merge directory");
    expect(existsSync(autostash())).toBe(true);
    expect(stashes()).toBe("");
  }, 60_000);

  it("leaves the directory alone while a git rebase runs in the checkout", async () => {
    const live = spawn(process.execPath, ["-e", "setTimeout(() => {}, 60_000)", "rebase"], {
      cwd: dir,
      argv0: "git",
    });
    try {
      const r = await run(["ingest"]);
      expect(r.stderr).toContain("could not sync");
      expect(existsSync(autostash())).toBe(true);
      expect(stashes()).toBe("");
    } finally {
      live.kill();
    }
  }, 60_000);

  it("says a story is not in the database, and how to finish, when main could not sync", async () => {
    writeFileSync(join(state(), "head-name"), "refs/heads/main\n");
    const r = await newStory();
    expect(git(origin, ["log", "-1", "--format=%s", "main"])).toBe("new: 0001-a/story-one");
    expect(r.stderr).toContain("NOT in the database");
    expect(r.stderr).toContain("Finish with:  tasks ingest");
  }, 60_000);

  it("puts a new story in the database once recovered", async () => {
    const r = await newStory();
    expect(r.stderr).not.toContain("NOT in the database");
    expect(r.stdout).toContain("ingest: 1 created");
  }, 60_000);
});
