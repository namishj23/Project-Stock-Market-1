import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleApiError } from "@/lib/utils/api";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const dateParam = searchParams.get("date");

    let targetDate: Date;
    if (dateParam) {
      targetDate = new Date(dateParam);
    } else {
      targetDate = new Date();
    }

    // Set to start of day
    targetDate.setUTCHours(0, 0, 0, 0);

    const dailyResults = await prisma.dailyResult.findMany({
      where: {
        date: {
          gte: new Date(targetDate.getTime() - 7 * 24 * 60 * 60 * 1000),
          lte: targetDate,
        },
        hasWinner: true,
      },
      include: {
        winnerUser: {
          select: {
            name: true,
            email: true,
          },
        },
        winnerPrediction: {
          include: {
            stock: {
              select: {
                symbol: true,
              },
            },
          },
        },
      },
      orderBy: {
        date: "desc",
      },
    });

    const winners = dailyResults.map((result) => ({
      date: result.date.toISOString(),
      winnerName: result.winnerUser?.name || null,
      winnerEmail: result.winnerUser?.email || "Unknown",
      stockSymbol: result.winnerPrediction?.stock.symbol || "N/A",
      direction: result.winnerPrediction?.direction || "N/A",
      priceMovePct: result.winnerPrediction?.priceMovePct || 0,
      prizeAmount: result.prizeAmount,
    }));

    return NextResponse.json({ winners });
  } catch (error) {
    return handleApiError(error, "Failed to fetch daily leaderboard");
  }
}
