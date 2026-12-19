import { execFileSync } from "node:child_process";
import repos from "./repos.json" with { type: "json" };
import catalog from "./catalog.json" with { type: "json" };
import locales from "./locales.js";
import assert from "node:assert/strict";
const live = JSON.parse(
  execFileSync(
    "gh",
    ["api", "--paginate", "--slurp", "users/spacelibres/repos?per_page=100"],
    { maxBuffer: 16000000 },
  ),
).flat();
const names = (rows) => rows.map((r) => r.name).sort();
assert.deepEqual(names(repos), names(live), "Public repository list changed");
for (const r of repos) {
  const item = live.find((x) => x.name === r.name);
  assert.equal(item.visibility, "public");
  assert.equal(item.fork, Boolean(r.parent), r.name);
  assert.equal(item.archived, r.archived, r.name);
  assert.equal(item.license?.spdx_id ?? null, r.license, r.name);
  assert.equal(item.language, r.language, r.name);
  for (const k of Object.keys(locales))
    assert(catalog[k].summary[r.name]?.trim(), k + " " + r.name);
}
console.log(live.length, "public repositories verified");
