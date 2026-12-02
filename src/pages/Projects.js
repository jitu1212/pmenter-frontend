import React, { useEffect, useState } from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import axios from "axios";
import ProjectCard from "../components/ProjectCard";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import Reveal from "../components/Reveal";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios({
      method: "GET",
      url: `${process.env.REACT_APP_MY_API}/api/projects`,
    })
      .then((res) => {
        setProjects(res.data?.data || []);
      })
      .catch((err) => {
        console.warn(err);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box>
      <PageHero
        compact
        brand="PM Enterprise"
        title="Our projects"
        subtitle="Recent interiors and exteriors finished for homeowners and businesses across Ahmedabad."
        image="http://res.cloudinary.com/dcyszo7yw/image/upload/v1751561495/l6ym4vowg2qvkoztdazt.jpg"
        primaryCta={{ label: "Start Your Project", to: "/contact" }}
      />

      <Section
        eyebrow="Gallery"
        title="Proof on the wall"
        subtitle="Browse completed work — tap a project for dates, services, and detail."
      >
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress color="primary" />
          </Box>
        ) : projects.length === 0 ? (
          <Typography color="text.secondary">
            Projects will appear here once they are published.
          </Typography>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
                md: "repeat(3, 1fr)",
              },
              gap: { xs: 2, md: 3 },
            }}
          >
            {projects.map((project, index) => (
              <Reveal key={project._id || index} delay={(index % 3) * 70}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </Box>
        )}
      </Section>
    </Box>
  );
};

export default Projects;
