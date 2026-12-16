const relativeTimeFormat = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });

export function formatRelativeTime(iso: string, now: Date = new Date()): string {
  const timestamp = new Date(iso).getTime();
  const currentTimestamp = now.getTime();

  if (Number.isNaN(timestamp) || Number.isNaN(currentTimestamp)) {
    throw new RangeError("La date ISO et la date de référence doivent être valides.");
  }

  const seconds = Math.round((timestamp - currentTimestamp) / 1000);
  const absoluteSeconds = Math.abs(seconds);

  if (absoluteSeconds < 60) {
    return relativeTimeFormat.format(seconds, "second");
  }
  if (absoluteSeconds < 60 * 60) {
    return relativeTimeFormat.format(Math.round(seconds / 60), "minute");
  }
  if (absoluteSeconds < 24 * 60 * 60) {
    return relativeTimeFormat.format(Math.round(seconds / (60 * 60)), "hour");
  }
  if (absoluteSeconds < 7 * 24 * 60 * 60) {
    return relativeTimeFormat.format(Math.round(seconds / (24 * 60 * 60)), "day");
  }
  if (absoluteSeconds < 30 * 24 * 60 * 60) {
    return relativeTimeFormat.format(Math.round(seconds / (7 * 24 * 60 * 60)), "week");
  }
  if (absoluteSeconds < 365 * 24 * 60 * 60) {
    return relativeTimeFormat.format(Math.round(seconds / (30 * 24 * 60 * 60)), "month");
  }
  return relativeTimeFormat.format(Math.round(seconds / (365 * 24 * 60 * 60)), "year");
}
