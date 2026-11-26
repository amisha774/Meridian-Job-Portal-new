import http from "node:http";
import { createApp } from "./app.js";
import { connectDB } from "./config/db.js";
import { env } from "./config/env.js";
import { initSocket } from "./config/socket.js";
import { seedDatabaseIfEmpty } from "./utils/seedData.js";
async function createBackendServer() {
  await connectDB();
  await seedDatabaseIfEmpty();
  const app = createApp();
  const httpServer = http.createServer(app);
  initSocket(httpServer);
  return { app, httpServer };
}
const isDirectExecution = process.argv[1]?.endsWith("backend/src/server.js");
if (isDirectExecution) {
  createBackendServer().then(({ httpServer }) => {
    httpServer.listen(env.port, "0.0.0.0", () => {
      console.log(`[Backend] Meridian API listening on http://localhost:${env.port}`);
    });
  }).catch((err) => {
    console.error("[Backend] Startup failed:", err);
    process.exit(1);
  });
}
export {
  createBackendServer
};
