"use client";

import { planById, productBySlug } from "./catalogue";
import { drinkLabel, every } from "./format";
import { createStore, newId, useStore } from "./storage";
import type { Address, CartLine, Order, OrderLine, Subscription } from "./types";

const isList = <T,>(v: unknown): v is T[] => Array.isArray(v);

const cart = createStore<CartLine[]>("cart", [], isList<CartLine>);
const orders = createStore<Order[]>("orders", [], isList<Order>);
const subscriptions = createStore<Subscription[]>("subscriptions", [], isList<Subscription>);

export const DELIVERY = 350;
export const FREE_DELIVERY_FROM = 3000;
export const MAX_QUANTITY = 20;

export const lineId = (l: CartLine) =>
  l.type === "product"
    ? `product:${l.slug}:${l.sizeId}:${l.prep}`
    : `plan:${l.planId}:${l.drink}:${l.weeks}:${l.prep}`;

export interface PricedLine extends OrderLine {
  id: string;
  line: CartLine;
}

/** Looks a line up in the catalogue. Returns null if it is no longer sold. */
function price(line: CartLine): PricedLine | null {
  if (line.type === "plan") {
    const plan = planById(line.planId);
    if (!plan) return null;
    return {
      id: lineId(line), line, title: `${plan.name} subscription`,
      detail: `${drinkLabel(line.drink)}, ${line.prep}, ${every(line.weeks)}`,
      quantity: 1, total: plan.price,
    };
  }
  const product = productBySlug(line.slug);
  const size = product?.sizes.find((s) => s.id === line.sizeId);
  if (!product || !size) return null;
  return {
    id: lineId(line), line, title: product.name, detail: `${size.label}, ${line.prep}`,
    quantity: line.quantity, total: size.price * line.quantity,
  };
}

export function summarise(lines: CartLine[]) {
  const priced = lines.map(price).filter((l) => l !== null);
  const sum = (type: CartLine["type"]) =>
    priced.reduce((n, l) => (l.line.type === type ? n + l.total : n), 0);
  const goods = sum("product");
  const subtotal = goods + sum("plan");
  // Subscription prices include delivery, so only one-off goods are charged for it.
  const delivery = goods > 0 && goods < FREE_DELIVERY_FROM ? DELIVERY : 0;
  return {
    lines: priced, goods, subtotal, delivery, total: subtotal + delivery,
    count: priced.reduce((n, l) => n + l.quantity, 0),
  };
}

export const useCart = () => summarise(useStore(cart));

export function addToCart(line: CartLine) {
  const lines = cart.get();
  const id = lineId(line);
  if (!lines.some((l) => lineId(l) === id)) return cart.set([...lines, line]);
  cart.set(lines.map((l) =>
    lineId(l) === id && l.type === "product" && line.type === "product"
      ? { ...l, quantity: Math.min(MAX_QUANTITY, l.quantity + line.quantity) }
      : l));
}

export function setQuantity(id: string, quantity: number) {
  const q = Math.max(1, Math.min(MAX_QUANTITY, quantity));
  cart.set(cart.get().map((l) => (lineId(l) === id && l.type === "product" ? { ...l, quantity: q } : l)));
}

export const removeLine = (id: string) => cart.set(cart.get().filter((l) => lineId(l) !== id));

const addWeeks = (from: Date, weeks: number) => {
  const d = new Date(from);
  d.setDate(d.getDate() + weeks * 7);
  return d;
};

export function placeOrder(userId: string, address: Address): string {
  const { lines, subtotal, delivery, total } = summarise(cart.get());
  if (lines.length === 0) throw new Error("Your basket is empty.");
  const now = new Date();
  const order: Order = {
    id: newId(), userId, createdAt: now.toISOString(), subtotal, delivery, total, address,
    lines: lines.map(({ title, detail, quantity, total }) => ({ title, detail, quantity, total })),
  };
  const started = lines.flatMap<Subscription>(({ line, total }) =>
    line.type !== "plan" ? [] : [{
      id: newId(), userId, planId: line.planId, drink: line.drink, weeks: line.weeks, prep: line.prep,
      price: total, status: "active", createdAt: now.toISOString(),
      nextDelivery: addWeeks(now, line.weeks).toISOString(),
    }]);
  orders.set([order, ...orders.get()]);
  if (started.length) subscriptions.set([...started, ...subscriptions.get()]);
  cart.set([]);
  return order.id;
}

export const useOrders = (userId?: string) => useStore(orders).filter((o) => o.userId === userId);

/** Nothing runs in the background, so past dates are rolled forward when read. */
function upcoming(sub: Subscription): Subscription {
  let next = new Date(sub.nextDelivery);
  const now = new Date();
  while (next < now) next = addWeeks(next, sub.weeks);
  return { ...sub, nextDelivery: next.toISOString() };
}

export const useSubscriptions = (userId?: string) =>
  useStore(subscriptions).filter((s) => s.userId === userId).map(upcoming);

function update(id: string, change: (s: Subscription) => Partial<Subscription>) {
  subscriptions.set(subscriptions.get().map((s) => {
    if (s.id !== id || s.status === "cancelled") return s;
    const current = upcoming(s);
    return { ...current, ...change(current) };
  }));
}

export const pauseSubscription = (id: string) => update(id, () => ({ status: "paused" }));
export const resumeSubscription = (id: string) => update(id, () => ({ status: "active" }));
export const cancelSubscription = (id: string) => update(id, () => ({ status: "cancelled" }));
export const skipDelivery = (id: string) =>
  update(id, (s) => ({ nextDelivery: addWeeks(new Date(s.nextDelivery), s.weeks).toISOString() }));
