import { cors } from "hono/cors";

export const corsMiddleware = cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowHeaders: ["Content-Type", "Authorization"],
});
