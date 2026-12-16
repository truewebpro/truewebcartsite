// Shared by the directory, profiles and the Hire a partner form (client and server).
export const NEEDS: [string, string][] = [
  ["shop", "A new online shop"], ["website", "A business website"], ["move", "Migrate my shop to TrueWebCart"], ["design", "Design changes"], ["other", "Something else"],
];
export const BUDGETS: [string, string][] = [
  ["under_500", "Under £500"], ["500_1500", "£500 to £1,500"], ["1500_5000", "£1,500 to £5,000"], ["over_5000", "Over £5,000"], ["unsure", "Not sure"],
];
export const TIMINGS: [string, string][] = [["month", "In the next month"], ["quarter", "In 1 to 3 months"], ["looking", "Just looking"]];
export const SERVICES = ["Store setup", "Design", "Development", "Migration", "SEO", "Marketing", "Product photos", "Support"];
export const TYPE: Record<string, string> = { agency: "Agency", freelancer: "Freelancer", developer: "Developer" };

export const pounds = (pence: number) => `£${Math.round(pence / 100).toLocaleString("en-GB")}`;
export const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
const COLS = ["#D92A04", "#0B2F66", "#0B5C7A", "#8A5A00", "#1E5B3A", "#5A3A7A", "#7A2E1F"];
export const colour = (name: string) => COLS[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % COLS.length];
export const replies = (h: number | null) => (h === null ? null : h <= 24 ? "Within a day" : h <= 48 ? "Within 2 days" : "Within a few days");
