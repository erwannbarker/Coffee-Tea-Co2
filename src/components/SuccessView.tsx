"use client";

import Button from "@mui/material/Button";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useOrders } from "@/lib/shop";
import OrderCard from "./OrderCard";
import { Empty, Page } from "./Page";
import RequireUser from "./RequireUser";

export default function SuccessView() {
  return <RequireUser>{(user) => <Success userId={user.id} />}</RequireUser>;
}

function Success({ userId }: { userId: string }) {
  const id = useSearchParams().get("order");
  const order = useOrders(userId).find((o) => o.id === id);
  if (!order) return <Page title="Order not found" width="sm"><Empty text="We couldn't find that order on your account." href="/account" action="See your orders" /></Page>;
  return (
    <Page title="Order placed" width="sm" intro={`Thanks, ${order.address.name}. Here's what you ordered.`}>
      <OrderCard order={order} />
      <Button component={Link} href="/account" variant="contained" sx={{ mt: 3 }}>Go to your account</Button>
    </Page>
  );
}
