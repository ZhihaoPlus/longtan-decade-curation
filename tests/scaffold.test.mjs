import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { describe, expect, test } from "vitest";

describe("project scaffold", () => {
  test("keeps the expected package metadata and entrypoint scripts", async () => {
    const packageJson = JSON.parse(await readFile("package.json", "utf8"));

    expect(packageJson.name).toBe("longtan-decade-curation");
    expect(packageJson.private).toBe(true);
    expect(packageJson.scripts.server).toBe("node server/server.mjs");
    expect(packageJson.scripts["index:sources"]).toBe("node scripts/build-source-index.mjs");
  });

  test("has placeholder entrypoint files for later implementation tasks", () => {
    expect(existsSync("server/server.mjs")).toBe(true);
    expect(existsSync("scripts/build-source-index.mjs")).toBe(true);
  });
});
