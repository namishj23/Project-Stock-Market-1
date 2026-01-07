import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getISTDateOnly, subDays } from "@/lib/time";

function authorizeCron(req: Request): boolean {
  const authHeader = req.headers.get("x-cron-secret");
  const token =
    req.headers.get("authorization")?.replace("Bearer ", "") ??
    new URL(req.url).searchParams.get("token");
  const secret = process.env.CRON_SECRET;
  return !!secret && (authHeader === secret || token === secret);
}

// This is a placeholder - you'll need to integrate with an actual EOD data API
// Examples: Alpha Vantage, Twelve Data, Yahoo Finance, or NSE official APIs
async function fetchEODPriceFromAPI(
  symbol: string,
  date: Date
): Promise<{ open: number; close: number; high: number; low: number; volume: number } | null> {
  // TODO: Replace with actual API call
  // Example structure:
  // const response = await fetch(
  //   `https://api.example.com/eod?symbol=${symbol}&date=${date.toISOString().split('T')[0]}&apikey=${process.env.EOD_API_KEY}`
  // );
  // const data = await response.json();
  // return { open: data.open, close: data.close, high: data.high, low: data.low, volume: data.volume };

  // For now, return null to indicate no data available
  console.log(`[EOD] Would fetch ${symbol} for ${date.toISOString()}`);
  return null;
}

export async function POST(req: Request) {
  if (!authorizeCron(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Fetch EOD data for yesterday (or the most recent trading day)
    const todayIST = getISTDateOnly();
    const targetDate = subDays(todayIST, 1); // Yesterday

    const stocks = await prisma.stock.findMany({
      where: { isActive: true },
    });

    let fetched = 0;
    let skipped = 0;
    let errors = 0;

    for (const stock of stocks) {
      // Check if we already have data for this date
      const existing = await prisma.eODPrice.findUnique({
        where: {
          stockId_date: {
            stockId: stock.id,
            date: targetDate,
          },
        },
      });

      if (existing) {
        skipped += 1;
        continue;
      }

      // Fetch from API
      const eodData = await fetchEODPriceFromAPI(stock.symbol, targetDate);

      if (!eodData) {
        errors += 1;
        continue;
      }

      // Store in database
      await prisma.eODPrice.create({
        data: {
          stockId: stock.id,
          date: targetDate,
          open: eodData.open,
          close: eodData.close,
          high: eodData.high,
          low: eodData.low,
          volume: BigInt(eodData.volume),
        },
      });

      fetched += 1;
    }

    return NextResponse.json({
      date: targetDate.toISOString(),
      fetched,
      skipped,
      errors,
      totalStocks: stocks.length,
      message:
        errors > 0
          ? "Some stocks failed to fetch. Check EOD_API_KEY and API availability."
          : "EOD data fetched successfully",
    });
  } catch (error) {
    console.error("Error fetching EOD data:", error);
    return NextResponse.json(
      { error: "Failed to fetch EOD data", details: String(error) },
      { status: 500 }
    );
  }
}

