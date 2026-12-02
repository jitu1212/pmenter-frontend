import React from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Snackbar,
  Alert,
  Link as MuiLink,
} from "@mui/material";
import axios from "axios";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import Reveal from "../components/Reveal";

const ContactSection = () => {
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [snackbar, setSnackbar] = React.useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [submitting, setSubmitting] = React.useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await axios.post(`${process.env.REACT_APP_MY_API}/api/contact`, form);
      setSnackbar({
        open: true,
        message: "Thank you! We'll get back to you shortly.",
        severity: "success",
      });
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setSnackbar({
        open: true,
        message: "Failed to send message. Please try again later.",
        severity: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box>
      <PageHero
        compact
        brand="PM Enterprise"
        title="Contact us"
        subtitle="Tell us about your space — we respond quickly with next steps and a clear estimate path."
        image="http://res.cloudinary.com/dcyszo7yw/image/upload/v1751560274/uo8p5u7bbjymylrn66od.jpg"
      />

      <Section
        eyebrow="Get in touch"
        title="Let's plan your finish"
        subtitle="Call for a quick conversation, or send a message and we will follow up."
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "0.9fr 1.1fr" },
            gap: { xs: 4, md: 6 },
            alignItems: "start",
          }}
        >
          <Reveal>
            <Box>
              <Typography variant="h6" sx={{ mb: 1.5 }}>
                Talk to us
              </Typography>
              <MuiLink
                href="tel:+919173286204"
                underline="hover"
                sx={{
                  display: "block",
                  fontSize: { xs: "1.35rem", md: "1.6rem" },
                  fontFamily: '"Syne", sans-serif',
                  fontWeight: 700,
                  color: "primary.main",
                  mb: 0.75,
                }}
              >
                +91 9173286204
              </MuiLink>
              <MuiLink
                href="tel:+919429632019"
                underline="hover"
                sx={{
                  display: "block",
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  color: "primary.light",
                  mb: 2.5,
                }}
              >
                +91 9429632019
              </MuiLink>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
                25 B/4, Gayatri Nagar, Chandlodiya
                <br />
                Ahmedabad, Gujarat 382481
              </Typography>
              <MuiLink
                href="mailto:pmenterprises.painters@gmail.com"
                underline="hover"
                sx={{ color: "secondary.dark", fontWeight: 600 }}
              >
                pmenterprises.painters@gmail.com
              </MuiLink>

              <Box
                sx={{
                  mt: 4,
                  borderRadius: 2,
                  overflow: "hidden",
                  border: "1px solid",
                  borderColor: "divider",
                  minHeight: 240,
                }}
              >
                <iframe
                  title="PM Painters Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.313225221762!2d72.55122107514255!3d23.08562697912958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e83d0241c429d%3A0x3c320d28eb95d473!2spm.painters!5e0!3m2!1sen!2sin!4v1751126628223!5m2!1sen!2sin"
                  width="100%"
                  height="240"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </Box>
            </Box>
          </Reveal>

          <Reveal delay={100}>
            <Box
              component="form"
              onSubmit={handleSubmit}
              noValidate
              sx={{
                p: { xs: 2.5, sm: 3.5 },
                backgroundColor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
              }}
            >
              <Typography variant="h6" sx={{ mb: 0.5 }}>
                Send a message
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Share a few details and we will get back to you soon.
              </Typography>
              <TextField
                fullWidth
                label="Name"
                name="name"
                margin="normal"
                required
                value={form.name}
                onChange={handleChange}
              />
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                margin="normal"
                required
                value={form.email}
                onChange={handleChange}
              />
              <TextField
                fullWidth
                label="Phone"
                name="phone"
                type="tel"
                margin="normal"
                required
                value={form.phone}
                onChange={handleChange}
              />
              <TextField
                fullWidth
                label="Message"
                name="message"
                margin="normal"
                multiline
                rows={4}
                required
                value={form.message}
                onChange={handleChange}
              />
              <Button
                variant="contained"
                color="secondary"
                type="submit"
                fullWidth
                size="large"
                disabled={submitting}
                sx={{ mt: 3, py: 1.4 }}
              >
                {submitting ? "Sending…" : "Submit"}
              </Button>
            </Box>
          </Reveal>
        </Box>
      </Section>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ContactSection;
