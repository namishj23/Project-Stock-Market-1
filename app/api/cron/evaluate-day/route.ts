import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getISTDateOnly } from "@/lib/time";
import { Direction } from "@prisma/client";

function authorizeCron(req: Request): boolean {
  const authHeader = req.headers.get("x-cron-secret");
  const token =
    req.headers.get("authorization")?.replace("Bearer ", "") ??
    new URL(req.url).searchParams.get("token");
  const secret = process.env.CRON_SECRET;
  return !!secret && (authHeader === secret || token === secret);
}

export async function POST(req: Request) {
  if (!authorizeCron(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const contestDate = getISTDateOnly();
    const winThresholdPct = 0.5;

    // Check if already evaluated
    const existingResult = await prisma.dailyResult.findUnique({
      where: { date: contestDate },
    });

    if (existingResult) {
      return NextResponse.json({
        message: "Already evaluated for this date",
        date: contestDate.toISOString(),
        hasWinner: existingResult.hasWinner,
      });
    }

    // Get all predictions for this date
    const predictions = await prisma.dailyPrediction.findMany({
      where: { date: contestDate },
      include: {
        stock: true,
        user: {
          select: { id: true, email: true, name: true },
        },
      },
    });

    if (predictions.length === 0) {
      // Create result with no winner
      await prisma.dailyResult.create({
        data: {
          date: contestDate,
          evaluatedAt: new Date(),
          hasWinner: false,
          winThresholdPct,
          prizeAmount: 300,
          notes: "No predictions submitted for this date",
        },
      });

      return NextResponse.json({
        date: contestDate.toISOString(),
        evaluated: 0,
        winners: 0,
        hasWinner: false,
      });
    }

    // Evaluate each prediction
    const evaluatedPredictions = [];
    let winnerCount = 0;

    for (const pred of predictions) {
      // Get EOD price for this stock and date
      const eodPrice = await prisma.eODPrice.findUnique({
        where: {
          stockId_date: {
            stockId: pred.stockId,
            date: contestDate,
          },
        },
      });

      if (!eodPrice) {
        // No price data available - mark as not evaluated
        continue;
      }

      const entryPrice = eodPrice.open;
      const exitPrice = eodPrice.close;
      const priceMovePct = ((exitPrice - entryPrice) / entryPrice) * 100;

      // Determine if it's a win
      let isWin = false;
      if (pred.direction === Direction.UP && priceMovePct >= winThresholdPct) {
        isWin = true;
      } else if (
        pred.direction === Direction.DOWN &&
        priceMovePct <= -winThresholdPct
      ) {
        isWin = true;
      }

      // Update prediction
      await prisma.dailyPrediction.update({
        where: { id: pred.id },
        data: {
          entryPrice,
          exitPrice,
          priceMovePct,
          isWin,
          evaluatedAt: new Date(),
        },
      });

      // Update user stats
      if (isWin) {
        await prisma.user.update({
          where: { id: pred.userId },
          data: {
            totalWins: { increment: 1 },
            totalPredictions: { increment: 1 },
            correctPredictions: { increment: 1 },
          },
        });
        winnerCount += 1;
      } else {
        await prisma.user.update({
          where: { id: pred.userId },
          data: {
            totalPredictions: { increment: 1 },
          },
        });
      }

      if (isWin) {
        evaluatedPredictions.push({
          ...pred,
          entryPrice,
          exitPrice,
          priceMovePct,
        });
      }
    }

    // Select winner: highest absolute move percentage
    let winner = null;
    if (evaluatedPredictions.length > 0) {
      evaluatedPredictions.sort((a, b) => {
        const absA = Math.abs(a.priceMovePct!);
        const absB = Math.abs(b.priceMovePct!);
        if (absB !== absA) {
          return absB - absA; // Higher absolute move wins
        }
        // Tie-breaker: earlier submission
        return (
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
      });

      winner = evaluatedPredictions[0];

      // Create reward
      await prisma.reward.create({
        data: {
          userId: winner.userId,
          amount: 300,
          type: "DAILY_WIN",
        },
      });
    }

    // Create daily result
    const dailyResult = await prisma.dailyResult.create({
      data: {
        date: contestDate,
        evaluatedAt: new Date(),
        hasWinner: winner !== null,
        winnerPredictionId: winner?.id ?? null,
        winnerUserId: winner?.userId ?? null,
        winThresholdPct,
        prizeAmount: 300,
        notes:
          winnerCount > 0
            ? `${winnerCount} winning predictions. Winner: ${winner?.user.name || winner?.user.email} with ${winner?.priceMovePct?.toFixed(2)}% move.`
            : "No winners for this date",
      },
    });

    // Link reward to daily result if winner exists
    if (winner) {
      const reward = await prisma.reward.findFirst({
        where: {
          userId: winner.userId,
          dailyResultId: null,
          type: "DAILY_WIN",
          createdAt: {
            gte: new Date(contestDate),
          },
        },
        orderBy: { createdAt: "desc" },
      });

      if (reward) {
        await prisma.reward.update({
          where: { id: reward.id },
          data: { dailyResultId: dailyResult.id },
        });
      }
    }

    return NextResponse.json({
      date: contestDate.toISOString(),
      evaluated: predictions.length,
      winners: winnerCount,
      hasWinner: winner !== null,
      winner:
        winner
          ? {
              userId: winner.userId,
              userName: winner.user.name,
              userEmail: winner.user.email,
              stockSymbol: winner.stock.symbol,
              priceMovePct: winner.priceMovePct,
            }
          : null,
    });
  } catch (error) {
    console.error("Error evaluating daily contest:", error);
    return NextResponse.json(
      { error: "Failed to evaluate contest", details: String(error) },
      { status: 500 }
    );
  }
}

