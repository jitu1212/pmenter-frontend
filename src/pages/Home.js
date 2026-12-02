import React, { useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import axios from "axios";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import Reveal from "../components/Reveal";
import showcaseServices from "../data/showcaseServices";

const COMPANY_ID =
  process.env.REACT_APP_COMPANY_ID || "686154b5cbe093c404c97c5b";

const trustPoints = [
  {
    title: "Since 2003",
    text: "Two decades of residential and commercial painting across Ahmedabad.",
  },
  {
    title: "Premium materials",
    text: "Trusted brands and finishes chosen for durability and clean color.",
  },
  {
    title: "Clear pricing",
    text: "Transparent estimates with no surprise add-ons on site.",
  },
  {
    title: "On-time delivery",
    text: "Scheduled crews and tidy workmanship from prep to final coat.",
  },
];

function Home() {
  const [services, setServices] = useState(showcaseServices);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_MY_API}/api/services/${COMPANY_ID}`)
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setServices(
            res.data.map((s) => ({
              title: s.title,
              description: s.description || "",
              image: s.icon || showcaseServices[0].image,
            }))
          );
        }
      })
      .catch(() => {
        setServices(showcaseServices);
      });
  }, []);

  return (
    <Box>
      <PageHero
        brand="PM Enterprise"
        title="Quality painting that lasts beyond the first look"
        subtitle="Interior, exterior, polish, and waterproofing for homes and workplaces — finished with care since 2003."
        video="https://res.cloudinary.com/dcyszo7yw/video/upload/v1751559978/o1f1xuvwczqrqmvp3my8.mp4"
        primaryCta={{ label: "Get Estimate", to: "/paintcalculator" }}
        secondaryCta={{ label: "View Projects", to: "/projects" }}
      />

      <Section
        eyebrow="What we offer"
        title="Services built for clean, lasting finishes"
        subtitle="From surface prep to final coat, we handle the work that makes paint perform."
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "repeat(4, 1fr)",
            },
            gap: { xs: 2.5, md: 3 },
          }}
        >
          {services.slice(0, 4).map((service, index) => (
            <Reveal key={`${service.title}-${index}`} delay={index * 80}>
              <Box
                className="media-lift"
                component={RouterLink}
                to="/services"
                sx={{
                  display: "block",
                  textDecoration: "none",
                  color: "inherit",
                  height: "100%",
                  overflow: "hidden",
                  borderRadius: 2,
                  backgroundColor: "background.paper",
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Box
                  component="img"
                  src={service.image || service.icon}
                  alt={service.title}
                  sx={{
                    width: "100%",
                    height: 160,
                    objectFit: "cover",
                  }}
                />
                <Box sx={{ p: 2.25 }}>
                  <Typography
                    variant="h6"
                    sx={{ fontSize: "1.05rem", mb: 0.75 }}
                  >
                    {service.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {service.description}
                  </Typography>
                </Box>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Section>

      <Section
        eyebrow="Why homeowners choose us"
        title="Trusted craft, honest process"
        subtitle="We show up prepared, protect your space, and leave finishes you can live with for years."
        sx={{ backgroundColor: "#EEF1F5" }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: { xs: 3, md: 4 },
          }}
        >
          {trustPoints.map((point, index) => (
            <Reveal key={point.title} delay={index * 70}>
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  py: 1,
                  borderTop: index < 2 ? "none" : undefined,
                }}
              >
                <Box
                  sx={{
                    width: 4,
                    flexShrink: 0,
                    borderRadius: 1,
                    backgroundColor: "secondary.main",
                  }}
                />
                <Box>
                  <Typography variant="h6" sx={{ mb: 0.75 }}>
                    {point.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {point.text}
                  </Typography>
                </Box>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Section>

      <Section dark>
        <Reveal>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { md: "center" },
              justifyContent: "space-between",
              gap: 3,
            }}
          >
            <Box sx={{ maxWidth: 560 }}>
              <Typography
                variant="h3"
                sx={{ fontSize: { xs: "1.7rem", md: "2.2rem" }, mb: 1.25 }}
              >
                Ready for a fresh finish?
              </Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.75)" }}>
                Tell us about your space — we will help you plan colors, coats,
                and budget with a clear next step.
              </Typography>
            </Box>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
              <Button
                component={RouterLink}
                to="/contact"
                variant="contained"
                color="secondary"
                size="large"
              >
                Contact Us
              </Button>
              <Button
                component={RouterLink}
                to="/paintcalculator"
                variant="outlined"
                size="large"
                sx={{
                  color: "common.white",
                  borderColor: "rgba(255,255,255,0.45)",
                  "&:hover": {
                    borderColor: "common.white",
                    backgroundColor: "rgba(255,255,255,0.08)",
                  },
                }}
              >
                Try Calculator
              </Button>
            </Box>
          </Box>
        </Reveal>
      </Section>
    </Box>
  );
}

export default Home;
