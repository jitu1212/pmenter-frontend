import React from "react";
import { Box, Button, Container, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

function PageHero({
  brand = "PM Enterprise",
  title,
  subtitle,
  image,
  video,
  primaryCta,
  secondaryCta,
  compact = false,
}) {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        minHeight: compact
          ? { xs: 280, md: 360 }
          : { xs: "78vh", sm: "85vh", md: "92vh" },
        display: "flex",
        alignItems: "flex-end",
        overflow: "hidden",
        backgroundColor: "primary.dark",
      }}
    >
      {video ? (
        <Box
          component="video"
          autoPlay
          muted
          loop
          playsInline
          src={video}
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        <Box
          component="img"
          src={image}
          alt=""
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      )}

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(6,20,39,0.25) 0%, rgba(6,20,39,0.55) 45%, rgba(6,20,39,0.88) 100%)",
        }}
      />

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 1,
          pb: { xs: 5, md: 8 },
          pt: { xs: 14, md: 16 },
        }}
      >
        <Typography
          className="hero-animate"
          variant="h6"
          sx={{
            fontFamily: '"Syne", sans-serif',
            fontWeight: 700,
            color: "common.white",
            mb: 1.5,
            fontSize: { xs: "1.15rem", md: "1.35rem" },
          }}
        >
          {brand}
        </Typography>

        <Typography
          className="hero-animate-delay"
          variant="h1"
          sx={{
            color: "common.white",
            fontSize: { xs: "2.1rem", sm: "2.75rem", md: "3.5rem" },
            lineHeight: 1.1,
            maxWidth: 720,
            mb: 2,
          }}
        >
          {title}
        </Typography>

        {subtitle && (
          <Typography
            className="hero-animate-delay"
            variant="body1"
            sx={{
              color: "rgba(255,255,255,0.85)",
              fontSize: { xs: "1rem", md: "1.15rem" },
              maxWidth: 520,
              mb: 3.5,
              lineHeight: 1.6,
            }}
          >
            {subtitle}
          </Typography>
        )}

        {(primaryCta || secondaryCta) && (
          <Box
            className="hero-animate-delay-2"
            sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}
          >
            {primaryCta && (
              <Button
                component={RouterLink}
                to={primaryCta.to}
                variant="contained"
                color="secondary"
                size="large"
              >
                {primaryCta.label}
              </Button>
            )}
            {secondaryCta && (
              <Button
                component={RouterLink}
                to={secondaryCta.to}
                variant="outlined"
                size="large"
                sx={{
                  color: "common.white",
                  borderColor: "rgba(255,255,255,0.55)",
                  "&:hover": {
                    borderColor: "common.white",
                    backgroundColor: "rgba(255,255,255,0.08)",
                  },
                }}
              >
                {secondaryCta.label}
              </Button>
            )}
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default PageHero;
