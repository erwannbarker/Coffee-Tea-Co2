"use client";

import { createStore, newId, toHex, useStore } from "./storage";
import type { User } from "./types";

/**
 * Username and password accounts, kept in this browser only.
 * Passwords are salted and hashed, but anything in localStorage can be read and
 * edited by whoever uses the browser. Move this to a server before going live.
 */
const users = createStore<User[]>("users", [], (v): v is User[] => Array.isArray(v));
const session = createStore<string | null>(
  "session", null, (v): v is string | null => v === null || typeof v === "string",
);

const ITERATIONS = 210_000;

async function hashPassword(password: string, salt: string): Promise<string> {
  if (!crypto.subtle) {
    throw new Error("Accounts need a secure page. Open the site at http://localhost:3000 or over https.");
  }
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: ITERATIONS }, key, 256,
  );
  return toHex(new Uint8Array(bits));
}

const findUser = (username: string) =>
  users.get().find((u) => u.username.toLowerCase() === username.trim().toLowerCase());

export function usernameProblem(username: string): string | null {
  return /^[a-zA-Z0-9_-]{3,20}$/.test(username.trim())
    ? null
    : "Use 3 to 20 letters, numbers, hyphens or underscores.";
}

export function passwordProblem(password: string): string | null {
  return password.length >= 8 ? null : "Use at least 8 characters.";
}

export async function signUp(username: string, password: string): Promise<void> {
  const problem = usernameProblem(username) ?? passwordProblem(password);
  if (problem) throw new Error(problem);
  const salt = newId() + newId();
  const hash = await hashPassword(password, salt);
  // Checked after hashing, so two quick submissions can't both get through.
  if (findUser(username)) throw new Error("That username is taken. Try another one.");
  const user: User = { id: newId(), username: username.trim(), salt, hash, createdAt: new Date().toISOString() };
  users.set([...users.get(), user]);
  session.set(user.id);
}

export async function logIn(username: string, password: string): Promise<void> {
  const user = findUser(username);
  if (!user || (await hashPassword(password, user.salt)) !== user.hash) {
    throw new Error("That username and password don't match.");
  }
  session.set(user.id);
}

export const logOut = () => session.set(null);

export function useUser(): User | null {
  const id = useStore(session);
  return useStore(users).find((u) => u.id === id) ?? null;
}

/** Only follow redirects that stay on this site. */
export const safeNext = (next: string | null) =>
  next && /^\/(?![/\\])/.test(next) ? next : "/account";
