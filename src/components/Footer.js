// src/components/Footer.js
import React from "react";
import { Box, Typography, Container, Grid, Link } from "@mui/material";

function Footer() {
  return (
    <Box sx={{ py: 5, backgroundColor: "#0f172a", color: "#fff", mt: 6 }}>
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>PM Enterprise</Typography>
            <Typography variant="body2" >
              Expert in Interior & Exterior Painting, Wood Polish, and Finishing since 2003.
            </Typography>
            <Typography variant="body2" >
              Also offering Texture Walls, Waterproofing, and Customized Color Matching.
            </Typography>

          </Grid>

          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>Contact</Typography>
            <Typography variant="body2">25 B/4, Gayatri Nagar, Chandlodiya</Typography>
            <Typography variant="body2">Ahmedabad, Gujarat 382481</Typography>
            <Typography variant="body2">Phone: +91 9173286204 / 9429632019</Typography>
            <Typography variant="body2">Email: pmenterprises.painters@gmail.com</Typography>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>Quick Links</Typography>
            <Link href="/" underline="hover" color="inherit">Home</Link><br />
            <Link href="/why-us" underline="hover" color="inherit">Why-us</Link><br />
            <Link href="/services" underline="hover" color="inherit">Services</Link><br />
            <Link href="/paintcalculator" underline="hover" color="inherit">Paintcalculator</Link><br />
            <Link href="/contact" underline="hover" color="inherit">Contact</Link><br />
            <Link href="/admin-login" underline="hover" color="inherit">Admin</Link><br />
          </Grid>
        </Grid>


        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Typography variant="body2" color="gray">
            © {new Date().getFullYear()} PM Enterprise. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
