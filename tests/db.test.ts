import { expect, test } from "bun:test"
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { createStore, ipCode, openDb, sanitize, MAX_ENTRIES, MSG_MAX, NAME_MAX } from "../src/db"

const fresh = () => createStore(openDb(":memory:"))

test("visitor numbers increment per session and survive as MAX(id)", () => {
  const store = fresh()
  expect(store.recordVisit("1.1.1.1")).toBe(1)
  expect(store.recordVisit("1.1.1.1")).toBe(2)
  expect(store.recordVisit("2.2.2.2")).toBe(3)
  expect(store.totalVisits()).toBe(3)
})

test("sanitize strips escape sequences, control chars, and non-ASCII", () => {
  expect(sanitize("\x1b[31mred\x1b[0m", MSG_MAX)).toBe("red")
  expect(sanitize("hi\x07\x00thereé", MSG_MAX)).toBe("hithere")
  expect(sanitize("  spaced   out  ", MSG_MAX)).toBe("spaced out")
  expect(sanitize("x".repeat(500), MSG_MAX)).toHaveLength(MSG_MAX)
  expect(sanitize("x".repeat(500), NAME_MAX)).toHaveLength(NAME_MAX)
})

test("empty or whitespace-only messages are rejected", () => {
  const store = fresh()
  expect(store.addEntry("1.1.1.1", "someone", "")).toEqual({ ok: false, reason: "empty" })
  expect(store.addEntry("1.1.1.1", "someone", "   \x1b[2J  ")).toEqual({
    ok: false,
    reason: "empty",
  })
  expect(store.listGuestbook()).toHaveLength(0)
})

test("empty name becomes ANONYMOUS", () => {
  const store = fresh()
  const result = store.addEntry("1.1.1.1", "  ", "hello")
  expect(result.ok).toBe(true)
  if (result.ok) expect(result.entry.name).toBe("ANONYMOUS")
})

test("same ip is rate limited inside the window, other ips pass", () => {
  const store = fresh()
  expect(store.addEntry("1.1.1.1", "a", "first").ok).toBe(true)
  const second = store.addEntry("1.1.1.1", "a", "second")
  expect(second.ok).toBe(false)
  if (!second.ok && second.reason === "rate_limited") expect(second.retryAfterSec).toBeGreaterThan(0)
  expect(second).toMatchObject({ reason: "rate_limited" })
  expect(store.addEntry("2.2.2.2", "b", "other ip").ok).toBe(true)
})

test("a zero-minute window disables rate limiting", () => {
  const store = createStore(openDb(":memory:"), 0)
  expect(store.addEntry("1.1.1.1", "a", "first").ok).toBe(true)
  expect(store.addEntry("1.1.1.1", "a", "second").ok).toBe(true)
})

test("analytics: unique ips, peak day, and daily rollup", () => {
  const store = createStore(openDb(":memory:"), 0)
  store.recordVisit("1.1.1.1")
  store.recordVisit("1.1.1.1") // same ip, second visit
  store.recordVisit("2.2.2.2")
  store.addEntry("3.3.3.3", "sig", "hi")

  expect(store.totalVisits()).toBe(3)
  expect(store.totalUniqueIps()).toBe(2)

  const today = new Date().toISOString().slice(0, 10)
  const peak = store.peakDay()
  expect(peak).toEqual({ day: today, visits: 3 })

  const daily = store.dailyStats(30)
  const row = daily.find((d) => d.day === today)
  expect(row).toEqual({ day: today, visits: 3, uniqueIps: 2, guestbookEntries: 1 })

  // hourly buckets sum back to the day's visit total
  const hourly = store.dayHourly(today)
  expect(hourly.reduce((a, h) => a + h.visits, 0)).toBe(3)

  const gb = store.dayGuestbookEntries(today)
  expect(gb).toEqual([{ name: "sig", message: "hi" }])
})

test("addresses are stored only as keyed hashes", () => {
  const db = openDb(":memory:")
  const store = createStore(db, 10, "secret")
  store.recordVisit("203.0.113.7")
  store.addEntry("203.0.113.7", "a", "hi")
  const code = ipCode("203.0.113.7", "secret")
  expect(db.query("SELECT ip FROM visits").all()).toEqual([{ ip: code }])
  expect(db.query("SELECT ip FROM guestbook").all()).toEqual([{ ip: code }])
  expect(ipCode("203.0.113.7", "other")).not.toBe(code)
})

test("a database with raw addresses is hashed once and scrubbed from disk", () => {
  const dir = mkdtempSync(join(tmpdir(), "gb-"))
  const path = join(dir, "old.db")
  const old = openDb(path)
  for (let i = 0; i < 300; i++)
    old.run("INSERT INTO visits (ip) VALUES (?)", [`203.0.113.${i % 3}`])
  old.run("INSERT INTO guestbook (ip, name, message, created_at) VALUES (?, 'a', 'hello', ?)", [
    "203.0.113.1",
    new Date().toISOString(),
  ])

  const store = createStore(old, 10, "secret")
  // counts, entries, visitor numbers and the rate limit all carry over
  expect(store.totalUniqueIps()).toBe(3)
  expect(store.recordVisit("203.0.113.1")).toBe(301)
  expect(store.totalUniqueIps()).toBe(3)
  expect(store.listGuestbook()[0]!.message).toBe("hello")
  expect(store.addEntry("203.0.113.1", "a", "again")).toMatchObject({ reason: "rate_limited" })

  // no raw address left in the database file or its WAL
  for (const file of readdirSync(dir))
    expect(readFileSync(join(dir, file)).includes("203.0.113.")).toBe(false)
  old.close()

  // reopening must not hash the hashes
  const again = openDb(path)
  const reopened = createStore(again, 10, "secret")
  reopened.recordVisit("203.0.113.1")
  expect(reopened.totalUniqueIps()).toBe(3)
  again.close()
  try {
    rmSync(dir, { recursive: true, force: true })
  } catch {} // Windows can hold the file a moment longer
})

test("analytics: empty store reports zeroes and no peak", () => {
  const store = fresh()
  expect(store.totalUniqueIps()).toBe(0)
  expect(store.peakDay()).toBeNull()
  expect(store.dailyStats(30)).toEqual([])
})

test("guestbook prunes to the newest entries, newest first", () => {
  const store = createStore(openDb(":memory:"), 0)
  for (let i = 1; i <= MAX_ENTRIES + 5; i++) store.addEntry("1.1.1.1", "n", `msg ${i}`)
  const entries = store.listGuestbook(MAX_ENTRIES + 100)
  expect(entries).toHaveLength(MAX_ENTRIES)
  expect(entries[0]!.message).toBe(`msg ${MAX_ENTRIES + 5}`)
  expect(entries[entries.length - 1]!.message).toBe("msg 6")
})
