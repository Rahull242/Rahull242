import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const items = await prisma.portfolioItem.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { symbol, qty, avgPrice } = body ?? {};
  if (!symbol || !qty) return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  const item = await prisma.portfolioItem.create({ data: { symbol: symbol.toUpperCase(), qty: Number(qty), avgPrice: Number(avgPrice ?? 0) } });
  return NextResponse.json({ item });
}

export async function DELETE(req: NextRequest) {
  const symbol = req.nextUrl.searchParams.get("symbol");
  if (!symbol) return NextResponse.json({ error: "Missing symbol" }, { status: 400 });
  await prisma.portfolioItem.deleteMany({ where: { symbol: symbol.toUpperCase() } });
  return NextResponse.json({ ok: true });
}