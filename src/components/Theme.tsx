"use client";

import CssBaseline from "@mui/material/CssBaseline";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import type { ReactNode } from "react";

const display = { fontFamily: "'Bricolage Grotesque Variable', sans-serif", fontWeight: 700, letterSpacing: "-0.025em" };

const theme = createTheme({
  palette: {
    primary: { main: "#17261f", contrastText: "#ffffff" },
    secondary: { main: "#f4c430", dark: "#e3b21f", contrastText: "#17261f" },
    background: { default: "#eef3ee", paper: "#ffffff" },
    text: { primary: "#17261f", secondary: "#4b5c53" },
    divider: "#cfdad1",
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "'Figtree Variable', sans-serif",
    h1: { ...display, fontSize: "clamp(2.4rem, 5vw, 4rem)", lineHeight: 1.02 },
    h2: { ...display, fontSize: "clamp(1.75rem, 3vw, 2.5rem)", lineHeight: 1.1 },
    h3: { ...display, fontSize: "1.3rem", lineHeight: 1.2 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, paddingInline: 20, minHeight: 44 } },
    },
    MuiPaper: { defaultProps: { elevation: 0 } },
    MuiToggleButton: { styleOverrides: { root: { textTransform: "none", minHeight: 44, paddingInline: 16 } } },
  },
});

export default function Theme({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
