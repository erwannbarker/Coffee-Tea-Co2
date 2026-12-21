"use client";

import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Link from "next/link";
import { useState } from "react";
import { addToCart } from "@/lib/shop";
import type { CartLine } from "@/lib/types";

/** Adds a line to the basket and reports how it went. */
export function useAddToCart() {
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [open, setOpen] = useState(false);

  const add = (line: CartLine, name: string) => {
    try {
      addToCart(line);
      setNotice({ ok: true, text: `${name} is in your basket.` });
    } catch {
      setNotice({ ok: false, text: "Your browser blocked storage, so the basket couldn't be saved." });
    }
    setOpen(true);
  };

  const snackbar = (
    <Snackbar open={open} autoHideDuration={5000} onClose={(_, reason) => reason !== "clickaway" && setOpen(false)}>
      <Alert
        severity={notice?.ok === false ? "error" : "success"}
        variant="filled"
        sx={{ alignItems: "center", ...(notice?.ok !== false && { bgcolor: "primary.main" }) }}
        action={notice?.ok ? <Button color="inherit" size="small" component={Link} href="/cart">View basket</Button> : undefined}
      >
        {notice?.text}
      </Alert>
    </Snackbar>
  );
  return { add, snackbar };
}
