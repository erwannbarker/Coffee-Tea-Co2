"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useUser } from "@/lib/auth";
import { useReady } from "@/lib/storage";
import type { User } from "@/lib/types";
import { Loading } from "./Page";

/** Sends visitors who aren't logged in to the login page, then back again. */
export default function RequireUser({ children }: { children: (user: User) => ReactNode }) {
  const ready = useReady();
  const user = useUser();
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    if (ready && !user) router.replace(`/login?next=${encodeURIComponent(path)}`);
  }, [ready, user, router, path]);

  return ready && user ? children(user) : <Loading />;
}
