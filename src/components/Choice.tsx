"use client";

import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { useId } from "react";

interface Props<T extends string | number> {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
}

/** A labelled row of buttons where exactly one is always chosen. */
export default function Choice<T extends string | number>({ label, value, options, onChange }: Props<T>) {
  const id = useId();
  return (
    <FormControl>
      <FormLabel id={id} sx={{ mb: 1, color: "text.primary", fontWeight: 600, "&.Mui-focused": { color: "text.primary" } }}>{label}</FormLabel>
      <ToggleButtonGroup
        exclusive
        value={value}
        aria-labelledby={id}
        onChange={(_, v: T | null) => v !== null && onChange(v)}
        sx={{
          flexWrap: "wrap", gap: 1,
          "& .MuiToggleButton-root": {
            border: "1px solid", borderColor: "divider", borderRadius: "999px !important", ml: "0 !important", bgcolor: "background.paper", color: "text.primary",
            "&.Mui-selected, &.Mui-selected:hover": { bgcolor: "primary.main", color: "primary.contrastText" },
          },
        }}
      >
        {options.map((o) => <ToggleButton key={o.value} value={o.value}>{o.label}</ToggleButton>)}
      </ToggleButtonGroup>
    </FormControl>
  );
}
