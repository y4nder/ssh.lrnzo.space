// The copy in content.ts, as each surface prints it.
process.env.DB_PATH = ":memory:"

import { describe, expect, test } from "bun:test"
import { execute } from "../src/app/console"
import { experience, projects } from "../src/app/content"
import { detailFor } from "../src/app/detail"
import { buildResumeLines } from "../src/app/resume"

const consoleText = (cmd: string) =>
  execute(cmd, {
    ip: "203.0.113.7",
    visitorNumber: 1,
    online: 1,
    cwd: "~",
    history: [],
    theme: "signal",
  })
    .lines.map((l) => l.text)
    .join("\n")

describe("experience", () => {
  test("freelance work carries no dates", () => {
    const freelance = experience.filter((e) => e.type === "Freelance")
    expect(freelance.length).toBeGreaterThan(0)
    for (const e of freelance) expect(e.dates).toBeUndefined()
  })

  test("entries without dates print cleanly on every surface", () => {
    const index = experience.findIndex((e) => !e.dates)
    const entry = experience[index]!
    expect(consoleText("exp").split("\n")).toContain(`${entry.company} — ${entry.role}`)
    expect(detailFor("experience", index)!.meta.startsWith(entry.location!)).toBe(true)
    expect(buildResumeLines(80)).toContainEqual({ kind: "split", left: entry.company, right: "" })
  })
})

test("projects lead with the site's scenes, in its order", () => {
  expect(projects.slice(0, 5).map((p) => p.name)).toEqual([
    "finance_engine",
    "Faculytics 2.0",
    "Cockpit",
    "leettui",
    "ssh_portfolio",
  ])
})
