/**
 * Puts the product's sources at `.pinshuo/`: the demo compiles the records center (`records/web`) and reads the built-in
 * card themes from the product repository instead of keeping copies.
 *
 * A checkout next to this one (`../pinshuo`, or `PINSHUO_DIR`) is linked, so local product changes show at once.
 * Without one, the public repository's main branch is cloned, and refreshed on the next run.
 */
import { execFileSync } from "node:child_process";
import { existsSync, lstatSync, rmSync, symlinkSync } from "node:fs";
import path from "node:path";

const REPOSITORY = "https://github.com/Pinshuo-org/pinshuo.git";
const root = path.resolve(import.meta.dirname, "..");
const target = path.join(root, ".pinshuo");
const run = (command, args) => execFileSync(command, args, { cwd: root, stdio: "inherit" });

const sibling = path.resolve(root, "../pinshuo");
const local = process.env.PINSHUO_DIR ? path.resolve(process.env.PINSHUO_DIR) : existsSync(path.join(sibling, "records/web")) ? sibling : undefined;
if (local && !existsSync(path.join(local, "records/web"))) throw new Error(`${local} is not a Pinshuo checkout: it has no records/web`);

const linked = lstatSync(target, { throwIfNoEntry: false })?.isSymbolicLink();
if (local) {
  rmSync(target, { recursive: true, force: true });
  symlinkSync(local, target, "junction");
} else if (!linked && existsSync(path.join(target, ".git"))) {
  run("git", ["-C", target, "fetch", "--depth", "1", "origin", "main"]);
  run("git", ["-C", target, "reset", "--hard", "FETCH_HEAD"]);
} else {
  rmSync(target, { recursive: true, force: true });
  run("git", ["clone", "--depth", "1", REPOSITORY, target]);
}
console.log(`product sources: ${local ?? REPOSITORY}`);

// The records page resolves its own dependencies from there.
run("pnpm", ["--dir", path.join(target, "records/web"), "install", "--frozen-lockfile"]);
