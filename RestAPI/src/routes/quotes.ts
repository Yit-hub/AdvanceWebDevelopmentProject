import { Hono } from "hono";
import * as quoteService from "../services/quoteService";

const quotes = new Hono();

quotes.get("/life", async (c) => {
  try {
    const data = await quoteService.getLifeQuote();
    return c.json(data);
  } catch (err) {
    console.error("ZenQuotes fetch failed", err);
    return c.json({ error: "Upstream quote service unavailable" }, 502);
  }
});

export default quotes;
