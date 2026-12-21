import type { SubscriptionDrink } from "./types";

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export const money = (pence: number) => gbp.format(pence / 100);
export const date = (iso: string) => day.format(new Date(iso));
export const every = (weeks: number) => (weeks === 1 ? "every week" : `every ${weeks} weeks`);
export const drinkLabel = (d: SubscriptionDrink) =>
  ({ coffee: "Coffee", tea: "Tea", mixed: "Coffee and tea" })[d];
