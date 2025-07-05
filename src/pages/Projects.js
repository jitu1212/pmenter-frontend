import React, { useEffect, useState } from 'react';
import { Grid, Box, Container, Typography } from '@mui/material';
import ProjectCard from '../components/ProjectCard';
import axios from 'axios';

const Projects = () => {
    const [project, setProject] = useState([])


    useEffect(() => {
        axios({
            method: "GET",
            url: `${process.env.REACT_APP_MY_API}/api/projects`,

        }).then((res) => {
            console.log(res.data)
            setProject(res.data.data)
        }).catch((err) => {
            console.warn(err)
        })
    }, [])
    return (
        <Box sx={{ width: '100%' }}>
            <Container sx={{ mt: 2 }} maxWidth={false}>
                <Typography variant="h4" gutterBottom>
                    Our Projects
                </Typography>
                <Grid container spacing={1}>
                    {project.map((project) => (
                        <Grid item xs={12} sm={6} md={4} key={project.id}>
                            <ProjectCard project={project} />
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>

    );
};




export default Projects;
