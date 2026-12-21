"use client";

import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import { MAX_QUANTITY } from "@/lib/shop";

export default function Quantity({ value, name, onChange }: { value: number; name: string; onChange: (n: number) => void }) {
  return (
    <Box role="group" aria-label={`Quantity of ${name}`} sx={{ display: "inline-flex", alignItems: "center", border: 1, borderColor: "divider", borderRadius: 99, bgcolor: "background.paper" }}>
      <IconButton aria-label="One fewer" disabled={value <= 1} onClick={() => onChange(value - 1)}><RemoveIcon fontSize="small" /></IconButton>
      <Box aria-live="polite" sx={{ minWidth: 24, textAlign: "center", fontVariantNumeric: "tabular-nums" }}>{value}</Box>
      <IconButton aria-label="One more" disabled={value >= MAX_QUANTITY} onClick={() => onChange(value + 1)}><AddIcon fontSize="small" /></IconButton>
    </Box>
  );
}
