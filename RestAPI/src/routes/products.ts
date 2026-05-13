import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { authGuard } from "../middleware/authGuard";
import {
  createProductSchema,
  updateProductSchema,
} from "../validators/productValidator";
import * as productService from "../services/productService";

const products = new Hono();

products.get("/", async (c) => {
  const { brandId, routineStepId, skinTypeId, search, sort } =
    c.req.query();

  const result = await productService.getAllProducts({
    brandId: brandId ? Number(brandId) : undefined,
    routineStepId: routineStepId ? Number(routineStepId) : undefined,
    skinTypeId: skinTypeId ? Number(skinTypeId) : undefined,
    search: search || undefined,
    sort: sort || undefined,
  });

  return c.json(result);
});

products.get("/barcode/:code", async (c) => {
  const product = await productService.getProductByBarcode(c.req.param("code"));
  if (!product) return c.json({ error: "Not found" }, 404);
  return c.json(product);
});

products.get("/:id", async (c) => {
  const product = await productService.getProductById(Number(c.req.param("id")));
  if (!product) return c.json({ error: "Not found" }, 404);
  return c.json(product);
});

products.post(
  "/",
  authGuard,
  zValidator("json", createProductSchema),
  async (c) => {
    const data = c.req.valid("json");
    const product = await productService.createProduct(data);
    return c.json(product, 201);
  }
);

products.put(
  "/:id",
  authGuard,
  zValidator("json", updateProductSchema),
  async (c) => {
    const id = Number(c.req.param("id"));
    const data = c.req.valid("json");
    const product = await productService.updateProduct(id, data);
    return c.json(product);
  }
);

products.delete("/:id", authGuard, async (c) => {
  const id = Number(c.req.param("id"));
  await productService.deleteProduct(id);
  return c.json({ success: true });
});

export default products;
