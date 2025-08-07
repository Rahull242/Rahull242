import axios from "axios";

export async function searchScreener(q: string) {
  const url = `https://www.screener.in/api/company/search/?q=${encodeURIComponent(q)}`;
  const { data } = await axios.get(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  return (data as any[]).map((d) => ({ symbol: (d.ticker || d.name).toUpperCase(), name: d.name as string }));
}
