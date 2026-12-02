import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import Reveal from "../components/Reveal";

const features = [
  {
    title: "Experienced painters",
    text: "Crews with industry experience across homes, offices, and commercial interiors.",
  },
  {
    title: "Premium materials",
    text: "Long-lasting paints and finishes selected for coverage, washability, and color depth.",
  },
  {
    title: "On-time delivery",
    text: "Clear schedules and tidy site habits so projects finish when we say they will.",
  },
  {
    title: "Transparent pricing",
    text: "Straightforward estimates with no hidden charges after work begins.",
  },
];

export default function WhyUs() {
  const navigate = useNavigate();

  return (
    <Box>
      <PageHero
        compact
        brand="PM Enterprise"
        title="Why choose us"
        subtitle="High-quality painting services designed to protect your walls and exceed expectations."
        image="http://res.cloudinary.com/dcyszo7yw/image/upload/v1751560274/uo8p5u7bbjymylrn66od.jpg"
        primaryCta={{ label: "Get a Free Estimate", to: "/paintcalculator" }}
      />

      <Section
        eyebrow="Our promise"
        title="Craftsmanship you can see in every coat"
        subtitle="From surface prep to final walkthrough, we treat your property with the care of a long-term partner."
      >
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 60}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "220px 1fr" },
                  gap: { xs: 1, md: 4 },
                  py: { xs: 3, md: 3.5 },
                  borderTop: "1px solid",
                  borderColor: "divider",
                  "&:last-of-type": {
                    borderBottom: "1px solid",
                    borderColor: "divider",
                  },
                }}
              >
                <Typography variant="h6">{feature.title}</Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {feature.text}
                </Typography>
              </Box>
            </Reveal>
          ))}
        </Box>

        <Reveal>
          <Box sx={{ mt: 5 }}>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              onClick={() => navigate("/paintcalculator")}
            >
              Get a Free Estimate
            </Button>
          </Box>
        </Reveal>
      </Section>
    </Box>
  );
}
