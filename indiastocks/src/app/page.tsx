import Link from "next/link";
import Nav from "@/components/Nav";
import SearchBar from "@/components/SearchBar";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Nav />
      <section className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        <h1 className="text-3xl font-semibold tracking-tight">Welcome to IndiaStocks</h1>
        <SearchBar />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link className="border border-neutral-800 rounded-xl p-6 hover:bg-neutral-900" href="/(dashboard)/portfolio">Portfolio</Link>
          <Link className="border border-neutral-800 rounded-xl p-6 hover:bg-neutral-900" href="/(dashboard)/watchlist">Watchlist</Link>
        </div>
      </section>
    </main>
  );
}
