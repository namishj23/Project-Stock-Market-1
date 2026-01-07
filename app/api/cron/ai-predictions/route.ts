import { NextResponse } from "next/server";
import { subDays } from "date-fns";
import { prisma } from "@/lib/prisma";
import { runAIRules } from "@/lib/aiEngine";
import { getISTDateOnly } from "@/lib/time";

function authorizeCron(req: Request): boolean {
  const authHeader = req.headers.get("x-cron-secret");
  const url = new URL(req.url);
  const token =
    req.headers.get("authorization")?.replace("Bearer ", "") ??
    url.searchParams.get("token");
  const secret = process.env.CRON_SECRET;
  return !!secret && (authHeader === secret || token === secret);
}

export async function POST(req: Request) {
  if (!authorizeCron(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const nowIST = getISTDateOnly();
  const contestDate = nowIST; // you can accept an override in body if needed
  const fromDate = subDays(contestDate, 40); // grab up to last 40 calendar days

  const stocks = await prisma.stock.findMany({
    where: { isActive: true },
    select: { id: true, symbol: true }
  });

  let created = 0;
  let skipped = 0;

  for (const stock of stocks) {
    const existing = await prisma.aIPrediction.findUnique({
      where: {
        stockId_date: {
          stockId: stock.id,
          date: contestDate
        }
      }
    });
    if (existing) {
      skipped += 1;
      continue;
    }

    const prices = await prisma.eODPrice.findMany({
      where: {
        stockId: stock.id,
        date: {
          gte: fromDate,
          lt: contestDate
        }
      },
      orderBy: { date: "asc" }
    });

    if (prices.length < 30) {
      skipped += 1;
      continue;
    }

    const last30 = prices.slice(-30);
    const ai = runAIRules({ prices: last30 });
    if (!ai) {
      skipped += 1;
      continue;
    }

    await prisma.aIPrediction.create({
      data: {
        stockId: stock.id,
        date: contestDate,
        direction: ai.direction,
        confidence: ai.confidence,
        reason: ai.reason,
        rsi: ai.rsi,
        ema: ai.ema,
        vwap: ai.vwap,
        volume: ai.volume ?? null
      }
    });
    created += 1;
  }

  return NextResponse.json({
    contestDate,
    created,
    skipped,
    totalStocks: stocks.length
  });
}



