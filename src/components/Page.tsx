"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import type { ReactNode } from "react";

export function Page({ title, intro, width = "lg", children }: { title: string; intro?: string; width?: "xs" | "sm" | "md" | "lg"; children: ReactNode }) {
  return (
    <Container maxWidth={width} sx={{ py: { xs: 4, md: 7 } }}>
      <Typography variant="h1" sx={{ mb: intro ? 1.5 : 4 }}>{title}</Typography>
      {intro && <Typography sx={{ mb: 4, maxWidth: "60ch", color: "text.secondary", fontSize: "1.1rem" }}>{intro}</Typography>}
      {children}
    </Container>
  );
}

export function Loading() {
  return <Box sx={{ display: "grid", placeItems: "center", minHeight: "50vh" }}><CircularProgress aria-label="Loading" /></Box>;
}

export function Empty({ text, href, action }: { text: string; href: string; action: string }) {
  return (
    <Paper sx={{ p: 4, textAlign: "center" }}>
      <Typography sx={{ mb: 2 }}>{text}</Typography>
      <Button component={Link} href={href} variant="contained">{action}</Button>
    </Paper>
  );
}
