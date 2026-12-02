import React, { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Box,
  Button,
  Container,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Link, NavLink, useLocation } from "react-router-dom";

const pages = [
  { label: "Home", path: "/" },
  { label: "Why Us", path: "/why-us" },
  { label: "Projects", path: "/projects" },
  { label: "Services", path: "/services" },
  { label: "Calculator", path: "/paintcalculator" },
  { label: "Contact", path: "/contact" },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === "A") {
        window.location.href = "/admin-login";
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  if (isAdminRoute) {
    return null;
  }

  const ink = scrolled ? "#0B1F3A" : "#FFFFFF";

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: scrolled
            ? "rgba(247, 248, 250, 0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(11, 31, 58, 0.08)"
            : "1px solid transparent",
          color: scrolled ? "primary.main" : "common.white",
          transition: "background-color 0.25s ease, border-color 0.25s ease",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 72 } }}>
            <Box
              component={Link}
              to="/"
              sx={{
                display: "flex",
                alignItems: "center",
                textDecoration: "none",
                color: "inherit",
                mr: "auto",
              }}
            >
              <Box
                component="img"
                src="/assets/pmlogo-removebg-preview.png"
                alt="PM Enterprise"
                sx={{ height: 40, width: 40, mr: 1.25 }}
              />
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Syne", sans-serif',
                  fontWeight: 700,
                  fontSize: { xs: "1.05rem", md: "1.2rem" },
                  color: ink,
                }}
              >
                PM Enterprise
              </Typography>
            </Box>

            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: 2.5,
                mr: 2.5,
              }}
            >
              {pages.map((p) => (
                <NavLink
                  key={p.path}
                  to={p.path}
                  end={p.path === "/"}
                  style={{ textDecoration: "none" }}
                >
                  {({ isActive }) => (
                    <Typography
                      sx={{
                        color: isActive ? "#E8913A" : ink,
                        fontWeight: 600,
                        fontSize: "0.95rem",
                        transition: "color 0.2s ease",
                        "&:hover": { color: "#E8913A" },
                      }}
                    >
                      {p.label}
                    </Typography>
                  )}
                </NavLink>
              ))}
            </Box>

            <Button
              component={Link}
              to="/paintcalculator"
              variant="contained"
              color="secondary"
              sx={{ display: { xs: "none", md: "inline-flex" } }}
            >
              Get Estimate
            </Button>

            <IconButton
              edge="end"
              onClick={() => setMobileOpen(true)}
              sx={{
                display: { md: "none" },
                color: scrolled ? "primary.main" : "common.white",
              }}
              aria-label="Open menu"
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          sx: { width: 280, backgroundColor: "#F7F8FA", p: 2 },
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1 }}>
          <IconButton onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <CloseIcon />
          </IconButton>
        </Box>
        <List>
          {pages.map((p) => (
            <ListItemButton
              key={p.path}
              component={Link}
              to={p.path}
              onClick={() => setMobileOpen(false)}
              sx={{ borderRadius: 2, mb: 0.5 }}
            >
              <ListItemText
                primary={p.label}
                primaryTypographyProps={{ fontWeight: 600 }}
              />
            </ListItemButton>
          ))}
        </List>
        <Button
          component={Link}
          to="/paintcalculator"
          variant="contained"
          color="secondary"
          fullWidth
          sx={{ mt: 2 }}
          onClick={() => setMobileOpen(false)}
        >
          Get Estimate
        </Button>
      </Drawer>
    </>
  );
}

export default Navbar;
