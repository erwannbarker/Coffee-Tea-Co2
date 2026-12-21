"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { logOut } from "@/lib/auth";
import { planById } from "@/lib/catalogue";
import { date, drinkLabel, every, money } from "@/lib/format";
import { cancelSubscription, pauseSubscription, resumeSubscription, skipDelivery, useOrders, useSubscriptions } from "@/lib/shop";
import type { Subscription, User } from "@/lib/types";
import OrderCard from "./OrderCard";
import { Empty, Page } from "./Page";
import RequireUser from "./RequireUser";

export default function AccountView() {
  return <RequireUser>{(user) => <Account user={user} />}</RequireUser>;
}

function Account({ user }: { user: User }) {
  const orders = useOrders(user.id);
  const subs = useSubscriptions(user.id);
  return (
    <Page title={`Hello, ${user.username}`} width="md">
      <Button variant="outlined" onClick={logOut} sx={{ mb: 5 }}>Log out</Button>
      <Typography variant="h2" sx={{ mb: 2 }}>Subscriptions</Typography>
      <Box sx={{ display: "grid", gap: 2, mb: 6 }}>
        {subs.length ? subs.map((s) => <SubscriptionCard key={s.id} sub={s} />)
          : <Empty text="You don't have a subscription." href="/subscriptions" action="See packages" />}
      </Box>
      <Typography variant="h2" sx={{ mb: 2 }}>Orders</Typography>
      <Box sx={{ display: "grid", gap: 2 }}>
        {orders.length ? orders.map((o) => <OrderCard key={o.id} order={o} />)
          : <Empty text="You haven't ordered anything yet." href="/shop" action="Browse the shop" />}
      </Box>
    </Page>
  );
}

const statusLabel = { active: "Active", paused: "Paused", cancelled: "Cancelled" };

function SubscriptionCard({ sub }: { sub: Subscription }) {
  const [confirming, setConfirming] = useState(false);
  const name = planById(sub.planId)?.name ?? "Your";
  return (
    <Paper sx={{ p: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 }}>
        <Typography variant="h3">{name} subscription</Typography>
        <Chip label={statusLabel[sub.status]} color={sub.status === "active" ? "primary" : "default"} size="small" />
      </Box>
      <Typography sx={{ mt: 1 }}>{drinkLabel(sub.drink)}, {sub.prep}</Typography>
      <Typography>{money(sub.price)} {every(sub.weeks)}</Typography>
      {sub.status === "active" && <Typography sx={{ mt: 1, fontWeight: 600 }}>Next delivery {date(sub.nextDelivery)}</Typography>}
      {sub.status !== "cancelled" && (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 2 }}>
          {sub.status === "active" ? (
            <>
              <Button variant="outlined" onClick={() => skipDelivery(sub.id)}>Skip next delivery</Button>
              <Button variant="outlined" onClick={() => pauseSubscription(sub.id)}>Pause</Button>
            </>
          ) : <Button variant="contained" onClick={() => resumeSubscription(sub.id)}>Resume</Button>}
          <Button color="error" onClick={() => setConfirming(true)}>Cancel subscription</Button>
        </Box>
      )}
      <Dialog open={confirming} onClose={() => setConfirming(false)}>
        <DialogTitle>Cancel your {name} subscription?</DialogTitle>
        <DialogContent>You won&apos;t get any more deliveries, and it can&apos;t be restarted. If you only need a break, pause it instead.</DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirming(false)}>Keep it</Button>
          <Button color="error" variant="contained" onClick={() => { cancelSubscription(sub.id); setConfirming(false); }}>Cancel subscription</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}
