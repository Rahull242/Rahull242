export type Exchange = "NSE" | "BSE";

export function nseQuoteUrl(symbol: string) {
  const s = encodeURIComponent(symbol.toUpperCase());
  return `https://www.nseindia.com/get-quotes/equity?symbol=${s}`;
}

export function bseQuoteUrl(scripCodeOrName: string) {
  const s = encodeURIComponent(scripCodeOrName);
  return `https://www.bseindia.com/stock-share-price/stockreach_companystrength.aspx?scripcode=${s}`;
}

export function screenerCompanyUrl(symbolOrSlug: string) {
  const s = encodeURIComponent(symbolOrSlug.toLowerCase());
  return `https://www.screener.in/company/${s}/`; // supports symbols and slugs
}

export const SEARCH_SOURCES: Array<{ exchange: Exchange; host: string }> = [
  { exchange: "NSE", host: "www.nseindia.com" },
  { exchange: "BSE", host: "www.bseindia.com" },
];