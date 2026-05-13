import { Hono } from "hono";
import prisma from "../lib/prisma";

const routineSteps = new Hono();

routineSteps.get("/", async (c) => {
  const steps = await prisma.routineStep.findMany({
    orderBy: { orderIndex: "asc" },
  });
  return c.json(steps);
});

export default routineSteps;
