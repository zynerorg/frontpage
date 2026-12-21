import { readFile } from "node:fs/promises"
import { join } from "node:path"

export default defineEventHandler(async (event) => {
  try {
    const raw = await readFile(join(process.cwd(), "config.json"), "utf8")

    setHeader(event, "content-type", "application/json; charset=utf-8")
    setHeader(event, "cache-control", "no-cache")

    return JSON.parse(raw)
  }
  catch {
    throw createError({ statusCode: 404, statusMessage: "Config not found" })
  }
})
