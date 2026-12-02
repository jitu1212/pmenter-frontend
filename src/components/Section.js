import React from "react";
import { Box, Container, Typography } from "@mui/material";
import Reveal from "./Reveal";

function Section({
  eyebrow,
  title,
  subtitle,
  children,
  maxWidth = "lg",
  sx = {},
  contentSx = {},
  dark = false,
}) {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: dark ? "primary.main" : "transparent",
        color: dark ? "common.white" : "text.primary",
        ...sx,
      }}
    >
      <Container maxWidth={maxWidth}>
        {(eyebrow || title || subtitle) && (
          <Reveal>
            <Box sx={{ mb: { xs: 4, md: 5 }, maxWidth: 720 }}>
              {eyebrow && (
                <Typography
                  variant="overline"
                  sx={{
                    display: "block",
                    mb: 1,
                    letterSpacing: "0.14em",
                    color: dark ? "secondary.light" : "secondary.main",
                    fontWeight: 700,
                  }}
                >
                  {eyebrow}
                </Typography>
              )}
              {title && (
                <Typography
                  variant="h3"
                  component="h2"
                  sx={{
                    fontSize: { xs: "1.75rem", md: "2.35rem" },
                    mb: subtitle ? 1.5 : 0,
                  }}
                >
                  {title}
                </Typography>
              )}
              {subtitle && (
                <Typography
                  variant="body1"
                  sx={{
                    color: dark ? "rgba(255,255,255,0.78)" : "text.secondary",
                    fontSize: { xs: "1rem", md: "1.1rem" },
                    lineHeight: 1.65,
                  }}
                >
                  {subtitle}
                </Typography>
              )}
            </Box>
          </Reveal>
        )}
        <Box sx={contentSx}>{children}</Box>
      </Container>
    </Box>
  );
}

export default Section;
