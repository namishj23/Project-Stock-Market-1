import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleApiError } from "@/lib/utils/api";

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      where: {
        totalPredictions: { gt: 0 },
      },
      orderBy: [
        { totalWins: "desc" },
        { correctPredictions: "desc" },
      ],
      take: 100,
      select: {
        id: true,
        email: true,
        name: true,
        totalWins: true,
        totalPredictions: true,
        correctPredictions: true,
      },
    });

    const leaderboard = users.map((user, index) => {
      const accuracy =
        user.totalPredictions > 0
          ? (user.correctPredictions / user.totalPredictions) * 100
          : 0;

      return {
        rank: index + 1,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        totalWins: user.totalWins,
        totalPredictions: user.totalPredictions,
        accuracy,
      };
    });

    return NextResponse.json({ leaderboard });
  } catch (error) {
    return handleApiError(error, "Failed to fetch leaderboard");
  }
}
