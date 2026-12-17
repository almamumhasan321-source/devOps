// A shift is { person, start, end } where start and end are ISO date-times.

export function hoursWorked(shifts, person) {
  return shifts
    .filter((s) => s.person === person)
    .reduce((sum, s) => sum + (new Date(s.end) - new Date(s.start)) / 3_600_000, 0);
}

export function findClashes(shifts) {
  const clashes = [];
  for (let i = 0; i < shifts.length; i++) {
    for (let j = i + 1; j < shifts.length; j++) {
      const a = shifts[i];
      const b = shifts[j];
      const overlap = new Date(a.start) < new Date(b.end) && new Date(b.start) < new Date(a.end);
      if (a.person === b.person && overlap) clashes.push([i, j]);
    }
  }
  return clashes;
}
