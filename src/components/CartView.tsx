"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { money } from "@/lib/format";
import { FREE_DELIVERY_FROM, removeLine, setQuantity, useCart } from "@/lib/shop";
import { useReady } from "@/lib/storage";
import { Empty, Loading, Page } from "./Page";
import Quantity from "./Quantity";
import Totals from "./Totals";

export default function CartView() {
  const ready = useReady();
  const cart = useCart();
  if (!ready) return <Loading />;

  return (
    <Page title="Your basket">
      {cart.lines.length === 0 ? <Empty text="There's nothing in your basket yet." href="/shop" action="Browse the shop" /> : (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Paper component="ul" sx={{ m: 0, p: 0, listStyle: "none" }}>
              {cart.lines.map((l, i) => (
                <Box component="li" key={l.id} sx={{ p: 2.5, borderTop: i ? 1 : 0, borderColor: "divider", display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center" }}>
                  <Box sx={{ flex: "1 1 200px" }}>
                    <Typography variant="h3" component="h2">{l.title}</Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>{l.detail}</Typography>
                  </Box>
                  {l.line.type === "product" && <Quantity value={l.quantity} name={l.title} onChange={(q) => setQuantity(l.id, q)} />}
                  <Typography sx={{ fontWeight: 600, minWidth: 70, textAlign: "right" }}>{money(l.total)}</Typography>
                  <Button size="small" onClick={() => removeLine(l.id)} aria-label={`Remove ${l.title}`}>Remove</Button>
                </Box>
              ))}
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper sx={{ p: 2.5 }}>
              <Totals {...cart} />
              {cart.delivery > 0 && (
                <Typography variant="body2" sx={{ color: "text.secondary", mt: 1 }}>
                  Spend {money(FREE_DELIVERY_FROM - cart.goods)} more on coffee or tea for free delivery.
                </Typography>
              )}
              <Button component={Link} href="/checkout" variant="contained" color="secondary" size="large" fullWidth sx={{ mt: 2 }}>Check out</Button>
            </Paper>
          </Grid>
        </Grid>
      )}
    </Page>
  );
}
