import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleApiError } from "@/lib/utils/api";

export async function GET() {
  try {
    const stocks = await prisma.stock.findMany({
      where: { isActive: true },
      orderBy: { symbol: "asc" },
      select: { id: true, symbol: true, name: true },
    });
    
    return NextResponse.json({ stocks });
  } catch (error) {
    return handleApiError(error, "Failed to fetch stocks");
  }
}
