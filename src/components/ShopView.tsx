"use client";

import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { products } from "@/lib/catalogue";
import type { Product } from "@/lib/types";
import Choice from "./Choice";
import { Page } from "./Page";
import ProductCard from "./ProductCard";

const sorts: Record<string, (a: Product, b: Product) => number> = {
  featured: () => 0,
  cheapest: (a, b) => a.sizes[0].price - b.sizes[0].price,
  strongest: (a, b) => b.strength - a.strength,
  name: (a, b) => a.name.localeCompare(b.name),
};

export default function ShopView() {
  const router = useRouter();
  const param = useSearchParams().get("type");
  const type = param === "coffee" || param === "tea" ? param : "all";
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  const term = search.trim().toLowerCase();
  const shown = products
    .filter((p) => type === "all" || p.drink === type)
    .filter((p) => [p.name, p.kind, p.origin, ...p.notes].join(" ").toLowerCase().includes(term))
    .sort(sorts[sort]);

  return (
    <Page title={{ all: "Coffee and tea", coffee: "Coffee", tea: "Tea" }[type]}>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, alignItems: "flex-end", mb: 3 }}>
        <Choice
          label="Show" value={type}
          options={[{ value: "all", label: "Everything" }, { value: "coffee", label: "Coffee" }, { value: "tea", label: "Tea" }]}
          onChange={(v) => router.replace(v === "all" ? "/shop" : `/shop?type=${v}`, { scroll: false })}
        />
        <TextField label="Search" type="search" size="small" value={search} onChange={(e) => setSearch(e.target.value)} sx={{ ml: { md: "auto" }, flexGrow: { xs: 1, md: 0 } }} />
        <TextField label="Sort by" select size="small" value={sort} onChange={(e) => setSort(e.target.value)} sx={{ minWidth: 150 }}>
          <MenuItem value="featured">Featured</MenuItem>
          <MenuItem value="cheapest">Lowest price</MenuItem>
          <MenuItem value="strongest">Strongest</MenuItem>
          <MenuItem value="name">Name</MenuItem>
        </TextField>
      </Box>
      <Typography role="status" variant="body2" sx={{ mb: 2, color: "text.secondary" }}>
        {shown.length === 0 ? "Nothing matches. Try a different search." : `${shown.length} ${shown.length === 1 ? "product" : "products"}`}
      </Typography>
      <Grid container spacing={2}>
        {shown.map((p) => <Grid key={p.slug} size={{ xs: 6, md: 3 }}><ProductCard product={p} /></Grid>)}
      </Grid>
    </Page>
  );
}
