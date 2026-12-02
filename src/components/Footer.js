import React from "react";
import { Box, Typography, Container, Link as MuiLink } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "Why Us", path: "/why-us" },
  { label: "Projects", path: "/projects" },
  { label: "Services", path: "/services" },
  { label: "Paint Calculator", path: "/paintcalculator" },
  { label: "Contact", path: "/contact" },
];

function Footer() {
  const location = useLocation();
  if (location.pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "primary.main",
        color: "common.white",
        pt: { xs: 6, md: 8 },
        pb: 3,
        mt: "auto",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1.2fr 1fr 1fr",
            },
            gap: { xs: 4, md: 6 },
            pb: 5,
            borderBottom: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <Box>
            <Typography
              variant="h6"
              sx={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, mb: 1.5 }}
            >
              PM Enterprise
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.72)", lineHeight: 1.7, maxWidth: 320 }}
            >
              Interior and exterior painting, wood polish, texture walls, and
              waterproofing in Ahmedabad since 2003.
            </Typography>
          </Box>

          <Box>
            <Typography
              variant="subtitle2"
              sx={{
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                mb: 1.5,
                color: "secondary.light",
              }}
            >
              Contact
            </Typography>
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)", mb: 0.75 }}>
              25 B/4, Gayatri Nagar, Chandlodiya
            </Typography>
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)", mb: 0.75 }}>
              Ahmedabad, Gujarat 382481
            </Typography>
            <MuiLink
              href="tel:+919173286204"
              underline="hover"
              sx={{ display: "block", color: "common.white", mb: 0.5 }}
            >
              +91 9173286204
            </MuiLink>
            <MuiLink
              href="tel:+919429632019"
              underline="hover"
              sx={{ display: "block", color: "common.white", mb: 0.5 }}
            >
              +91 9429632019
            </MuiLink>
            <MuiLink
              href="mailto:pmenterprises.painters@gmail.com"
              underline="hover"
              sx={{ display: "block", color: "common.white", wordBreak: "break-all" }}
            >
              pmenterprises.painters@gmail.com
            </MuiLink>
          </Box>

          <Box>
            <Typography
              variant="subtitle2"
              sx={{
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                mb: 1.5,
                color: "secondary.light",
              }}
            >
              Quick links
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
              {quickLinks.map((item) => (
                <MuiLink
                  key={item.path}
                  component={Link}
                  to={item.path}
                  underline="hover"
                  sx={{ color: "rgba(255,255,255,0.85)", width: "fit-content" }}
                >
                  {item.label}
                </MuiLink>
              ))}
            </Box>
          </Box>
        </Box>

        <Typography
          variant="body2"
          sx={{
            textAlign: "center",
            mt: 3,
            color: "rgba(255,255,255,0.5)",
          }}
        >
          © {new Date().getFullYear()} PM Enterprise. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
