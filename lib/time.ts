import { utcToZonedTime } from "date-fns-tz";

const IST_TIMEZONE = "Asia/Kolkata";

export function nowInIST(): Date {
  return utcToZonedTime(new Date(), IST_TIMEZONE);
}

export function getISTDateOnly(d: Date = nowInIST()): Date {
  const ist = utcToZonedTime(d, IST_TIMEZONE);
  return new Date(ist.getFullYear(), ist.getMonth(), ist.getDate());
}

export function isWithinSubmissionWindow(date: Date = nowInIST()): boolean {
  const ist = utcToZonedTime(date, IST_TIMEZONE);
  const start = new Date(
    ist.getFullYear(),
    ist.getMonth(),
    ist.getDate(),
    9,
    0,
    0
  );
  const end = new Date(
    ist.getFullYear(),
    ist.getMonth(),
    ist.getDate(),
    9,
    30,
    0
  );
  return ist >= start && ist <= end;
}



