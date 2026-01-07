import type { EODPrice } from "@prisma/client";
import { Direction } from "@prisma/client";

type IndicatorInputs = {
  prices: EODPrice[];
};

export type AIRuleResult = {
  direction: Direction;
  confidence: number;
  reason: string;
  rsi?: number;
  ema?: number;
  vwap?: number;
  volume?: bigint;
};

function computeRSI(prices: EODPrice[], period = 14): number | undefined {
  if (prices.length < period + 1) return undefined;
  const closes = prices.map((p) => p.close);
  let gains = 0;
  let losses = 0;
  for (let i = 1; i <= period; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff >= 0) gains += diff;
    else losses -= diff;
  }
  if (losses === 0) return 100;
  const rs = gains / losses;
  return 100 - 100 / (1 + rs);
}

function computeEMA(prices: EODPrice[], period = 20): number | undefined {
  if (prices.length < period) return undefined;
  const closes = prices.map((p) => p.close);
  const k = 2 / (period + 1);
  let ema = closes[0];
  for (let i = 1; i < closes.length; i++) {
    ema = closes[i] * k + ema * (1 - k);
  }
  return ema;
}

function computeVWAP(prices: EODPrice[]): number | undefined {
  if (!prices.length) return undefined;
  const last = prices[prices.length - 1];
  if (!last.volume) return undefined;
  const typicalPrice = (last.high + last.low + last.close) / 3;
  return typicalPrice;
}

function computeVolumeZ(prices: EODPrice[]): number | undefined {
  const vols = prices.map((p) => Number(p.volume ?? 0));
  if (!vols.length) return undefined;
  const mean = vols.reduce((a, b) => a + b, 0) / vols.length;
  const variance =
    vols.reduce((acc, v) => acc + (v - mean) * (v - mean), 0) / vols.length;
  const std = Math.sqrt(variance);
  if (std === 0) return 0;
  const latest = vols[vols.length - 1];
  return (latest - mean) / std;
}

export function runAIRules(input: IndicatorInputs): AIRuleResult | null {
  const { prices } = input;
  if (prices.length < 5) return null;

  const rsi = computeRSI(prices);
  const ema = computeEMA(prices);
  const vwap = computeVWAP(prices);
  const volumeZ = computeVolumeZ(prices);

  const latest = prices[prices.length - 1];
  let score = 0;
  const reasons: string[] = [];

  if (rsi !== undefined) {
    if (rsi < 30) {
      score += 0.3;
      reasons.push("RSI indicates oversold conditions (bullish).");
    } else if (rsi > 70) {
      score -= 0.3;
      reasons.push("RSI indicates overbought conditions (bearish).");
    }
  }

  if (ema !== undefined) {
    if (latest.close > ema) {
      score += 0.2;
      reasons.push("Price is above EMA (uptrend bias).");
    } else {
      score -= 0.2;
      reasons.push("Price is below EMA (downtrend bias).");
    }
  }

  if (vwap !== undefined) {
    if (latest.close > vwap) {
      score += 0.1;
      reasons.push("Price is above VWAP (buying pressure).");
    } else {
      score -= 0.1;
      reasons.push("Price is below VWAP (selling pressure).");
    }
  }

  if (volumeZ !== undefined) {
    if (volumeZ > 1) {
      score += 0.1;
      reasons.push("Volume is significantly above average (strong interest).");
    } else if (volumeZ < -1) {
      score -= 0.1;
      reasons.push("Volume is below average (weak participation).");
    }
  }

  const direction = score >= 0 ? Direction.UP : Direction.DOWN;
  const confidence = Math.max(0.1, Math.min(Math.abs(score), 0.9));

  return {
    direction,
    confidence,
    reason: reasons.join(" "),
    rsi,
    ema,
    vwap,
    volume: latest.volume ?? null
  };
}



