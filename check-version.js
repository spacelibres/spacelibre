import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
const git = (...args) => execFileSync("git", args, { encoding: "utf8" });
const read = (path) => JSON.parse(git("show", path));
const prior =
  git("ls-files", "--stage", "package.json") &&
  git("rev-parse", "--revs-only", "HEAD").trim();
const previous = prior ? read("HEAD:package.json").version : "0.0.0";
const version = "0.0." + (Number(previous.split(".")[2]) + 1);
assert.equal(read(":package.json").version, version);
const lock = read(":package-lock.json");
assert.equal(lock.version, version);
assert.equal(lock.packages[""].version, version);
assert(
  git("show", ":CHANGELOG.md")
    .split("\n")
    .find((x) => x.startsWith("## "))
    ?.startsWith("## " + version + " "),
);
