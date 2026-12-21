"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { frequencies, planById, plans, prepOptions } from "@/lib/catalogue";
import { drinkLabel, every, money } from "@/lib/format";
import type { SubscriptionDrink } from "@/lib/types";
import { useAddToCart } from "./AddedNotice";
import Choice from "./Choice";
import { Page } from "./Page";
import PlanCards from "./PlanCards";

const drinks: SubscriptionDrink[] = ["coffee", "tea", "mixed"];

export default function SubscribeView() {
  const params = useSearchParams();
  const [planId, setPlanId] = useState(planById(params.get("plan") ?? "")?.id ?? plans[0].id);
  const [picked, setPicked] = useState<SubscriptionDrink>(drinks.find((d) => d === params.get("drink")) ?? "coffee");
  const [weeks, setWeeks] = useState<number>(2);
  const [grind, setGrind] = useState(prepOptions.coffee[0]);
  const [style, setStyle] = useState(prepOptions.tea[0]);
  const { add, snackbar } = useAddToCart();

  const plan = planById(planId)!;
  // One bag can't be split, so a mix needs a package with at least two.
  const available = plan.bags > 1 ? drinks : drinks.filter((d) => d !== "mixed");
  const drink = available.includes(picked) ? picked : "coffee";
  const prep = [drink !== "tea" && grind, drink !== "coffee" && style].filter(Boolean).join(" and ");

  return (
    <Page title="Subscriptions" intro="Pick a package and we'll choose the bags, with something different in each delivery. Delivery is included. Pause, skip or cancel whenever you like.">
      <Typography variant="h2" sx={{ mb: 2 }}>Choose a package</Typography>
      <PlanCards selected={planId} action={(p) => (
        <Button variant={p.id === planId ? "contained" : "outlined"} aria-pressed={p.id === planId} onClick={() => setPlanId(p.id)} fullWidth>
          {p.id === planId ? `${p.name} selected` : `Choose ${p.name}`}
        </Button>
      )} />
      <Paper sx={{ mt: 4, p: { xs: 2.5, md: 4 }, display: "grid", gap: 3, justifyItems: "start" }}>
        <Typography variant="h2">Make it yours</Typography>
        <Choice label="What would you like?" value={drink} onChange={setPicked} options={available.map((d) => ({ value: d, label: drinkLabel(d) }))} />
        {drink !== "tea" && <Choice label="Coffee grind" value={grind} onChange={setGrind} options={prepOptions.coffee.map((p) => ({ value: p, label: p }))} />}
        {drink !== "coffee" && <Choice label="Tea style" value={style} onChange={setStyle} options={prepOptions.tea.map((p) => ({ value: p, label: p }))} />}
        <Choice label="How often?" value={weeks} onChange={setWeeks} options={frequencies.map((w) => ({ value: w, label: w === 1 ? "Every week" : `Every ${w} weeks` }))} />
        <Box sx={{ width: "100%", pt: 3, borderTop: 1, borderColor: "divider", display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center", justifyContent: "space-between" }}>
          <Typography sx={{ fontWeight: 600 }}>{plan.name}, {money(plan.price)} {every(weeks)}</Typography>
          <Button variant="contained" color="secondary" size="large" onClick={() => add({ type: "plan", planId, drink, weeks, prep }, `Your ${plan.name} subscription`)}>Add to basket</Button>
        </Box>
      </Paper>
      {snackbar}
    </Page>
  );
}
