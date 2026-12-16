import express from "express";
import type { PrismaClient } from "@prisma/client";

export function createApp(prisma: Pick<PrismaClient, "$queryRaw">) {
  const app = express();
  app.use(express.json({ limit: "32kb" }));

  app.get("/api/health", (_request, response) => {
    response.json({ status: "ok", service: "project-management-api" });
  });

  app.get("/api/health/ready", async (_request, response) => {
    try {
      await prisma.$queryRaw`SELECT 1`;
      response.json({ status: "ready" });
    } catch {
      response.status(503).json({ status: "unavailable" });
    }
  });

  return app;
}
