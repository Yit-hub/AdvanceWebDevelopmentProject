import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { authGuard } from "../middleware/authGuard";
import {
  createBrandSchema,
  updateBrandSchema,
} from "../validators/brandValidator";
import * as brandService from "../services/brandService";

const brands = new Hono();

brands.get("/", async (c) => {
  return c.json(await brandService.getAllBrands());
});

brands.get("/:id", async (c) => {
  const brand = await brandService.getBrandById(Number(c.req.param("id")));
  if (!brand) return c.json({ error: "Not found" }, 404);
  return c.json(brand);
});

brands.post(
  "/",
  authGuard,
  zValidator("json", createBrandSchema),
  async (c) => {
    const data = c.req.valid("json");
    const brand = await brandService.createBrand(data);
    return c.json(brand, 201);
  }
);

brands.put(
  "/:id",
  authGuard,
  zValidator("json", updateBrandSchema),
  async (c) => {
    const id = Number(c.req.param("id"));
    const data = c.req.valid("json");
    const brand = await brandService.updateBrand(id, data);
    return c.json(brand);
  }
);

brands.delete("/:id", authGuard, async (c) => {
  const id = Number(c.req.param("id"));
  await brandService.deleteBrand(id);
  return c.json({ success: true });
});

export default brands;
