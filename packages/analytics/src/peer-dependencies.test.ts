import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { describe, expect, it } from "vitest"

const require = createRequire(import.meta.url)

describe("peerDependencies", () => {
  it("accepts the major version of react-router the tests run against", () => {
    const pkg = JSON.parse(
      readFileSync(new URL("../package.json", import.meta.url), "utf8"),
    ) as { peerDependencies: Record<string, string> }
    const installed = require("react-router/package.json") as {
      version: string
    }
    const major = installed.version.split(".")[0]

    expect(pkg.peerDependencies["react-router"]).toContain(`^${major}.0.0`)
  })
})
