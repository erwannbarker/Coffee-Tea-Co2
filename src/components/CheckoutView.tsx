"use client";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { money } from "@/lib/format";
import { placeOrder, useCart } from "@/lib/shop";
import type { Address } from "@/lib/types";
import { Empty, Loading, Page } from "./Page";
import RequireUser from "./RequireUser";
import Totals from "./Totals";

const fields: { key: keyof Address; label: string; autoComplete: string }[] = [
  { key: "name", label: "Full name", autoComplete: "name" },
  { key: "line1", label: "Address", autoComplete: "street-address" },
  { key: "city", label: "Town or city", autoComplete: "address-level2" },
  { key: "postcode", label: "Postcode", autoComplete: "postal-code" },
];

export default function CheckoutView() {
  return <RequireUser>{(user) => <Checkout userId={user.id} />}</RequireUser>;
}

function Checkout({ userId }: { userId: string }) {
  const router = useRouter();
  const cart = useCart();
  const [address, setAddress] = useState<Address>({ name: "", line1: "", city: "", postcode: "" });
  const [tried, setTried] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [error, setError] = useState("");

  function submit(e: SubmitEvent) {
    e.preventDefault();
    setTried(true);
    if (placed || fields.some((f) => !address[f.key].trim())) return;
    try {
      const id = placeOrder(userId, address);
      setPlaced(true);
      router.replace(`/checkout/success?order=${id}`);
    } catch {
      setError("Your order couldn't be saved. Check that your browser allows storage, then try again.");
    }
  }

  if (placed) return <Loading />;
  return (
    <Page title="Checkout">
      {cart.lines.length === 0 ? <Empty text="There's nothing to check out yet." href="/shop" action="Browse the shop" /> : (
        <Grid container spacing={3} component="form" noValidate onSubmit={submit}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper sx={{ p: 3, display: "grid", gap: 2.5 }}>
              <Typography variant="h3" component="h2">Where should it go?</Typography>
              {fields.map((f) => {
                const missing = tried && !address[f.key].trim();
                return (
                  <TextField key={f.key} label={f.label} autoComplete={f.autoComplete} required value={address[f.key]}
                    onChange={(e) => setAddress({ ...address, [f.key]: e.target.value })}
                    error={missing} helperText={missing ? `Enter your ${f.label.toLowerCase()}.` : undefined} />
                );
              })}
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h3" component="h2" sx={{ mb: 2 }}>Your order</Typography>
              {cart.lines.map((l) => (
                <Box key={l.id} sx={{ display: "flex", justifyContent: "space-between", gap: 2, mb: 1.5 }}>
                  <Box>
                    <Typography>{l.quantity} × {l.title}</Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>{l.detail}</Typography>
                  </Box>
                  <Typography>{money(l.total)}</Typography>
                </Box>
              ))}
              <Totals {...cart} />
              <Alert severity="info" sx={{ my: 2 }}>This is a demo, so no payment is taken.</Alert>
              {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
              <Button type="submit" variant="contained" color="secondary" size="large" fullWidth>Place order</Button>
            </Paper>
          </Grid>
        </Grid>
      )}
    </Page>
  );
}
