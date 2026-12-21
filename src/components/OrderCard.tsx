"use client";

import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { date, money } from "@/lib/format";
import type { Order } from "@/lib/types";
import Totals from "./Totals";

export default function OrderCard({ order }: { order: Order }) {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h3">{date(order.createdAt)}</Typography>
      <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>Order {order.id.slice(0, 8).toUpperCase()}</Typography>
      {order.lines.map((l, i) => (
        <Box key={i} sx={{ display: "flex", justifyContent: "space-between", gap: 2, mb: 1.5 }}>
          <Box>
            <Typography>{l.quantity} × {l.title}</Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>{l.detail}</Typography>
          </Box>
          <Typography>{money(l.total)}</Typography>
        </Box>
      ))}
      <Totals {...order} />
    </Paper>
  );
}
