import { Hono } from "hono";
import prisma from "../lib/prisma";

const skinTypes = new Hono();

skinTypes.get("/", async (c) => {
  const types = await prisma.skinType.findMany({ orderBy: { name: "asc" } });
  return c.json(types);
});

export default skinTypes;
