import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { authGuard } from "../middleware/authGuard";
import * as authService from "../services/authService";

const auth = new Hono();

auth.post(
  "/login",
  zValidator(
    "json",
    z.object({
      username: z.string().min(1),
      password: z.string().min(1),
    })
  ),
  async (c) => {
    const { username, password } = c.req.valid("json");
    const result = await authService.login(username, password);

    if (!result) {
      return c.json({ error: "Invalid credentials" }, 401);
    }

    return c.json(result);
  }
);

auth.get("/me", authGuard, async (c) => {
  const adminId = c.get("adminId") as number;
  const admin = await authService.getAdminById(adminId);

  if (!admin) return c.json({ error: "Not found" }, 404);

  return c.json(admin);
});

export default auth;
