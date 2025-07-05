import React from 'react';
import {
    Card, CardMedia, CardContent, Typography, Grid, Chip, Box
} from '@mui/material';
import axios from "axios"


const getInitialsImage = (name) => {
    if (!name) return '';
    const initials = name
        .split(' ')
        .map(word => word[0]?.toUpperCase())
        .join('')
        .slice(0, 2); // e.g., "Jitu Yadav" => "JY"

    // Generate a dummy image URL using a service like ui-avatars
    return `https://ui-avatars.com/api/?name=${initials}&background=random&color=fff&bold=true`;
};
const PEXELS_API_KEY = "YuawICgN5llwD0CkFnjz1B5dqYaNwzWaBKVGeoQYs3VKbtKKPJg4V8fRw"; // Replace with your actual API key

const paintingKeywords = [
    "wall painting",
    "interior painting",
    "home renovation",
    "painting wall with roller",
    "house painting",
    "blue wall paint",
    "room painting"
];

// const getFallbackVideo = async () => {
//     const randomKeyword = paintingKeywords[Math.floor(Math.random() * paintingKeywords.length)];

//     try {
//         const response = await axios.get(
//             `https://api.pexels.com/videos/search?query=${encodeURIComponent(randomKeyword)}&per_page=3`,
//             {
//                 headers: {
//                     Authorization: PEXELS_API_KEY,
//                 }
//             }
//         );

//         const videos = response.data.videos;
//         if (videos.length > 0) {
//             const selected = videos[Math.floor(Math.random() * videos.length)];
//             const videoFile =
//                 selected.video_files.find(v => v.quality === "sd" || v.quality === "hd") ||
//                 selected.video_files[0];

//             return videoFile.link;
//         }

//         // fallback if no result
//         return "https://cdn.pixabay.com/vimeo/259574136/House%20Painting%20%26%20Remodeling-11995.mp4";
//     } catch (error) {
//         console.error("Error fetching fallback video:", error);
//         return "https://cdn.pixabay.com/vimeo/259574136/House%20Painting%20%26%20Remodeling-11995.mp4";
//     }
// };

const ProjectCard = ({ project }) => {
    return (
        <Card sx={{ maxWidth: 500, m: 2, boxShadow: 4, borderRadius: 3 }}>
            <CardMedia
                component="img"
                height="200"
                image={project.photo || getInitialsImage(project.clientName)}
                alt="Project Photo"
            />
            <CardContent>
                <Typography variant="h6">{project.clientName}</Typography>
                <Typography variant="body2" color="text.secondary">{project.address}</Typography>
                <Box mt={1}>
                    <Typography variant="body2">Start Date: {project.startDate}</Typography>
                    <Typography variant="body2">Completion Date: {project.completionDate}</Typography>
                </Box>
                <Box mt={1} display="flex" gap={1} flexWrap="wrap">
                    {project.services.map((service, index) => (
                        <Chip key={index} label={service} size="small" color="primary" />
                    ))}
                </Box>
                <Box mt={2}>
                    <video width="100%" height="200" controls autoPlay muted loop>
                        <source
                            src={project.video}
                            type="video/mp4"
                        />
                        Your browser does not support the video tag.
                    </video>
                </Box>

            </CardContent>
        </Card>
    );
};

export default ProjectCard;
