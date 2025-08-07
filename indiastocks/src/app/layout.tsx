export const metadata = { title: "IndiaStocks", description: "All-in-one India markets dashboard" };
import "@/styles/globals.css";
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 text-neutral-100">{children}</body>
    </html>
  );
}
