import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading } from "@/components/Page";
import ShopView from "@/components/ShopView";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return <Suspense fallback={<Loading />}><ShopView /></Suspense>;
}
