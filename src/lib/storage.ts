"use client";

import { useSyncExternalStore } from "react";

/**
 * A small persistent store on top of localStorage. This is the only file that
 * touches localStorage, so it is the place to start when a database arrives.
 */
export interface Store<T> {
  get: () => T;
  set: (next: T) => void;
  subscribe: (listener: () => void) => () => void;
  initial: T;
}

export function createStore<T>(name: string, initial: T, isValid: (v: unknown) => v is T): Store<T> {
  const key = `coffee-tea-co2:${name}`;
  const listeners = new Set<() => void>();
  let lastRaw: string | null | undefined;
  let value = initial;

  const get = () => {
    if (typeof window === "undefined") return initial;
    try {
      const raw = window.localStorage.getItem(key);
      // Return the same object until the stored text changes, as React requires.
      if (raw !== lastRaw) {
        lastRaw = raw;
        value = initial;
        if (raw !== null) {
          const parsed: unknown = JSON.parse(raw);
          if (isValid(parsed)) value = parsed;
        }
      }
    } catch {
      // Storage is blocked or the data is damaged: carry on with what we have.
    }
    return value;
  };

  return {
    initial,
    get,
    set(next) {
      // Throws if storage is full or blocked, so callers never report a false success.
      window.localStorage.setItem(key, JSON.stringify(next));
      listeners.forEach((l) => l());
    },
    subscribe(listener) {
      const onStorage = (e: StorageEvent) => {
        if (e.key === key || e.key === null) listener();
      };
      listeners.add(listener);
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
      };
    },
  };
}

export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, () => store.initial);
}

const noop = () => () => {};
/** False on the server and first render, true once localStorage can be read. */
export const useReady = () => useSyncExternalStore(noop, () => true, () => false);

export function newId(): string {
  return toHex(crypto.getRandomValues(new Uint8Array(8)));
}

export const toHex = (bytes: Uint8Array) =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
