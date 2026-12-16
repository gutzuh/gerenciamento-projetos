import assert from "node:assert/strict";
import { once } from "node:events";
import test from "node:test";
import type { PrismaClient } from "@prisma/client";
import { createApp } from "./app";

async function withServer(prisma: Pick<PrismaClient, "$queryRaw">, run: (baseUrl: string) => Promise<void>) {
  const server = createApp(prisma).listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Expected a TCP server address");
  try {
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    server.close();
    await once(server, "close");
  }
}

test("health endpoint responds without touching the database", async () => {
  const prisma = { $queryRaw: async () => { throw new Error("must not be called"); } } as unknown as Pick<PrismaClient, "$queryRaw">;
  await withServer(prisma, async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/health`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: "ok", service: "project-management-api" });
  });
});

test("readiness returns 503 when database query fails", async () => {
  const prisma = { $queryRaw: async () => { throw new Error("database unavailable"); } } as unknown as Pick<PrismaClient, "$queryRaw">;
  await withServer(prisma, async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/health/ready`);
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { status: "unavailable" });
  });
});
