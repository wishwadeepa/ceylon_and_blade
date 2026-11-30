import { barbersData } from './barbers';
import type { BarberProfile, TimeSlot } from './types';

export interface DateOption {
  isoDate: string;
  weekdayShort: string;
  dayNumber: string;
  monthShort: string;
  fullLabel: string;
  dayOfWeek: number;
  isClosedDay: boolean;
  hasBarberAvailability: boolean;
}

interface MinuteRange {
  start: number;
  end: number;
}

const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function minutesToTimeString(totalMinutes: number): string {
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export function timeStringToMinutes(time: string): number {
  const [hStr, mStr] = time.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

export function formatTimeRangeEnd(startTime: string, durationMinutes: number): string {
  if (!startTime) return '';
  const startMin = timeStringToMinutes(startTime);
  return minutesToTimeString(startMin + Math.max(durationMinutes, 0));
}

function getPeriodFromMinutes(minutes: number): TimeSlot['period'] {
  if (minutes < 12 * 60) return 'Morning';
  if (minutes < 17 * 60) return 'Afternoon';
  return 'Evening';
}

function getStudioHours(dayOfWeek: number): MinuteRange | null {
  if (dayOfWeek === 1) return null; // Mondays closed
  if (dayOfWeek === 0) return { start: 10 * 60, end: 17 * 60 }; // Sun: 10:00 - 17:00
  if (dayOfWeek === 6) return { start: 9 * 60, end: 20 * 60 }; // Sat: 09:00 - 20:00
  return { start: 9 * 60 + 30, end: 20 * 60 }; // Tue-Fri: 09:30 - 20:00
}

/**
 * Realistic booked chair blocks creating a mix of shorter gaps (30-60 min)
 * and wider unbroken windows (90-150 min) so changing session duration
 * dynamically determines which start times can fit the entire visit.
 */
const BOOKED_TEMPLATES_WEEKDAY: MinuteRange[][] = [
  [
    { start: 10 * 60 + 30, end: 11 * 60 + 30 }, // 09:30-10:30 open (60m)
    { start: 13 * 60 + 30, end: 14 * 60 + 30 }, // 11:30-13:30 open (120m)
    { start: 16 * 60 + 30, end: 17 * 60 + 30 }, // 14:30-16:30 open (120m)
    { start: 18 * 60 + 30, end: 19 * 60 }, // 17:30-18:30 open (60m), 19:00-20:00 open (60m)
  ],
  [
    { start: 10 * 60, end: 11 * 60 }, // 09:30-10:00 open (30m)
    { start: 13 * 60, end: 14 * 60 }, // 11:00-13:00 open (120m)
    { start: 16 * 60 + 30, end: 17 * 60 + 30 }, // 14:00-16:30 open (150m)
    { start: 18 * 60 + 30, end: 19 * 60 }, // 17:30-18:30 open (60m), 19:00-20:00 open (60m)
  ],
  [
    { start: 11 * 60, end: 12 * 60 }, // 09:30-11:00 open (90m)
    { start: 13 * 60, end: 14 * 60 }, // 12:00-13:00 open (60m)
    { start: 16 * 60, end: 17 * 60 }, // 14:00-16:00 open (120m)
    { start: 18 * 60, end: 19 * 60 + 30 }, // 17:00-18:00 open (60m), 19:30-20:00 open (30m)
  ],
  [
    { start: 9 * 60 + 30, end: 10 * 60 + 30 }, // morning booked (Sat 09:00-09:30 open 30m)
    { start: 12 * 60, end: 13 * 60 + 30 }, // 10:30-12:00 open (90m)
    { start: 15 * 60, end: 16 * 60 }, // 13:30-15:00 open (90m)
    { start: 17 * 60 + 30, end: 18 * 60 + 30 }, // 16:00-17:30 open (90m), 18:30-20:00 open (90m)
  ],
];

const BOOKED_TEMPLATES_SUNDAY: MinuteRange[][] = [
  [
    { start: 11 * 60, end: 12 * 60 }, // 10:00-11:00 open (60m)
    { start: 14 * 60, end: 15 * 60 }, // 12:00-14:00 open (120m)
    { start: 16 * 60, end: 16 * 60 + 30 }, // 15:00-16:00 open (60m), 16:30-17:00 open (30m)
  ],
  [
    { start: 10 * 60 + 30, end: 11 * 60 + 30 }, // 10:00-10:30 open (30m)
    { start: 13 * 60 + 30, end: 14 * 60 + 30 }, // 11:30-13:30 open (120m)
    { start: 16 * 60, end: 17 * 60 }, // 14:30-16:00 open (90m)
  ],
  [
    { start: 11 * 60 + 30, end: 12 * 60 + 30 }, // 10:00-11:30 open (90m)
    { start: 13 * 60 + 30, end: 14 * 60 }, // 12:30-13:30 open (60m)
    { start: 15 * 60 + 30, end: 16 * 60 }, // 14:00-15:30 open (90m), 16:00-17:00 open (60m)
  ],
];

function getBarberFreeWindows(
  isoDate: string,
  dayOfWeek: number,
  barberId: string,
  hours: MinuteRange
): MinuteRange[] {
  const templates = dayOfWeek === 0 ? BOOKED_TEMPLATES_SUNDAY : BOOKED_TEMPLATES_WEEKDAY;
  const dateSeed = isoDate.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const barberSeed = barberId.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const booked = templates[(dateSeed + barberSeed) % templates.length]
    .map((b) => ({
      start: Math.max(hours.start, b.start),
      end: Math.min(hours.end, b.end),
    }))
    .filter((b) => b.end > b.start)
    .sort((a, b) => a.start - b.start);

  const free: MinuteRange[] = [];
  let cursor = hours.start;

  for (const block of booked) {
    if (block.start > cursor) {
      free.push({ start: cursor, end: block.start });
    }
    cursor = Math.max(cursor, block.end);
  }
  if (cursor < hours.end) {
    free.push({ start: cursor, end: hours.end });
  }

  return free;
}

export function getUpcomingDateOptions(
  selectedBarber: BarberProfile | null,
  daysCount = 14
): DateOption[] {
  const today = new Date();
  const options: DateOption[] = [];

  for (let i = 0; i < daysCount; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);

    const dayOfWeek = date.getDay();
    const isClosedDay = dayOfWeek === 1; // Mondays closed
    const hasBarberAvailability = selectedBarber
      ? selectedBarber.workingDays.includes(dayOfWeek)
      : !isClosedDay;

    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');

    options.push({
      isoDate: `${yyyy}-${mm}-${dd}`,
      weekdayShort: i === 0 ? 'Today' : WEEKDAY_SHORT[dayOfWeek],
      dayNumber: String(date.getDate()).padStart(2, '0'),
      monthShort: MONTH_SHORT[date.getMonth()],
      fullLabel: `${WEEKDAY_SHORT[dayOfWeek]}, ${date.getDate()} ${MONTH_SHORT[date.getMonth()]} ${yyyy}`,
      dayOfWeek,
      isClosedDay,
      hasBarberAvailability,
    });
  }

  return options;
}

/**
 * Computes candidate 30-minute start times for a given date, barber selection,
 * and total session duration (minutes). Only returns start times where a continuous
 * unbroken window of at least `requiredDurationMinutes` exists before the next
 * booking or studio closing time.
 */
export function getSampleTimeSlots(
  isoDate: string,
  barberId: string,
  requiredDurationMinutes = 30
): TimeSlot[] {
  if (!isoDate) return [];

  const parsed = new Date(`${isoDate}T12:00:00`);
  const dayOfWeek = parsed.getDay();
  const hours = getStudioHours(dayOfWeek);
  if (!hours) return [];

  const duration = Math.max(requiredDurationMinutes, 20);

  const activeBarbers =
    barberId === 'any'
      ? barbersData.filter((b) => b.workingDays.includes(dayOfWeek))
      : barbersData.filter((b) => b.id === barberId && b.workingDays.includes(dayOfWeek));

  if (activeBarbers.length === 0) return [];

  const barberWindowSets = activeBarbers.map((barber) =>
    getBarberFreeWindows(isoDate, dayOfWeek, barber.id, hours)
  );

  const slots: TimeSlot[] = [];

  for (let startMin = hours.start; startMin + duration <= hours.end; startMin += 30) {
    let maxFreeMinutes = 0;

    for (const windows of barberWindowSets) {
      for (const win of windows) {
        if (startMin >= win.start && startMin + duration <= win.end) {
          const remainingInWindow = win.end - startMin;
          if (remainingInWindow > maxFreeMinutes) {
            maxFreeMinutes = remainingInWindow;
          }
        }
      }
    }

    if (maxFreeMinutes >= duration) {
      slots.push({
        time: minutesToTimeString(startMin),
        endTime: minutesToTimeString(startMin + duration),
        availableWindowMinutes: maxFreeMinutes,
        period: getPeriodFromMinutes(startMin),
        available: true,
      });
    }
  }

  return slots;
}
