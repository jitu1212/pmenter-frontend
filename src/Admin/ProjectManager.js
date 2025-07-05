import { React, useEffect, useState } from 'react';
import {
    TextField, Button, Typography, Paper, Grid, CircularProgress, Autocomplete,
} from '@mui/material';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

import axios from 'axios';
const ProjectManager = () => {
    const [selectedServices, setSelectedServices] = useState([]);
    const [project, setProject] = useState({
        clientName: '',
        address: '',
        startDate: '',
        completionDate: '',
        services: "",
        photo: '',
        video: '',
    });
    const [services, setService] = useState([])
    const [loading1, setLoading1] = useState(false); // image loader
    const [loading2, setLoading2] = useState(false); // video loader
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const handleChange = (e) => {
        setProject({ ...project, [e.target.name]: e.target.value });
    };



    const handleSubmit = () => {
        const selectedTitles = selectedServices.map(service => service.title);

        axios({
            method: "POST",
            url: `${process.env.REACT_APP_MY_API}/api/projects`,
            data: { ...project, services: selectedTitles }
        }).then((res) => {
            setSnackbarOpen(true)

            // ✅ Reset form
            setProject({
                clientName: '',
                address: '',
                startDate: '',
                completionDate: '',
                services: '',
                photo: '',
                video: '',
            });

            // ✅ Reset selected services (assuming it's a useState variable too)
            setSelectedServices([]);

        }).catch((err) => {
            console.warn(err);
        });
    };



    useEffect(() => {
        const token = localStorage.getItem("token")
        axios({
            method: "GET",
            url: `${process.env.REACT_APP_MY_API}/api/services`,
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then((res) => {
            setService(res.data)
        }).catch((err) => {
            console.warn(err)
        })
    }, [])
    const uploadToCloudinary = async (file, type = 'image') => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET);

        const resourceType = type === 'video' ? 'video' : 'image';

        // Set loading based on type
        if (type === 'video') {
            setLoading2(true);
        } else {
            setLoading1(true);
        }

        try {
            const res = await axios.post(
                `https://api.cloudinary.com/v1_1/${process.env.REACT_APP_CLOUDINARY_CLOUD_NAME}/${resourceType}/upload`,
                formData
            );
            return res.data.secure_url;
        } catch (err) {
            console.error('Upload Error:', err);
            return '';
        } finally {
            if (type === 'video') {
                setLoading2(false);
            } else {
                setLoading1(false);
            }
        }
    };

    const handleImageUpload = async (e) => {
        const url = await uploadToCloudinary(e.target.files[0], 'image');
        setProject((prev) => ({ ...prev, photo: url }));
    };

    const handleVideoUpload = async (e) => {
        const url = await uploadToCloudinary(e.target.files[0], 'video');
        setProject((prev) => ({ ...prev, video: url }));
    };


    return (
        <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Add New Project</Typography>
            <Grid container spacing={2} mt={1}>
                <Grid item xs={12} sm={6}>
                    <TextField fullWidth name="clientName" label="Client Name" value={project.clientName} onChange={handleChange} />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField fullWidth name="address" label="Address" value={project.address} onChange={handleChange} />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField type="date" fullWidth name="startDate" label="Start Date" value={project.startDate} InputLabelProps={{ shrink: true }} onChange={handleChange} />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField type="date" fullWidth name="completionDate" label="Completion Date" value={project.completionDate} InputLabelProps={{ shrink: true }} onChange={handleChange} />
                </Grid>
                <Grid item xs={12}>
                    <Autocomplete
                        multiple
                        options={services} // array of { _id, title }
                        getOptionLabel={(option) => option.title}
                        isOptionEqualToValue={(option, value) => option._id === value._id}
                        value={selectedServices}
                        onChange={(event, newValue) => {
                            setSelectedServices(newValue); // newValue is array of objects
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Select Services"
                                placeholder="Start typing..."
                                fullWidth
                            />
                        )}
                    />
                </Grid>

                <Grid item xs={12}>
                    <Typography>Upload Image</Typography>
                    <input type="file" accept="image/*" onChange={handleImageUpload} />
                    {loading1 && <CircularProgress size={24} />}
                    {project.photo && <img src={project.photo} alt="Product" style={{ width: '100px', marginTop: '10px' }} />}
                </Grid>

                <Grid item xs={12}>
                    <Typography>Upload Video</Typography>
                    <input type="file" accept="video/*" onChange={handleVideoUpload} />
                    {loading2 && <CircularProgress size={24} />}
                    {project.video && <video controls width="200" src={project.video} style={{ marginTop: '10px' }} />}
                </Grid>
            </Grid>
            <Snackbar
                open={snackbarOpen}
                color='primary'
                autoHideDuration={3000}
                onClose={() => setSnackbarOpen(false)}
                message="Project added successfully!"
            />


            <Button variant="contained" sx={{ mt: 2 }} onClick={handleSubmit}>Add Project</Button>
        </Paper>
    );
};

export default ProjectManager;
