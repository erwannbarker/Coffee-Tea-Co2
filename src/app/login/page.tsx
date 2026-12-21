import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import { Loading } from "@/components/Page";

export const metadata: Metadata = { title: "Log in" };

export default function AuthPage() {
  return <Suspense fallback={<Loading />}><AuthForm mode="login" /></Suspense>;
}
