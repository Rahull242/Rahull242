import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const items = await prisma.watchItem.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { symbol } = body ?? {};
  if (!symbol) return NextResponse.json({ error: "Missing symbol" }, { status: 400 });
  const item = await prisma.watchItem.upsert({
    where: { symbol: symbol.toUpperCase() },
    update: {},
    create: { symbol: symbol.toUpperCase() },
  });
  return NextResponse.json({ item });
}

export async function DELETE(req: NextRequest) {
  const symbol = req.nextUrl.searchParams.get("symbol");
  if (!symbol) return NextResponse.json({ error: "Missing symbol" }, { status: 400 });
  await prisma.watchItem.delete({ where: { symbol: symbol.toUpperCase() } });
  return NextResponse.json({ ok: true });
}