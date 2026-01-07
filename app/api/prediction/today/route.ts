import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/utils/api";
import { prisma } from "@/lib/prisma";
import { getISTDateOnly, isWithinSubmissionWindow } from "@/lib/time";

export async function GET() {
  try {
    const { user } = await getAuthenticatedUser();
    
    if (!user) {
      return NextResponse.json({ prediction: null, isWindowOpen: false });
    }

    const today = getISTDateOnly();
    
    const prediction = await prisma.dailyPrediction.findUnique({
      where: {
        userId_date: {
          userId: user.id,
          date: today,
        },
      },
      include: {
        stock: {
          select: { id: true, symbol: true, name: true },
        },
      },
    });

    return NextResponse.json({
      prediction,
      isWindowOpen: isWithinSubmissionWindow(),
    });
  } catch (error) {
    console.error("Error fetching today's prediction:", error);
    return NextResponse.json(
      { prediction: null, isWindowOpen: false, error: "Failed to fetch prediction" },
      { status: 500 }
    );
  }
}
