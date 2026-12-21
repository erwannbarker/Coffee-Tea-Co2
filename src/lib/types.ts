export type Drink = "coffee" | "tea";

/** All money is held in pence so that totals never suffer rounding errors. */
export type Pence = number;

export interface Product {
  slug: string;
  name: string;
  drink: Drink;
  kind: string;
  origin: string;
  notes: string[];
  strength: 1 | 2 | 3 | 4 | 5;
  description: string;
  brew: string;
  colour: string;
  sizes: { id: string; label: string; price: Pence }[];
}

export interface Plan {
  id: string;
  name: string;
  summary: string;
  contents: string;
  bags: number;
  price: Pence;
}

export type SubscriptionDrink = Drink | "mixed";

export interface ProductLine {
  type: "product";
  slug: string;
  sizeId: string;
  prep: string;
  quantity: number;
}

export interface PlanLine {
  type: "plan";
  planId: string;
  drink: SubscriptionDrink;
  weeks: number;
  prep: string;
}

export type CartLine = ProductLine | PlanLine;

export interface User {
  id: string;
  username: string;
  salt: string;
  hash: string;
  createdAt: string;
}

export interface Address {
  name: string;
  line1: string;
  city: string;
  postcode: string;
}

/** Lines are copied into the order so later price changes don't rewrite history. */
export interface OrderLine {
  title: string;
  detail: string;
  quantity: number;
  total: Pence;
}

export interface Order {
  id: string;
  userId: string;
  createdAt: string;
  lines: OrderLine[];
  subtotal: Pence;
  delivery: Pence;
  total: Pence;
  address: Address;
}

export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  drink: SubscriptionDrink;
  weeks: number;
  prep: string;
  price: Pence;
  status: "active" | "paused" | "cancelled";
  nextDelivery: string;
  createdAt: string;
}
