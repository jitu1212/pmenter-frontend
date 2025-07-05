import React from "react";
import {
    Container,
    Box,
    Typography,
    TextField,
    Button,
    Snackbar,
    Alert,
} from "@mui/material";
import axios from "axios";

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

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(`${process.env.REACT_APP_MY_API}/api/contact`, form);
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
        }
    };

    return (
        <Container maxWidth="lg" sx={{ mt: 6, mb: 6 }}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    minHeight: { xs: "auto", md: 500 },
                    borderRadius: 2,
                    overflow: "hidden",
                    boxShadow: 4,
                }}
            >
                {/* Left: Contact Form */}
                <Box
                    sx={{
                        flex: 1,
                        p: { xs: 3, sm: 5 },
                        backgroundColor: "#f5f5f5",
                    }}
                >
                    <Typography variant="h4" gutterBottom>
                        Contact Us
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 2 }}>
                        We're here to help. Fill out the form and we'll get back to you as soon as possible.
                    </Typography>
                    <Box component="form" onSubmit={handleSubmit} noValidate>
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
                            type="submit"
                            fullWidth
                            sx={{ mt: 3 }}
                        >
                            Submit
                        </Button>
                    </Box>
                </Box>

                {/* Right: Google Map */}
                <Box
                    sx={{
                        flex: 1,
                        minHeight: { xs: 300, md: "100%" },
                        position: "relative",
                    }}
                >
                    <iframe
                        title="PM Painters Location"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.313225221762!2d72.55122107514255!3d23.08562697912958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e83d0241c429d%3A0x3c320d28eb95d473!2spm.painters!5e0!3m2!1sen!2sin!4v1751126628223!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </Box>
            </Box>

            {/* Snackbar for feedback */}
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
        </Container>
    );
};

export default ContactSection;
