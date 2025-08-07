import Link from "next/link";

export default function Nav() {
  return (
    <header className="border-b border-neutral-800 sticky top-0 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/60 z-50">
      <nav className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight">IndiaStocks</Link>
        <div className="flex items-center gap-4 text-sm text-neutral-300">
          <Link href="/(dashboard)/portfolio" className="hover:text-white">Portfolio</Link>
          <Link href="/(dashboard)/watchlist" className="hover:text-white">Watchlist</Link>
        </div>
      </nav>
    </header>
  );
}
