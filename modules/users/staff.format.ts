const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Karachi",
});

const dateTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Karachi",
  timeZoneName: "short",
});

export function formatStaffDate(iso: string): string {
  return dateFormatter.format(new Date(iso));
}

export function formatStaffDateTime(iso: string): string {
  return dateTimeFormatter.format(new Date(iso));
}
