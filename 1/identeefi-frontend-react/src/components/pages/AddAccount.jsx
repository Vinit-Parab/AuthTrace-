import '../../css/Role.css'
import { TextField, Box, Card, CardContent, Typography, Autocomplete, Button } from '@mui/material';
import React from 'react'
import { useRef, useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const options = ["manufacturer", "supplier", "retailer"]

const AddAccount = () => {
    const [user, setUser] = useState('');
    const [pwd, setPwd] = useState('');
    const [pwd2, setPwd2] = useState('');
    const [role, setRole] = React.useState(options[0])
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [website, setWebsite] = useState('');
    const [location, setLocation] = useState('');
    const [errMsg, setErrMsg] = useState('');
    const [image, setImage] = useState({
        file: [],
        filepreview: null
    });
    
    const errRef = useRef();
    const navigate = useNavigate()

    useEffect(() => {
        setErrMsg('');
    }, [user, pwd]);

    const handleImage = async (e) => {
        setImage({
            ...image,
            file: e.target.files[0],
            filepreview: URL.createObjectURL(e.target.files[0])
        })
    }

    // to upload image
    const uploadImage = async (image) => {
        const data = new FormData();
        data.append("image", image.file);

        axios.post("http://localhost:5001/upload/profile", data, {
            headers: { "Content-Type": "multipart/form-data" }
        }).then(res => {
            console.log(res);

            if (res.data.success === 1) {
                console.log("image uploaded");
            }
        })
    }

    const handleBack = () => {
        navigate(-1)
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        // for debugging only
        console.log("-----------------------------------")
        console.log("user: " + user);
        console.log("pwd: " + pwd);
        console.log("pwd2: " + pwd2);
        console.log("role: " + role);
        console.log("image: " + image.file.name);
        console.log("name: " + name);
        console.log("description: " + description);
        console.log("website: " + website);
        console.log("location: " + location);

        try {
            const accountData = JSON.stringify({
                "username": user,
                "password": pwd,
                "role": role
            });

            const profileData = JSON.stringify({
                "username": user,
                "name": name,
                "description": description,
                "website": website,
                "location": location,
                "image": image.file.name,
                "role" : role
              });

            const res = await axios.post('http://localhost:5001/addaccount', accountData,
                {
                    headers: {'Content-Type': 'application/json'}, 
                });
            
            console.log(JSON.stringify(res.data));

            const res2 = await axios.post('http://localhost:5001/addprofile', profileData,
                {
                    headers: {'Content-Type': 'application/json'},
                });
            
            console.log(JSON.stringify(res2.data));

            uploadImage(image);
            
            setUser('');
            setPwd('');
            setPwd2('');
            setRole(options[0]);
            setName('');
            setDescription('');
            setWebsite('');
            setLocation('');
            setImage({
                file: [],
                filepreview: null
            });

        } catch (err) {
            if (!err?.response) {
                setErrMsg('Server is down. Please try again later.');
            } else if (err.response?.status === 400) {
                setErrMsg('Invalid username or password.');
            } else if (err.response?.status === 401) {
                setErrMsg('Unauthorized access.');
            } else {
                setErrMsg('Login Failed. Please try again later.');
            }
            errRef.current.focus();
        }

    };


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
                    position: 'relative',
                }}>
                    <Box sx={{
                        position: 'absolute',
                        top: 16,
                        left: 16,
                    }}>
                        <Button onClick={handleBack} startIcon={<ArrowBackIcon />} sx={{ color: '#fff' }}>Back</Button>
                    </Box>
                    <PersonAddIcon sx={{
                        fontSize: '4rem',
                        color: '#fff',
                        marginBottom: 2,
                    }} />
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 'bold' }}>
                        Add Account
                    </Typography>
                </Box>
                <CardContent sx={{ padding: 4 }}>
                    <p ref={errRef} className={errMsg ? "errmsg" : "offscreen"} aria-live="assertive">{errMsg}</p>
                    
                <form onSubmit={handleSubmit}>
                    <TextField
                        fullWidth
                        id="outlined-basic"
                        margin="normal"
                        label="Username"
                        variant="outlined"
                        inherit="False"
                        onChange={(e) => setUser(e.target.value)}
                        value={user}
                    />

                    <TextField
                        fullWidth
                        id="outlined-basic"
                        margin="normal"
                        label="Password"
                        type='password'
                        variant="outlined"
                        inherit="False"
                        onChange={(e) => setPwd(e.target.value)}
                        value={pwd}
                    />

                    <TextField
                        fullWidth
                        id="outlined-basic"
                        margin="normal"
                        label="Confirm Password"
                        type='password'
                        variant="outlined"
                        inherit="False"
                        onChange={(e) => setPwd2(e.target.value)}
                        value={pwd2}
                    />

                    {pwd === pwd2 ? null :
                            <Typography
                                variant="body2"
                                sx={{
                                    textAlign: "center", 
                                    fontSize: "12px", color: "red"
                                }}
                            >
                                Passwords do not match
                            </Typography>

                        }

                    <Autocomplete
                        disablePortal
                        id="combo-box-demo"
                        options={options}
                        fullWidth
                        value={role}
                        onChange={(event, newRole) => {
                            setRole(newRole);
                        }}
                        renderInput={(params) =>
                            <TextField {...params}
                                fullWidth
                                id="outlined-basic"
                                margin="normal"
                                label="Role"
                                variant="outlined"
                                inherit="False"

                            />}
                    />

                    <Button
                        variant="outlined"
                        component="label"
                        fullWidth
                        // onChange = {handleImage}
                        sx={{ marginTop: "3%" }}
                    >
                        Upload Image
                        <input
                            type="file"
                            hidden
                            onChange={handleImage}
                        />
                    </Button>

                    {image.filepreview !== null ?
                        <img src={image.filepreview} alt="preview" style={{ width: "100%", height: "100%" }} />
                        : null}

                    <TextField
                        fullWidth
                        id="outlined-basic"
                        margin="normal"
                        label="Name"
                        variant="outlined"
                        inherit="False"                        
                        onChange={(e) => setName(e.target.value)}
                        value={name}
                    />

                    <TextField
                        fullWidth
                        id="outlined-basic"
                        margin="normal"
                        label="Description"
                        variant="outlined"
                        inherit="False"
                        multiline
                        minRows={2}
                        onChange={(e) => setDescription(e.target.value)}
                        value={description}
                    />

                    <TextField
                        fullWidth
                        id="outlined-basic"
                        margin="normal"
                        label="Website"
                        variant="outlined"
                        inherit="False"
                        onChange={(e) => setWebsite(e.target.value)}
                        value={website}
                    />

                    <TextField
                        fullWidth
                        id="outlined-basic"
                        margin="normal"
                        label="Location"
                        variant="outlined"
                        inherit="False"                        
                        onChange={(e) => setLocation(e.target.value)}
                        value={location}
                    />

                    <Button
                        variant="contained"
                        type="submit"
                        sx={{ width: "100%", marginTop: "3%", backgroundColor: '#1976d2', '&:hover': { backgroundColor: '#1565c0' } }}
                    >
                        Add Account
                    </Button>
                </form>
                </CardContent>
            </Card>
        </Box>
    );
}

export default AddAccount;