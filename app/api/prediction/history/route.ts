import { NextResponse } from "next/server";
import { getAuthenticatedUser, handleApiError, unauthorizedResponse } from "@/lib/utils/api";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const { user } = await getAuthenticatedUser();
    
    if (!user) {
      return unauthorizedResponse();
    }

    const predictions = await prisma.dailyPrediction.findMany({
      where: { userId: user.id },
      orderBy: { date: "desc" },
      include: {
        stock: {
          select: { symbol: true, name: true },
        },
      },
    });

    const history = predictions.map((p) => ({
      id: p.id,
      date: p.date.toISOString(),
      stock: { symbol: p.stock.symbol, name: p.stock.name },
      direction: p.direction,
      justification: p.justification,
      isWin: p.isWin,
      priceMovePct: p.priceMovePct,
    }));

    return NextResponse.json({ predictions: history });
  } catch (error) {
    return handleApiError(error, "Failed to fetch prediction history");
  }
}
