"use client";

import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { money } from "@/lib/format";
import type { Product } from "@/lib/types";
import Pack from "./Pack";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Paper
      component={Link}
      href={`/shop/${product.slug}`}
      sx={{
        display: "flex", flexDirection: "column", height: "100%", overflow: "hidden", color: "inherit", textDecoration: "none",
        "& svg": { transition: "transform .2s ease" },
        "&:hover svg": { transform: "translateY(-5px)" },
        "&:focus-visible": { outline: "3px solid #17261f", outlineOffset: 3 },
        "@media (prefers-reduced-motion: reduce)": { "& svg": { transition: "none" } },
      }}
    >
      <Box sx={{ height: { xs: 190, sm: 240 }, p: 2.5, bgcolor: `${product.colour}24` }}>
        <Pack {...product} />
      </Box>
      <Box sx={{ p: 2, flexGrow: 1, display: "flex", flexDirection: "column", gap: 0.5 }}>
        <Typography variant="h3" component="h3">{product.name}</Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>{product.kind}</Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 1 }}>{product.notes.join(", ")}</Typography>
        <Typography sx={{ mt: "auto", fontWeight: 600 }}>From {money(product.sizes[0].price)}</Typography>
      </Box>
    </Paper>
  );
}
