import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

// Minimal in-memory cache
const cache = new Map<string, { ts: number; data: unknown }>();
const TTL_MS = 1000 * 60 * 15;

async function fetchNseSymbols(): Promise<Array<{ symbol: string; name: string }>> {
  // Fallback public gist with NSE/BSE symbols could be added. For now, query Screener search API
  const url = `https://www.screener.in/api/company/search/?q=`;
  const { data } = await axios.get(url + encodeURIComponent("a"), { headers: { "User-Agent": "Mozilla/5.0" } });
  // data: [{id, url, name, ticker}] – normalize
  const list = (data as any[]).map((d) => ({ symbol: (d.ticker || d.name).toUpperCase(), name: d.name as string }));
  return list;
}

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") || "").trim();
  if (!q) return NextResponse.json({ results: [] });

  const key = `symcache`;
  let base: Array<{ symbol: string; name: string }> | null = null;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.ts < TTL_MS) base = hit.data as any;
  if (!base) {
    try {
      base = await fetchNseSymbols();
      cache.set(key, { ts: Date.now(), data: base });
    } catch {
      base = [];
    }
  }

  const qUpper = q.toUpperCase();
  const results = (base || [])
    .filter((s) => s.symbol.includes(qUpper) || s.name.toUpperCase().includes(qUpper))
    .slice(0, 20)
    .map((s) => ({ symbol: s.symbol, name: s.name, exchange: "NSE" }));

  return NextResponse.json({ results });
}