"use client";
import useSWR from "swr";
import { useState } from "react";

const fetcher = (u: string) => fetch(u).then((r) => r.json());

export default function PortfolioPage() {
  const { data, mutate } = useSWR("/api/portfolio", fetcher);
  const [symbol, setSymbol] = useState("");
  const [qty, setQty] = useState("");
  const [avgPrice, setAvgPrice] = useState("");

  async function addItem() {
    if (!symbol || !qty) return;
    await fetch("/api/portfolio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symbol, qty: Number(qty), avgPrice: Number(avgPrice || 0) }),
    });
    setSymbol("");
    setQty("");
    setAvgPrice("");
    mutate();
  }

  async function removeItem(sym: string) {
    await fetch(`/api/portfolio?symbol=${encodeURIComponent(sym)}`, { method: "DELETE" });
    mutate();
  }

  const items = (data?.items ?? []) as Array<{ id: number; symbol: string; qty: number; avgPrice: number }>;  

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <h1 className="text-2xl font-semibold">Portfolio</h1>

      <div className="card p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input className="input" placeholder="Symbol (e.g. TCS)" value={symbol} onChange={(e) => setSymbol(e.target.value.toUpperCase())} />
          <input className="input" placeholder="Quantity" value={qty} onChange={(e) => setQty(e.target.value)} />
          <input className="input" placeholder="Avg Price (₹)" value={avgPrice} onChange={(e) => setAvgPrice(e.target.value)} />
        </div>
        <button className="btn btn-primary" onClick={addItem}>Add</button>
      </div>

      <div className="card">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-neutral-400">
              <th className="px-4 py-2">Symbol</th>
              <th className="px-4 py-2">Qty</th>
              <th className="px-4 py-2">Avg Price</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className="border-t border-neutral-900">
                <td className="px-4 py-2 font-medium">{it.symbol}</td>
                <td className="px-4 py-2">{it.qty}</td>
                <td className="px-4 py-2">₹{it.avgPrice}</td>
                <td className="px-4 py-2 text-right">
                  <button className="btn btn-ghost" onClick={() => removeItem(it.symbol)}>Remove</button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td className="px-4 py-10 text-center text-neutral-400" colSpan={4}>No items</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}