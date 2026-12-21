"use client";

import MenuIcon from "@mui/icons-material/Menu";
import PersonIcon from "@mui/icons-material/PersonOutlined";
import BasketIcon from "@mui/icons-material/ShoppingBasketOutlined";
import AppBar from "@mui/material/AppBar";
import Badge from "@mui/material/Badge";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useState } from "react";
import { useUser } from "@/lib/auth";
import { useCart } from "@/lib/shop";

const links = [
  { href: "/shop?type=coffee", label: "Coffee" },
  { href: "/shop?type=tea", label: "Tea" },
  { href: "/subscriptions", label: "Subscriptions" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const user = useUser();
  const { count } = useCart();

  return (
    <AppBar position="sticky" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 1 }}>
          <IconButton color="inherit" aria-label="Open menu" onClick={() => setOpen(true)} sx={{ display: { md: "none" }, ml: -1 }}>
            <MenuIcon />
          </IconButton>
          <Typography component={Link} href="/" variant="h3" sx={{ color: "inherit", textDecoration: "none", mr: 3, whiteSpace: "nowrap" }}>
            Coffee &amp; Tea Co2
          </Typography>
          <Box component="nav" aria-label="Main" sx={{ display: { xs: "none", md: "flex" }, flexGrow: 1 }}>
            {links.map((l) => (
              <Button key={l.href} component={Link} href={l.href} color="inherit">{l.label}</Button>
            ))}
          </Box>
          <Box sx={{ flexGrow: { xs: 1, md: 0 } }} />
          <Button component={Link} href={user ? "/account" : "/login"} color="inherit" startIcon={<PersonIcon />} sx={{ display: { xs: "none", sm: "inline-flex" } }}>
            {user ? user.username : "Log in"}
          </Button>
          <IconButton component={Link} href="/cart" color="inherit" aria-label={`Basket, ${count} ${count === 1 ? "item" : "items"}`}>
            <Badge badgeContent={count} color="secondary"><BasketIcon /></Badge>
          </IconButton>
        </Toolbar>
      </Container>
      <Drawer open={open} onClose={() => setOpen(false)}>
        <List component="nav" aria-label="Menu" sx={{ width: 260, pt: 2 }}>
          {[...links, { href: user ? "/account" : "/login", label: user ? "Your account" : "Log in" }].map((l) => (
            <ListItemButton key={l.label} component={Link} href={l.href} onClick={() => setOpen(false)}>
              <ListItemText primary={l.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}
