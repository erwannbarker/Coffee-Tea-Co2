"use client";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import { money } from "@/lib/format";

const Row = ({ label, value, strong }: { label: string; value: string; strong?: boolean }) => (
  <Box sx={{ display: "flex", justifyContent: "space-between", py: 0.75 }}>
    <Typography sx={{ fontWeight: strong ? 700 : 400 }}>{label}</Typography>
    <Typography sx={{ fontWeight: strong ? 700 : 400, fontVariantNumeric: "tabular-nums" }}>{value}</Typography>
  </Box>
);

export default function Totals({ subtotal, delivery, total }: { subtotal: number; delivery: number; total: number }) {
  return (
    <>
      <Row label="Subtotal" value={money(subtotal)} />
      <Row label="Delivery" value={delivery ? money(delivery) : "Free"} />
      <Divider sx={{ my: 1 }} />
      <Row label="Total" value={money(total)} strong />
    </>
  );
}
