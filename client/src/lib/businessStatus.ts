/** Cerrajeros, capítulo uno — restaurant-time status uses Madrid time and confirmed service data only. */
import { nationalHolidays2026, regularServiceHours, specialServiceHours, type ServiceSlot } from "@/data/menu";

const madridParts = (date: Date) => {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", weekday: "short", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(date);
  const pick = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const weekday = ({ Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 } as Record<string, number>)[pick("weekday")] ?? 0;
  return { weekday, key: `${pick("year")}-${pick("month")}-${pick("day")}`, minutes: Number(pick("hour")) * 60 + Number(pick("minute")) };
};

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const matchesSlot = (minutes: number, slots: ServiceSlot[]) => slots.some(({ open, close }) => {
  const start = toMinutes(open);
  const end = toMinutes(close);
  return end > start ? minutes >= start && minutes < end : minutes >= start;
});

const previousDayMatches = (minutes: number, previousSlots: ServiceSlot[]) => previousSlots.some(({ open, close }) => {
  const start = toMinutes(open);
  const end = toMinutes(close);
  return end <= start && minutes < end;
});

export function getBusinessStatus(date = new Date()) {
  const { weekday, key, minutes } = madridParts(date);
  const special = specialServiceHours[key];
  const nationalHoliday = nationalHolidays2026[key];
  const requiresSpecialConfirmation = Boolean(nationalHoliday && !special);
  const todaySlots = special ? special.slots : requiresSpecialConfirmation ? [] : regularServiceHours[weekday] ?? [];
  const previousWeekday = weekday === 0 ? 6 : weekday - 1;
  const previousSlots = regularServiceHours[previousWeekday] ?? [];
  const open = !requiresSpecialConfirmation && (matchesSlot(minutes, todaySlots) || (!special && previousDayMatches(minutes, previousSlots)));
  return { open, special, nationalHoliday, requiresSpecialConfirmation, dateKey: key };
}

export function getLiveStatusLabel(date = new Date(), language: "es" | "en" = "es") {
  const { weekday, key, minutes } = madridParts(date);
  const status = getBusinessStatus(date);
  const special = specialServiceHours[key];
  const todaySlots = special ? special.slots : status.requiresSpecialConfirmation ? [] : regularServiceHours[weekday] ?? [];
  const current = todaySlots.find((slot) => {
    const start = toMinutes(slot.open);
    const end = toMinutes(slot.close);
    return end > start ? minutes >= start && minutes < end : minutes >= start;
  });
  const previousWeekday = weekday === 0 ? 6 : weekday - 1;
  const previous = (regularServiceHours[previousWeekday] ?? []).find((slot) => toMinutes(slot.close) <= toMinutes(slot.open) && minutes < toMinutes(slot.close));
  const activeSlot = current ?? previous;
  if (status.open && activeSlot) return language === "en" ? `Open now · until ${activeSlot.close}` : `Abierto ahora · hasta las ${activeSlot.close}`;
  const next = todaySlots.find((slot) => toMinutes(slot.open) > minutes);
  if (next) return language === "en" ? `Opens today at ${next.open}` : `Abre hoy a las ${next.open}`;
  return language === "en" ? "Closed now" : "Cerrado ahora";
}

const weekdayForDateKey = (dateKey: string) => new Date(`${dateKey}T12:00:00Z`).getUTCDay();

export function getReservationAvailability(dateKey: string) {
  const special = specialServiceHours[dateKey];
  const nationalHoliday = nationalHolidays2026[dateKey];
  const weekday = weekdayForDateKey(dateKey);
  if (nationalHoliday && !special) return { slots: [] as ServiceSlot[], reason: `Horario especial pendiente de confirmar: ${nationalHoliday}`, nationalHoliday };
  const slots = special ? special.slots : regularServiceHours[weekday] ?? [];
  return { slots, reason: slots.length ? undefined : "El restaurante permanece cerrado este día.", nationalHoliday, special };
}

export function reservationTimesForDate(dateKey: string) {
  const { slots, ...availability } = getReservationAvailability(dateKey);
  const times = slots.flatMap(({ open, close }) => {
    const start = toMinutes(open);
    const end = toMinutes(close);
    const sameDayEnd = end > start ? end : 24 * 60;
    const values: string[] = [];
    for (let current = start; current < sameDayEnd; current += 30) values.push(`${String(Math.floor(current / 60)).padStart(2, "0")}:${String(current % 60).padStart(2, "0")}`);
    return values;
  });
  return { times, ...availability };
}

export function getHolidayBanner(date = new Date()) {
  const { key } = madridParts(date);
  const status = getBusinessStatus(date);
  if (status.special) return { kind: "special" as const, title: status.special.label, detail: status.special.note ?? "Horario especial confirmado por el restaurante." };
  if (status.nationalHoliday) return { kind: "today" as const, title: status.nationalHoliday, detail: "Hoy es festivo nacional; consulta el horario especial antes de desplazarte." };
  const todayUtc = Date.parse(`${key}T00:00:00Z`);
  const upcoming = Object.entries(nationalHolidays2026)
    .map(([dateKey, label]) => ({ dateKey, label, days: Math.round((Date.parse(`${dateKey}T00:00:00Z`) - todayUtc) / 86_400_000) }))
    .find((holiday) => holiday.days > 0 && holiday.days <= 7);
  return upcoming ? { kind: "upcoming" as const, title: upcoming.label, detail: `Se celebra dentro de ${upcoming.days} ${upcoming.days === 1 ? "día" : "días"}; el horario especial se publicará aquí cuando el restaurante lo confirme.` } : null;
}
