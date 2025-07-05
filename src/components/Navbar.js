// src/components/Navbar.js
import React, { useEffect } from "react";
import { AppBar, Toolbar, Typography, IconButton, Drawer, List, ListItem, Box } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";

const pages = [
    { label: "Home", path: "/" },
    { label: "Why Us", path: "/why-us" },
    { label: "Projects", path: "/projects" },
    { label: "Services", path: "/services" },
    { label: "Paint Budget Calculator", path: "/paintcalculator" },
    { label: "Contact", path: "/contact" },

];



function Navbar() {
    const [mobileOpen, setMobileOpen] = React.useState(false);
    useEffect(() => {
        const handler = (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'A') {
                window.location.href = "/admin-login";
            }
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, []);
    return (
        <>
            <AppBar position="static" color="primary">
                <Toolbar sx={{ justifyContent: "space-between" }}>
                    <Box component={Link} to="/" sx={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
                        <Box
                            component="img"
                            src="/assets/pmlogo-removebg-preview.png" // Update with actual logo path
                            alt="PM Enterprise Logo"
                            sx={{ height: 40, width: 40, mr: 1 }}
                        />
                        <Typography variant="h6" sx={{ color: "#fff" }}>
                            PM Enterprise
                        </Typography>
                    </Box>

                    <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 3 }}>
                        {pages.map((p) => (
                            <Typography key={p.label} component={Link} to={p.path} sx={{ color: "#fff", textDecoration: "none" }}>
                                {p.label}
                            </Typography>
                        ))}
                    </Box>

                    <IconButton color="inherit" sx={{ display: { sm: "none" } }} onClick={() => setMobileOpen(!mobileOpen)}>
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>

            <Drawer anchor="right" open={mobileOpen} onClose={() => setMobileOpen(false)}>
                <Box sx={{ width: 200 }}>
                    <List>
                        {pages.map((p) => (
                            <ListItem key={p.label} button component={Link} to={p.path} onClick={() => setMobileOpen(false)}>
                                {p.label}
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Drawer>
        </>
    );
}

export default Navbar;
