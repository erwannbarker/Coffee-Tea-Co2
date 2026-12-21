"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

export default function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: 1, borderColor: "divider", py: 3 }}>
      <Container maxWidth="lg">
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          Coffee &amp; Tea Co2 is a demo shop. No payment is taken and nothing is sent.
        </Typography>
      </Container>
    </Box>
  );
}
