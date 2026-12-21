import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import { Loading } from "@/components/Page";

export const metadata: Metadata = { title: "Create an account" };

export default function AuthPage() {
  return <Suspense fallback={<Loading />}><AuthForm mode="signup" /></Suspense>;
}
