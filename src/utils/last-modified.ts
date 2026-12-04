const TIME_ZONE = 'America/Winnipeg'; // build servers run in UTC; this keeps the date your local day

/** DD MONTH, YYYY Pass timeZone 'UTC' for date-only values written by hand (they parse as UTC midnight). */
export function formatDate(date: Date, timeZone: string = TIME_ZONE): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', { day: 'numeric', month: 'long', year: 'numeric', timeZone })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return `${parts.day} ${parts.month}, ${parts.year}`;
}

/** YYYY-MM-DD for <time datetime> and JSON-LD */
export function isoDate(date: Date, timeZone: string = TIME_ZONE): string {
  return new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone,
  }).format(date);
}
