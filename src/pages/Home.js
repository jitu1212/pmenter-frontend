import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Dialog,
  DialogContent,
  IconButton
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Slider from "react-slick";
import axios from "axios";
// const services = [
//   {
//     title: "Interior Painting",
//     image: "https://th.bing.com/th/id/OIP.bsxJSJkO85hgZgcDVBwK3QHaFj?room=1&pid=ImgDetMain",
//     description: "Transform your space with vibrant, professional interior painting. We specialize in high-quality, long-lasting finishes that reflect your style and enhance your home or office."
//   },
//   {
//     title: "Exterior Painting",
//     image: "https://cdn.homedit.com/wp-content/uploads/2019/04/Turquoise-living-room-wall-paint-800x571.jpg",
//     description: "Durable and weather-resistant exterior paints that protect and enhance your"
//   },
//   {
//     title: "Polish & Finishing",
//     image: "http://res.cloudinary.com/dcyszo7yw/image/upload/v1751561877/qhr4anu21fz6woyyxtv2.jpg",
//     description: "Expert polishing for wooden surfaces including doors, windows, and furniture."
//   },
//   {
//     title: "Royal & Premium Colors",
//     image: "http://res.cloudinary.com/dcyszo7yw/image/upload/v1751561256/zq0pw7byjbx5fti2ubew.png",
//     description: "Luxurious Royal and Premium finishes with long-lasting sheen and smoothness."
//   },
//   {
//     title: "Texture & Designer Walls",
//     image: "http://res.cloudinary.com/dcyszo7yw/image/upload/v1751561150/aet07r1de1zaabbctuyl.png",
//     description: "Add personality with texture coatings and custom-designed wall finishes."
//   },
//   {
//     title: "Waterproof & Damp Proof Coating",
//     image: "http://res.cloudinary.com/dcyszo7yw/image/upload/v1751560997/zov79kl6s0ehebcaejyd.jpg",
//     description: "Protect your exterior walls with waterproof coatings to resist moisture and dampness."
//   }
// ];


function Home() {
  const [open, setOpen] = useState(false);
  const [services, setServices] = useState([])
  const [selectedImage, setSelectedImage] = useState(null);
  const navigate = useNavigate()
  const handleOpen = (image) => {
    setSelectedImage(image);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedImage(null);
  };


  const carouselItems = [
    { type: "video", src: "https://res.cloudinary.com/dcyszo7yw/video/upload/v1751559978/o1f1xuvwczqrqmvp3my8.mp4" },
    { type: "image", src: "http://res.cloudinary.com/dcyszo7yw/image/upload/v1751560274/uo8p5u7bbjymylrn66od.jpg" },
    { type: "video", src: "http://res.cloudinary.com/dcyszo7yw/video/upload/v1751560208/a5vrxmri3fwnrrkmysg9.mp4" },
    { type: "imgae", src: "http://res.cloudinary.com/dcyszo7yw/image/upload/v1751561495/l6ym4vowg2qvkoztdazt.jpg" }
  ];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 5000,
    slidesToShow: 1,
    slidesToScroll: 1,
  };


  useEffect(() => {
    const token = localStorage.getItem('token');
    console.log(token, "check");

    axios({
      method: "GET",
      url: `${process.env.REACT_APP_MY_API}/api/services`,
      headers: {
        Authorization: `Bearer ${token}` // ✅ Fix here
      }
    })
      .then((res) => {
        setServices(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch services:", err);
      });
  }, []);



  return (
    <>
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: 400, sm: 500, md: 600 },
          overflow: "hidden",
          mb: 4,
        }}
      >
        <Slider {...settings}>
          {carouselItems.map((item, index) => (
            <Box key={index} sx={{ width: "100%", height: "100%" }}>
              {item.type === "video" ? (
                <Box sx={{ width: "100%", height: "100%" }}>
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  >
                    <source src={item.src} type="video/mp4" />
                  </video>
                </Box>
              ) : (
                <img
                  src={item.src}
                  alt={`Slide ${index + 1}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              )}
            </Box>

          ))}
        </Slider>

        {/* 🔤 Overlay Text */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            bgcolor: "rgba(0, 0, 0, 0.4)", // translucent black background
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            px: 2,
            textAlign: "center",
            color: "#fff",
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              fontSize: { xs: "1.5rem", sm: "2.5rem", md: "3.5rem" },
              mb: 1,
            }}
          >
            Welcome to PM Enterprise
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontSize: { xs: "1rem", sm: "1.2rem", md: "1.5rem" },
              maxWidth: "80%",
              mb: 2,
            }}
          >
            Quality Painting & Finishing Services Since 2003
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="large"
            sx={{ fontSize: { xs: "0.8rem", md: "1rem" } }}
            onClick={() => navigate('/services')}
          >
            Explore Our Services
          </Button>
        </Box>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 4 }}>

        <Typography variant="h4" align="center" gutterBottom>
          What We Offer
        </Typography>
        <Grid container spacing={4} sx={{ my: 4 }}>
          {services.map((service, index) => (
            <Grid item xs={6} sm={6} md={6} key={index}>
              <Card
                onClick={() => handleOpen(service.icon)}
                sx={{ maxWidth: 345 }}
              >
                <CardMedia
                  component="img"
                  image={service.icon}
                  alt={service.title}
                  sx={{
                    height: 150, // Always same height for image
                    width: "100%",
                    objectFit: "cover",
                  }}
                />
                <CardContent
                  sx={{
                    height: 150, // Lock content area (330 - 180 image)
                    p: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                  }}
                >
                  <Typography variant="h6" gutterBottom noWrap marginBottom={0}>
                    {service.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {service.description}
                  </Typography>
                </CardContent>
              </Card>

            </Grid>
          ))}
        </Grid>




        {/* Modal Dialog for Image */}
        <Dialog open={open} onClose={handleClose} maxWidth="md">
          <DialogContent sx={{ position: "relative", p: 0 }}>
            <IconButton
              onClick={handleClose}
              sx={{ position: "absolute", top: 8, right: 8, zIndex: 2, color: "#fff", background: "rgba(0,0,0,0.5)" }}
            >
              <CloseIcon />
            </IconButton>
            <img
              src={selectedImage}
              alt="Enlarged"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </DialogContent>
        </Dialog>
      </Container>
    </>
  );
}

export default Home;
