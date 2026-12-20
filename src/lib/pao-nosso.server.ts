import { createServerFn } from "@tanstack/react-start";

function getBookDay(now: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const value = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  const year = value("year");
  const month = value("month");
  const day = value("day");
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const starts = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  if (leap && month === 2 && day === 29) return 59;
  const ordinal = starts[month - 1] + day - (leap && month > 2 ? 1 : 0);
  return Math.min(365, Math.max(1, ordinal));
}

export const getTodayPaoNosso = createServerFn({ method: "GET" })
  .inputValidator((input: { timeZone: string }) => input)
  .handler(async ({ data }) => {
    let timeZone = "America/Sao_Paulo";
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: data.timeZone });
      timeZone = data.timeZone;
    } catch {
      // Usa o fuso padrão do Brasil quando o navegador não informa um fuso válido.
    }
    const { dailyMeditations } = await import("@/lib/pao-nosso-content");
    const day = getBookDay(new Date(), timeZone);
    return dailyMeditations[day - 1] ?? null;
  });
