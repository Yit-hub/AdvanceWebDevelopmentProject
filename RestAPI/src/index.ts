import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { corsMiddleware } from "./middleware/cors";
import authRoutes from "./routes/auth";
import productRoutes from "./routes/products";
import brandRoutes from "./routes/brands";
import routineStepRoutes from "./routes/routineSteps";
import skinTypeRoutes from "./routes/skinTypes";
import quoteRoutes from "./routes/quotes";

const app = new Hono();

app.use("*", corsMiddleware);

app.route("/api/auth", authRoutes);
app.route("/api/products", productRoutes);
app.route("/api/brands", brandRoutes);
app.route("/api/routine-steps", routineStepRoutes);
app.route("/api/skin-types", skinTypeRoutes);
app.route("/api/quotes", quoteRoutes);

app.onError((err, c) => {
  console.error(err);
  return c.json({ error: "Internal server error" }, 500);
});

app.notFound((c) => c.json({ error: "Not found" }, 404));

const port = Number(process.env.PORT) || 3000;
console.log(`Server running on port ${port}`);

serve({ fetch: app.fetch, port });
