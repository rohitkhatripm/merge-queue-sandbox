import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";

/**
 * Synthetic flake for the merge-queue experiment. A test guarded by this helper fails with probability `p`
 * while it is new: while its file is absent from the base commit under test (SBX_BASE, set by CI).
 * The draw is seeded by run id, run attempt and name, so a rerun draws again. Outside CI it never fails.
 */
export function flakes(file: string, name: string, p: number): boolean {
  const base = process.env.SBX_BASE;
  const run = process.env.GITHUB_RUN_ID;
  if (!base || !run) return false;
  try {
    execFileSync("git", ["cat-file", "-e", `${base}:${file}`], { stdio: "ignore" });
    return false;
  } catch {
    // new in this change: may flake
  }
  const h = createHash("sha256").update(`${run}/${process.env.GITHUB_RUN_ATTEMPT ?? "1"}/${name}`).digest();
  return h.readUInt32BE(0) / 2 ** 32 < p;
}
