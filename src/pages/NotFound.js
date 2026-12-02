import React from "react";
import { Box, Button, Container, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

function NotFound() {
  return (
    <Box
      sx={{
        minHeight: { xs: "70vh", md: "78vh" },
        display: "flex",
        alignItems: "center",
        background:
          "linear-gradient(180deg, #EEF1F5 0%, #F7F8FA 55%, #F7F8FA 100%)",
        pt: { xs: 12, md: 14 },
        pb: { xs: 8, md: 10 },
      }}
    >
      <Container maxWidth="sm" sx={{ textAlign: "center" }}>
        <Typography
          className="hero-animate"
          variant="overline"
          sx={{
            display: "block",
            letterSpacing: "0.16em",
            color: "secondary.main",
            fontWeight: 700,
            mb: 1.5,
          }}
        >
          Page not found
        </Typography>
        <Typography
          className="hero-animate-delay"
          variant="h1"
          sx={{
            fontSize: { xs: "4.5rem", md: "6rem" },
            lineHeight: 1,
            color: "primary.main",
            mb: 2,
          }}
        >
          404
        </Typography>
        <Typography
          className="hero-animate-delay"
          variant="h4"
          sx={{
            fontSize: { xs: "1.4rem", md: "1.75rem" },
            mb: 1.5,
          }}
        >
          This wall is still blank
        </Typography>
        <Typography
          className="hero-animate-delay"
          variant="body1"
          color="text.secondary"
          sx={{ mb: 4, lineHeight: 1.7 }}
        >
          The page you requested does not exist or may have moved. Head home or
          get a painting estimate instead.
        </Typography>
        <Box
          className="hero-animate-delay-2"
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1.5,
            justifyContent: "center",
          }}
        >
          <Button
            component={RouterLink}
            to="/"
            variant="contained"
            color="secondary"
            size="large"
          >
            Back to home
          </Button>
          <Button
            component={RouterLink}
            to="/paintcalculator"
            variant="outlined"
            color="primary"
            size="large"
          >
            Get estimate
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default NotFound;
