/** Shared booking helpers used by the page, the client flow and the API. */

export type BookingNow = {
  /** Current date in Asia/Karachi as YYYY-MM-DD. */
  date: string;
  /** Minutes elapsed since midnight in Asia/Karachi. */
  minutes: number;
};

/** Consultation slots offered between 12:00 PM and 9:00 PM (Pakistan time). */
export const consultationSlots = [
  "12:00 PM",
  "01:30 PM",
  "03:00 PM",
  "04:30 PM",
  "06:00 PM",
  "07:30 PM",
  "09:00 PM",
] as const;

const pad = (value: number) => String(value).padStart(2, "0");

/* The team works in Pakistan time, so "today" and slot availability must be
   calculated in that zone instead of the visitor's browser timezone. */
export function karachiNow(): BookingNow {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Karachi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  return {
    date: `${get("year")}-${pad(get("month"))}-${pad(get("day"))}`,
    minutes: get("hour") * 60 + get("minute"),
  };
}

export function isoDate(year: number, month: number, day: number) {
  return `${year}-${pad(month + 1)}-${pad(day)}`;
}

export function slotMinutes(slot: string) {
  const [clock, period] = slot.split(" ");
  const [hour, minute] = clock.split(":").map(Number);
  return (hour % 12 + (period === "PM" ? 12 : 0)) * 60 + minute;
}

export function prettyDate(value: string | null) {
  if (!value) return "—";
  return new Date(`${value}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}