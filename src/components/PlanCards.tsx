"use client";

import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { plans } from "@/lib/catalogue";
import { money } from "@/lib/format";
import type { Plan } from "@/lib/types";

export default function PlanCards({ selected, action }: { selected?: string; action: (plan: Plan) => ReactNode }) {
  return (
    <Grid container spacing={2}>
      {plans.map((plan) => (
        <Grid key={plan.id} size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3, height: "100%", display: "flex", flexDirection: "column", outline: "3px solid", outlineColor: selected === plan.id ? "#17261f" : "transparent" }}>
            <Box aria-hidden sx={{ display: "flex", gap: 0.75, mb: 2 }}>
              {Array.from({ length: plan.bags }, (_, i) => (
                <Box key={i} sx={{ width: 22, height: 28, borderRadius: "3px", bgcolor: i % 2 ? "#1d5c47" : "#8c3a1b" }} />
              ))}
            </Box>
            <Typography variant="h3">{plan.name}</Typography>
            <Typography sx={{ color: "text.secondary", mt: 0.5, mb: 2 }}>{plan.summary}</Typography>
            <Typography sx={{ mt: "auto" }}><Box component="span" sx={{ fontSize: "1.6rem", fontWeight: 700 }}>{money(plan.price)}</Box> per delivery</Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>{plan.contents}</Typography>
            {action(plan)}
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}
