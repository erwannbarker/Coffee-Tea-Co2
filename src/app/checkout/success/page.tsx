import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading } from "@/components/Page";
import SuccessView from "@/components/SuccessView";

export const metadata: Metadata = { title: "Order placed" };

export default function SuccessPage() {
  return <Suspense fallback={<Loading />}><SuccessView /></Suspense>;
}
