type ZenQuote = { q: string; a: string; h?: string };

type CachedPool = { fetchedAt: number; quotes: ZenQuote[] };

const ZEN_URL = "https://zenquotes.io/api/quotes";
const TTL_MS = 10 * 60 * 1000;
const KEYWORD = "life";

let cache: CachedPool | null = null;

async function loadPool(): Promise<ZenQuote[]> {
  if (cache && Date.now() - cache.fetchedAt < TTL_MS) return cache.quotes;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(ZEN_URL, { signal: controller.signal });
    if (!res.ok) throw new Error(`ZenQuotes ${res.status}`);
    const data = (await res.json()) as ZenQuote[];
    cache = { fetchedAt: Date.now(), quotes: data };
    return data;
  } finally {
    clearTimeout(timeout);
  }
}

export async function getLifeQuote() {
  const pool = await loadPool();
  const matches = pool.filter((q) => q.q.toLowerCase().includes(KEYWORD));
  const source = matches.length ? matches : pool;
  const pick = source[Math.floor(Math.random() * source.length)];
  return { quote: pick.q, author: pick.a, keyword: KEYWORD };
}
