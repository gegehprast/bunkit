import { afterEach, beforeEach, describe, expect, test } from "bun:test"
import { z } from "zod"
import "../test-types"
import { routeRegistry } from "../../src/http/route-registry"
import {
  BadRequestErrorResponseSchema,
  createRoute,
  createServer,
} from "../../src/index"
import type { Server, ServerOptions } from "../../src/types/server"

// A fresh port per server: fetch would otherwise reuse a keep-alive
// connection to the previous one, which stop() leaves open.
let port = 3289
let baseUrl = ""

describe("Error handling", () => {
  let server: Server | null = null

  const start = async (options: ServerOptions = {}) => {
    port += 1
    baseUrl = `http://localhost:${port}`
    server = createServer({ port, ...options })
    await server.start()
  }

  beforeEach(() => {
    routeRegistry.clear()
  })

  afterEach(async () => {
    await server?.stop()
    server = null
  })

  test("should pass handler exceptions to onError with the request", async () => {
    const seen: Array<{ error: unknown; url?: string }> = []
    createRoute("GET", "/boom").handler(() => {
      throw new Error("secret connection string")
    })
    await start({
      onError: (error, req) => seen.push({ error, url: req?.url }),
    })

    const response = await fetch(`${baseUrl}/boom`)

    expect(response.status).toBe(500)
    expect(seen).toHaveLength(1)
    expect((seen[0]?.error as Error).message).toBe("secret connection string")
    expect(seen[0]?.url).toBe(`${baseUrl}/boom`)
  })

  test("should pass middleware exceptions to onError", async () => {
    const seen: unknown[] = []
    createRoute("GET", "/boom")
      .middlewares(() => {
        throw new Error("middleware failed")
      })
      .handler(({ res }) => res.ok({}))
    await start({ onError: (error) => seen.push(error) })

    expect((await fetch(`${baseUrl}/boom`)).status).toBe(500)
    expect(seen).toHaveLength(1)
  })

  test("should only expose exception messages in development", async () => {
    createRoute("GET", "/boom").handler(() => {
      throw new Error("secret connection string")
    })

    await start({ onError: () => {} })
    const production = await (await fetch(`${baseUrl}/boom`)).text()
    expect(production).not.toContain("secret")
    await server?.stop()

    await start({ onError: () => {}, development: true })
    const development = await (await fetch(`${baseUrl}/boom`)).text()
    expect(development).toContain("secret connection string")
  })

  test("should still respond when onError itself throws", async () => {
    createRoute("GET", "/boom").handler(() => {
      throw new Error("original")
    })
    await start({
      onError: () => {
        throw new Error("hook")
      },
    })

    expect((await fetch(`${baseUrl}/boom`)).status).toBe(500)
  })

  test("should return validation details matching the documented schema", async () => {
    createRoute("POST", "/items")
      .body(z.object({ address: z.object({ city: z.string() }) }))
      .handler(({ res }) => res.ok({}))
    await start()

    const response = await fetch(`${baseUrl}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address: {} }),
    })
    const body = BadRequestErrorResponseSchema.parse(await response.json())

    expect(response.status).toBe(400)
    expect(body.details?.[0]?.field).toBe("address.city")
  })
})
