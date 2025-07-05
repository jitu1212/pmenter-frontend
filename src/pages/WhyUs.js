import React from "react";
import {
    Box,
    Card,
    CardContent,
    Typography,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Button,
    Container,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useNavigate } from "react-router-dom";

export default function WhyUsCard() {
    const features = [
        "Expert Painters with industry experience",
        "Premium, long-lasting paint materials",
        "On-time project delivery with quality",
        "Transparent pricing with no hidden charges",
    ];
    const navigate = useNavigate()

    return (
        <Container
            maxWidth="sm"
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: 4,
            }}
        >
            <Card
                sx={{
                    p: 4,
                    borderRadius: 4,
                    boxShadow: 4,
                    width: "100%",
                    textAlign: "center",
                    backgroundColor: "#ffffff",
                }}
            >
                <CardContent>
                    <Typography variant="h4" gutterBottom fontWeight="bold">
                        Why Choose PM Enterprise?
                    </Typography>
                    <Typography variant="body1" color="text.secondary" mb={3}>
                        We provide high-quality painting services designed to exceed your expectations.
                    </Typography>

                    <List>
                        {features.map((feature, index) => (
                            <ListItem key={index} disableGutters>
                                <ListItemIcon>
                                    <CheckCircleIcon color="primary" />
                                </ListItemIcon>
                                <ListItemText primary={feature} />
                            </ListItem>
                        ))}
                    </List>

                    <Box mt={4}>
                        <Button variant="contained" color="primary" size="large" onClick={() => navigate('/paintcalculator')}>
                            Get a Free Estimate
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Container>
    );
}
