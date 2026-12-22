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

/** Fetch origin's main and rebase the checkout at `dir` onto it. */
export function rebaseOntoOriginMain(dir: string): void {
  quietGit(dir, ["fetch", "--quiet", "origin", "main"]);
  const { stderr } = quietGit(dir, ["rebase", "--quiet", "--autostash", "origin/main"]);
  // Exits 0, so it would otherwise go unseen along with the rest of stderr.
  if (/autostash resulted in conflicts/.test(stderr)) {
    console.error(
      `warning: uncommitted edits in ${dir} conflict with origin/main and were left in \`git stash\`.`,
    );
  }
}
