export type Holiday = "christmas" | "boxing-day" | "new-year" | "lights";

/**
 * Which decoration to show on a date written as YYYY-MM-DD:
 * 25 Dec Christmas, 26-28 Dec Boxing Day, 1-3 Jan New Year, and only the lights in between and until 6 Jan.
 */
export function holidayFor(date: string): Holiday | null {
    const day = date.slice(5);
    if (day === "12-25") return "christmas";
    if (day >= "12-26" && day <= "12-28") return "boxing-day";
    if (day >= "01-01" && day <= "01-03") return "new-year";
    if (day >= "12-29" || day <= "01-06") return "lights";
    return null;
}

/** Today's date in the Netherlands, wherever the visitor is. */
export function todayInNetherlands(now = new Date()): string {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Amsterdam" }).format(now);
}

const names: Holiday[] = ["christmas", "boxing-day", "new-year", "lights"];

/** The decoration for this visitor. Add ?holiday=new-year (or christmas, boxing-day, lights) to an address to preview one. */
export function currentHoliday(): Holiday | null {
    const preview = new URLSearchParams(window.location.search).get("holiday") as Holiday | null;
    return preview && names.includes(preview) ? preview : holidayFor(todayInNetherlands());
}

/** Extra opening days in the holiday period. After `until` the normal weekly hours show again on their own. */
export const HOLIDAY_HOURS = {
    from: "2026-12-28",
    until: "2027-01-03",
    en: "Holiday hours: open every day until Sunday 3 January, 6:00 PM – 8:00 PM",
    nl: "Feestdagen: elke dag open tot en met zondag 3 januari, 18:00 – 20:00",
};
