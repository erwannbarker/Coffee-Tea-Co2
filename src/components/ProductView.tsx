"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import MuiLink from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useState } from "react";
import { prepOptions } from "@/lib/catalogue";
import { money } from "@/lib/format";
import type { Product } from "@/lib/types";
import { useAddToCart } from "./AddedNotice";
import Choice from "./Choice";
import Pack from "./Pack";
import Quantity from "./Quantity";

export default function ProductView({ product }: { product: Product }) {
  const preps = prepOptions[product.drink];
  const [sizeId, setSizeId] = useState(product.sizes[0].id);
  const [prep, setPrep] = useState(preps[0]);
  const [quantity, setQuantity] = useState(1);
  const { add, snackbar } = useAddToCart();
  const size = product.sizes.find((s) => s.id === sizeId)!;

  const facts = [
    ["Tastes of", product.notes.join(", ")],
    ["From", product.origin],
    ["Strength", `${product.strength} out of 5`],
    ["How to brew", product.brew],
  ];

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }}>
      <Grid container spacing={{ xs: 3, md: 7 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={{ height: { xs: 300, md: 560 }, p: { xs: 3, md: 6 }, borderRadius: 3, bgcolor: `${product.colour}24` }}><Pack {...product} /></Box>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography sx={{ color: "text.secondary", mb: 0.5 }}>{product.kind}</Typography>
          <Typography variant="h1">{product.name}</Typography>
          <Typography sx={{ mt: 2, mb: 3, fontSize: "1.1rem", maxWidth: "50ch" }}>{product.description}</Typography>
          <Box sx={{ display: "grid", gap: 2.5, justifyItems: "start" }}>
            <Choice label="Size" value={sizeId} onChange={setSizeId} options={product.sizes.map((s) => ({ value: s.id, label: `${s.label}, ${money(s.price)}` }))} />
            <Choice label={product.drink === "coffee" ? "Grind" : "Style"} value={prep} onChange={setPrep} options={preps.map((p) => ({ value: p, label: p }))} />
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center" }}>
              <Quantity value={quantity} name={product.name} onChange={setQuantity} />
              <Button variant="contained" size="large" onClick={() => add({ type: "product", slug: product.slug, sizeId, prep, quantity }, product.name)}>
                Add to basket, {money(size.price * quantity)}
              </Button>
            </Box>
            <Typography variant="body2">Drink a lot of {product.drink}? <MuiLink component={Link} href={`/subscriptions?drink=${product.drink}`}>See subscriptions</MuiLink></Typography>
          </Box>
          <Box component="dl" sx={{ mt: 4, mb: 0 }}>
            {facts.map(([k, v]) => (
              <Box key={k} sx={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: 2, py: 1.5, borderTop: 1, borderColor: "divider" }}>
                <Typography component="dt" sx={{ fontWeight: 600 }}>{k}</Typography>
                <Typography component="dd" sx={{ m: 0 }}>{v}</Typography>
              </Box>
            ))}
          </Box>
        </Grid>
      </Grid>
      {snackbar}
    </Container>
  );
}
