/**
 * Bring a tasks checkout onto origin/main, without `git pull`.
 *
 * `git pull` rereads `.git/FETCH_HEAD`, which every process fetching in the
 * shared checkout also writes. A concurrent fetch of another branch made it
 * fail with "Cannot rebase onto multiple branches". And when another process
 * moved HEAD while pull was fetching, pull fast-forwarded the working tree
 * itself, and on failure told the reader to run `git reset --hard`, in a
 * checkout holding other agents' uncommitted edits. A fetch followed by a
 * rebase onto the `origin/main` ref does neither.
 */
import { spawnSync } from "node:child_process";
import {
  readdirSync,
  readFileSync,
  readlinkSync,
  realpathSync,
  renameSync,
  statSync,
} from "node:fs";
import { basename, join, resolve } from "node:path";

/**
 * Run git with its stderr captured, never shown: its recovery advice assumes
 * the reader owns the checkout. A failure throws with git's first error line.
 */
export function quietGit(dir: string, args: string[]): { stdout: string; stderr: string } {
  const r = spawnSync("git", args, { cwd: dir, encoding: "utf8" });
  if (r.error) throw r.error;
  if (r.status !== 0) {
    const why =
      /^.*\brejected\b.*$/m.exec(r.stderr)?.[0].trim() ??
      /^(?:fatal|error): (.+)$/m.exec(r.stderr)?.[1] ??
      `exit ${r.status ?? r.signal}`;
    throw new Error(`git ${args[0]}: ${why}`);
  }
  return { stdout: r.stdout, stderr: r.stderr };
}

/** Inside a container /proc lists no host process, so a younger directory may be a live rebase's. */
const LEFTOVER_AFTER_MS = 60_000;

/** Is a `git rebase` running in `dir`? Without /proc there is no telling, so yes. */
function rebaseIsLive(dir: string): boolean {
  const cwd = realpathSync(dir);
  let pids: string[];
  try {
    pids = readdirSync("/proc").filter((p) => /^\d+$/.test(p));
  } catch {
    return true;
  }
  return pids.some((pid) => {
    try {
      const argv = readFileSync(join("/proc", pid, "cmdline"), "utf8").split("\0");
      return (
        basename(argv[0]) === "git" &&
        argv.includes("rebase") &&
        readlinkSync(join("/proc", pid, "cwd")) === cwd
      );
    } catch {
      return false; // exited meanwhile, or another user's
    }
  });
}

/**
 * The commit recorded by a rebase that died right after writing its autostash,
 * or null. A rebase that got further also has `head-name` and more in there.
 */
function leftoverAutostash(dir: string, state: string): string | null {
  try {
    if (readdirSync(state).join() !== "autostash") return null;
    const file = join(state, "autostash");
    if (Date.now() - statSync(file).mtimeMs < LEFTOVER_AFTER_MS || rebaseIsLive(dir)) return null;
    // Empty when the rebase died mid-write: then git's own error is the one to show.
    return /^[0-9a-f]{40,64}$/.exec(readFileSync(file, "utf8").trim())?.[0] ?? null;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw e;
  }
}

/**
 * Clear a dead rebase's leftover directory, which makes every later rebase
 * refuse to start: one stopped the shared checkout syncing for nine hours. The
 * autostash can be the only copy of someone's edit, so it goes to `git stash
 * list` and the directory is moved, not deleted.
 */
function recoverLeftoverAutostash(dir: string): void {
  const state = resolve(
    dir,
    quietGit(dir, ["rev-parse", "--git-path", "rebase-merge"]).stdout.trim(),
  );
  const sha = leftoverAutostash(dir, state);
  if (sha === null) return;
  const name = `tasks sync: autostash ${sha.slice(0, 9)} of an interrupted rebase`;
  quietGit(dir, ["stash", "store", "-m", name, sha]);
  // Another sync may have cleared it meanwhile and be rebasing by now.
  if (leftoverAutostash(dir, state) !== sha) return;
  const aside = `${state}.stale-${Date.now()}`;
  renameSync(state, aside);
  console.error(
    `warning: an interrupted rebase had stopped ${dir} syncing; recovered.\n` +
      `  Its uncommitted edits are in \`git stash list\` as "${name}".\n` +
      `  Its state directory is now ${aside}.`,
  );
}

/** Fetch origin's main and rebase the checkout at `dir` onto it. */
export function rebaseOntoOriginMain(dir: string): void {
  recoverLeftoverAutostash(dir);
  quietGit(dir, ["fetch", "--quiet", "origin", "main"]);
  const { stderr } = quietGit(dir, ["rebase", "--quiet", "--autostash", "origin/main"]);
  // Exits 0, so it would otherwise go unseen along with the rest of stderr.
  if (/autostash resulted in conflicts/.test(stderr)) {
    console.error(
      `warning: uncommitted edits in ${dir} conflict with origin/main and were left in \`git stash\`.`,
    );
  }
}
