import client from "./client";

export type LifeQuote = {
  quote: string;
  author: string;
  keyword: string;
};

export async function getLifeQuote(): Promise<LifeQuote> {
  const { data } = await client.get<LifeQuote>("/api/quotes/life");
  return data;
}
