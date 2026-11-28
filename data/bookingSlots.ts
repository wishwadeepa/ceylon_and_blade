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

const BASE_SLOTS: Array<{ time: string; period: TimeSlot['period'] }> = [
  { time: '09:30', period: 'Morning' },
  { time: '10:30', period: 'Morning' },
  { time: '11:30', period: 'Morning' },
  { time: '13:00', period: 'Afternoon' },
  { time: '14:15', period: 'Afternoon' },
  { time: '15:30', period: 'Afternoon' },
  { time: '16:45', period: 'Afternoon' },
  { time: '18:00', period: 'Evening' },
  { time: '19:00', period: 'Evening' },
];

export function getSampleTimeSlots(isoDate: string, barberId: string): TimeSlot[] {
  if (!isoDate) return [];
  const parsed = new Date(`${isoDate}T12:00:00`);
  const dayOfWeek = parsed.getDay();

  // Sunday shorter hours (10:00 - 17:00)
  const filteredSlots =
    dayOfWeek === 0
      ? BASE_SLOTS.filter((slot) => slot.time >= '10:30' && slot.time <= '16:45')
      : BASE_SLOTS;

  // Deterministic pseudo-availability so UI feels realistic and consistent
  const seed = isoDate.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) + barberId.length;

  return filteredSlots.map((slot, index) => ({
    ...slot,
    available: (seed + index * 3) % 5 !== 0,
  }));
}
