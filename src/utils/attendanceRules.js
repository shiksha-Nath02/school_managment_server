// =============================================================================
// TEACHER ATTENDANCE — arrival-time classification
//
// A teacher's attendance status is decided purely by CHECK-IN (arrival) time:
//   arrive <= 07:45           -> present
//   arrive 07:46 .. 08:00     -> late
//   arrive 08:01 or later     -> half_day
//
// (Half-day is NO LONGER inferred from how long the teacher stayed — only from
// how late they arrived.) Salary is still entered manually; these are just the
// attendance tags. Shared by self check-in and admin check-in so both schools
// stay consistent.
// =============================================================================

// Last minute that still counts as on time (inclusive).
const ON_TIME_END = { hour: 7, minute: 45 }; // <= 07:45  -> present
// Last minute that still counts as "late" (inclusive). After this -> half_day.
const LATE_END = { hour: 8, minute: 0 }; // 07:46..08:00 -> late; 08:01+ -> half_day

const toMinutes = (h, m) => h * 60 + m;
const ON_TIME_MAX = toMinutes(ON_TIME_END.hour, ON_TIME_END.minute);
const LATE_MAX = toMinutes(LATE_END.hour, LATE_END.minute);

// Classify a "HH:MM" / "HH:MM:SS" check-in time into present | late | half_day.
function classifyArrival(checkInTime) {
  if (!checkInTime) return 'present';
  const [h, m] = String(checkInTime).split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return 'present';
  const mins = toMinutes(h, m);
  if (mins <= ON_TIME_MAX) return 'present';
  if (mins <= LATE_MAX) return 'late';
  return 'half_day';
}

module.exports = { classifyArrival, ON_TIME_END, LATE_END };
