import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { createApp } from "./app";

const prisma = new PrismaClient();
const port = Number(process.env.API_PORT ?? 4002);
const app = createApp(prisma);

const server = app.listen(port, () => {
  console.log(`Project API listening on http://localhost:${port}`);
});

async function shutdown() {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
