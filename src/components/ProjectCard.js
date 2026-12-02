import React, { useState } from "react";
import { Box, Typography, Dialog, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const getInitialsImage = (name) => {
  if (!name) return "";
  const initials = name
    .split(" ")
    .map((word) => word[0]?.toUpperCase())
    .join("")
    .slice(0, 2);
  return `https://ui-avatars.com/api/?name=${initials}&background=0B1F3A&color=fff&bold=true`;
};

const formatDate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const ProjectCard = ({ project }) => {
  const [open, setOpen] = useState(false);
  const image = project.photo || getInitialsImage(project.clientName);
  const services = Array.isArray(project.services) ? project.services : [];

  return (
    <>
      <Box
        className="media-lift"
        onClick={() => setOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setOpen(true);
        }}
        sx={{
          position: "relative",
          height: { xs: 280, md: 320 },
          borderRadius: 2,
          overflow: "hidden",
          cursor: "pointer",
          backgroundColor: "primary.dark",
        }}
      >
        <Box
          component="img"
          src={image}
          alt={project.clientName}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.45s ease",
            ".media-lift:hover &": {
              transform: "scale(1.04)",
            },
            "@media (prefers-reduced-motion: reduce)": {
              transition: "none",
              ".media-lift:hover &": { transform: "none" },
            },
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(6,20,39,0.05) 30%, rgba(6,20,39,0.88) 100%)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            p: 2.25,
            color: "common.white",
          }}
        >
          <Typography variant="h6" sx={{ mb: 0.5, fontSize: "1.1rem" }}>
            {project.clientName}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "rgba(255,255,255,0.78)",
              mb: services.length ? 1 : 0,
              display: "-webkit-box",
              WebkitLineClamp: 1,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {project.address}
          </Typography>
          {services.length > 0 && (
            <Typography
              variant="caption"
              sx={{
                color: "secondary.light",
                fontWeight: 600,
                letterSpacing: "0.02em",
              }}
            >
              {services.slice(0, 3).join(" · ")}
              {services.length > 3 ? " +" : ""}
            </Typography>
          )}
        </Box>
      </Box>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <Box sx={{ position: "relative" }}>
          <IconButton
            onClick={() => setOpen(false)}
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              zIndex: 2,
              color: "common.white",
              backgroundColor: "rgba(0,0,0,0.45)",
              "&:hover": { backgroundColor: "rgba(0,0,0,0.65)" },
            }}
          >
            <CloseIcon />
          </IconButton>
          <Box
            component="img"
            src={image}
            alt={project.clientName}
            sx={{ width: "100%", maxHeight: 420, objectFit: "cover" }}
          />
          <Box sx={{ p: { xs: 2.5, md: 3.5 } }}>
            <Typography variant="h5" sx={{ mb: 0.75 }}>
              {project.clientName}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              {project.address}
            </Typography>
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              Start: {formatDate(project.startDate)}
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Completed: {formatDate(project.completionDate)}
            </Typography>
            {services.length > 0 && (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Services: {services.join(", ")}
              </Typography>
            )}
            {project.video && (
              <Box
                component="video"
                controls
                muted
                playsInline
                src={project.video}
                sx={{ width: "100%", borderRadius: 1.5, mt: 1 }}
              />
            )}
          </Box>
        </Box>
      </Dialog>
    </>
  );
};

export default ProjectCard;
