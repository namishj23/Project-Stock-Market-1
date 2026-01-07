import { Direction } from "@prisma/client";

export const DAILY_PRIZE_AMOUNT = 300;
export const MIN_JUSTIFICATION_WORDS = 50;
export const WIN_THRESHOLD_PCT = 0.5;

export function computeMovePct(open: number, close: number): number {
  return ((close - open) / open) * 100;
}

export function isPredictionWin(
  direction: Direction,
  movePct: number
): boolean {
  if (direction === "UP") {
    return movePct >= WIN_THRESHOLD_PCT;
  }
  return movePct <= -WIN_THRESHOLD_PCT;
}



