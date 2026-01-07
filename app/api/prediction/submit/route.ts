import { NextResponse } from "next/server";
import { getAuthenticatedUser, handleApiError, unauthorizedResponse } from "@/lib/utils/api";
import { prisma } from "@/lib/prisma";
import { getISTDateOnly, isWithinSubmissionWindow } from "@/lib/time";
import { DAILY_PRIZE_AMOUNT, MIN_JUSTIFICATION_WORDS } from "@/lib/contest";
import { z } from "zod";

const bodySchema = z.object({
  stockId: z.number(),
  direction: z.enum(["UP", "DOWN"]),
  justification: z.string().min(1),
});

export async function POST(req: Request) {
  try {
    const { user } = await getAuthenticatedUser();
    
    if (!user) {
      return unauthorizedResponse();
    }

    if (!user.is18PlusConfirmed) {
      return NextResponse.json(
        { error: "You must confirm you are 18+ to participate." },
        { status: 403 }
      );
    }

    if (!isWithinSubmissionWindow()) {
      return NextResponse.json(
        { error: "Submission window is closed. It opens from 9:00-9:30 AM IST." },
        { status: 400 }
      );
    }

    const json = await req.json();
    const parsed = bodySchema.safeParse({
      ...json,
      stockId: Number(json.stockId),
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { stockId, direction, justification } = parsed.data;
    const wordCount = justification.trim().split(/\s+/).filter(Boolean).length;
    
    if (wordCount < MIN_JUSTIFICATION_WORDS) {
      return NextResponse.json(
        {
          error: `Justification must be at least ${MIN_JUSTIFICATION_WORDS} words. Current: ${wordCount}`,
        },
        { status: 400 }
      );
    }

    const stock = await prisma.stock.findUnique({
      where: { id: stockId },
    });

    if (!stock || !stock.isActive) {
      return NextResponse.json({ error: "Invalid or inactive stock" }, { status: 400 });
    }

    const today = getISTDateOnly();

    // Check if user already submitted today
    const existing = await prisma.dailyPrediction.findUnique({
      where: {
        userId_date: {
          userId: user.id,
          date: today,
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "You have already submitted a prediction for today." },
        { status: 400 }
      );
    }

    // Create prediction
    const prediction = await prisma.dailyPrediction.create({
      data: {
        userId: user.id,
        stockId,
        date: today,
        direction,
        justification,
        locked: true,
      },
      include: {
        stock: {
          select: { id: true, symbol: true, name: true },
        },
      },
    });

    return NextResponse.json({
      prediction,
      message: "Prediction submitted successfully",
      dailyPrize: DAILY_PRIZE_AMOUNT,
    });
  } catch (error) {
    return handleApiError(error, "Failed to submit prediction");
  }
}
