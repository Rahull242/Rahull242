"use client";
import useSWR from "swr";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");

  useEffect(() => {
    const id = setTimeout(() => setDebounced(query.trim()), 250);
    return () => clearTimeout(id);
  }, [query]);

  const { data, isLoading } = useSWR(
    debounced ? `/api/search?q=${encodeURIComponent(debounced)}` : null,
    fetcher
  );

  const results = useMemo(() => (data?.results ?? []) as Array<{ symbol: string; name: string; exchange: string }>, [data]);

  return (
    <div className="relative">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="input"
        placeholder="Search stocks, e.g. TCS, INFY, HDFCBANK"
      />
      {debounced && (
        <div className="absolute mt-2 w-full max-h-80 overflow-auto rounded-xl border border-neutral-800 bg-neutral-950/90 backdrop-blur">
          {isLoading && <div className="p-3 text-sm text-neutral-400">Searching…</div>}
          {!isLoading && results.length === 0 && (
            <div className="p-3 text-sm text-neutral-400">No results</div>
          )}
          <ul className="divide-y divide-neutral-900">
            {results.map((r) => (
              <li key={`${r.exchange}:${r.symbol}`} className="hover:bg-neutral-900">
                <Link
                  href={`/s/${r.symbol}`}
                  className="block px-3 py-2"
                  prefetch={false}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium">{r.symbol}</div>
                      <div className="text-xs text-neutral-400">{r.name}</div>
                    </div>
                    <div className="text-xs text-neutral-400">{r.exchange}</div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}