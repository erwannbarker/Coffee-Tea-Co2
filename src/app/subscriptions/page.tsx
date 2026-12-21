import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading } from "@/components/Page";
import SubscribeView from "@/components/SubscribeView";

export const metadata: Metadata = { title: "Subscriptions" };

export default function SubscriptionsPage() {
  return <Suspense fallback={<Loading />}><SubscribeView /></Suspense>;
}
