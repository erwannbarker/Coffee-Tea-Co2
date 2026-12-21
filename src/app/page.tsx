"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import Pack from "@/components/Pack";
import PlanCards from "@/components/PlanCards";
import ProductCard from "@/components/ProductCard";
import { productBySlug } from "@/lib/catalogue";

const halves = [
  { drink: "coffee", bg: "#8c3a1b", title: "Coffee to get you going", text: "Ground how you brew it, or left as whole beans.", pack: "first-light" },
  { drink: "tea", bg: "#1d5c47", title: "Tea to slow you down", text: "Black, green, oolong and herbal, loose or in bags.", pack: "spring-bank" },
];
const picks = ["yirga-bloom", "slow-river", "night-shift", "builders-gold"];

export default function Home() {
  return (
    <>
      <Box component="h1" sx={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clipPath: "inset(50%)" }}>Coffee &amp; Tea Co2</Box>
      <Grid container>
        {halves.map((h) => (
          <Grid key={h.drink} size={{ xs: 12, md: 6 }} sx={{ bgcolor: h.bg, color: "#fff", display: "flex", justifyContent: h.drink === "coffee" ? "flex-end" : "flex-start" }}>
            <Box sx={{ width: "100%", maxWidth: { md: 600 }, px: 3, py: { xs: 4, md: 8 }, pl: { md: h.drink === "tea" ? 6 : 3 }, display: "flex", alignItems: "center", gap: 3 }}>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h1" component="h2" sx={{ fontSize: "clamp(2rem, 4vw, 3.4rem)" }}>{h.title}</Typography>
                <Typography sx={{ my: 2.5, fontSize: "1.1rem" }}>{h.text}</Typography>
                <Button component={Link} href={`/shop?type=${h.drink}`} variant="contained" color="secondary" size="large">Shop {h.drink}</Button>
              </Box>
              <Box sx={{ width: { xs: 110, sm: 190 }, flexShrink: 0 }}><Pack {...productBySlug(h.pack)!} /></Box>
            </Box>
          </Grid>
        ))}
      </Grid>
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        <Typography variant="h2" sx={{ mb: 3 }}>A few to start with</Typography>
        <Grid container spacing={2}>
          {picks.map((slug) => (
            <Grid key={slug} size={{ xs: 6, md: 3 }}><ProductCard product={productBySlug(slug)!} /></Grid>
          ))}
        </Grid>
        <Typography variant="h2" sx={{ mt: { xs: 7, md: 10 }, mb: 1 }}>Never run out</Typography>
        <Typography sx={{ mb: 3, maxWidth: "60ch", color: "text.secondary" }}>
          Pick a package and how often you want it. Delivery is included, and you can pause, skip or cancel from your account.
        </Typography>
        <PlanCards action={(plan) => (
          <Button component={Link} href={`/subscriptions?plan=${plan.id}`} variant="outlined" fullWidth>Choose {plan.name}</Button>
        )} />
      </Container>
    </>
  );
}
