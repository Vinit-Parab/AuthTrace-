import { Box, Avatar, Typography, Button, Grid, Card, CardContent, Divider } from '@mui/material';
import { Person, Description, Work, Language, LocationOn, ArrowBack } from '@mui/icons-material';
import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import useAuth from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const [name, setName] = useState([]);
    const [description, setDescription] = useState([]);
    const [role, setRole] = useState([]);
    const [website, setWebsite] = useState([]);
    const [location, setLocation] = useState([]);


    const { auth } = useAuth()
    const navigate = useNavigate()

    const handleBack = () => {
        navigate('/login')
    }

    const handleData = useCallback(async () => {
        await axios.get(`http://localhost:5001/profile/${auth.user}`)
            .then(res => {
                console.log(JSON.stringify(res?.data[0]));
                setName(res?.data[0].name);
                setDescription(res?.data[0].description);
                setRole(res.data[0].role);
                setWebsite(res?.data[0].website);
                setLocation(res?.data[0].location);
            })
    }, [auth.user]);

    useEffect(() => {
        handleData();
    }, [handleData]);

    return (
        <Box sx={{
            backgroundColor: '#1976d2',
            minHeight: "100vh",
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 2,
        }}>
            <Card sx={{
                maxWidth: 900,
                width: '100%',
                minHeight: '70vh',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                borderRadius: 3,
                overflow: 'hidden',
            }}>
                <Box sx={{
                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                    padding: 3,
                    textAlign: 'center',
                }}>
                    <Avatar
                        sx={{
                            width: 120,
                            height: 120,
                            margin: "auto",
                            marginBottom: 2,
                            backgroundColor: "#fff",
                            color: "#4facfe",
                            fontSize: '3rem',
                            boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
                        }}
                    >
                        {name[0]}
                    </Avatar>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 'bold' }}>
                        {name}
                    </Typography>
                </Box>
                <CardContent sx={{ padding: 4 }}>
                    <Typography variant="h6" sx={{ marginBottom: 2, color: '#333' }}>
                        Profile Information
                    </Typography>
                    <Divider sx={{ marginBottom: 2 }} />
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: 1 }}>
                                <Person sx={{ marginRight: 1, color: '#4facfe' }} />
                                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                    Name:
                                </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ marginLeft: 4 }}>
                                {name}
                            </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: 1 }}>
                                <Work sx={{ marginRight: 1, color: '#4facfe' }} />
                                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                    Role:
                                </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ marginLeft: 4 }}>
                                {role}
                            </Typography>
                        </Grid>
                        <Grid item xs={12}>
                            <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: 1 }}>
                                <Description sx={{ marginRight: 1, color: '#4facfe' }} />
                                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                    Description:
                                </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ marginLeft: 4 }}>
                                {description}
                            </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: 1 }}>
                                <Language sx={{ marginRight: 1, color: '#4facfe' }} />
                                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                    Website:
                                </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ marginLeft: 4 }}>
                                {website}
                            </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: 1 }}>
                                <LocationOn sx={{ marginRight: 1, color: '#4facfe' }} />
                                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                    Location:
                                </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ marginLeft: 4 }}>
                                {location}
                            </Typography>
                        </Grid>
                    </Grid>
                    <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 3 }}>
                        <Button
                            variant="contained"
                            startIcon={<ArrowBack />}
                            onClick={handleBack}
                            sx={{
                                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                color: '#fff',
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)',
                                },
                                borderRadius: 2,
                                padding: '10px 20px',
                            }}
                        >
                            Back to Login
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}

export default Profile;
