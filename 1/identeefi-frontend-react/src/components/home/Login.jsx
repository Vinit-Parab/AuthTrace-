import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import axios from '../../api/axios';
import useAuth from '../../hooks/useAuth';
import { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LoginIcon from '@mui/icons-material/Login';


const LOGIN_URL = '/auth';

export default function Login() {
    const { setAuth } = useAuth();
    const navigate = useNavigate();

    const errRef = useRef();

    const [user, setUser] = useState('');
    const [pwd, setPwd] = useState('');
    const [errMsg, setErrMsg] = useState('');

    const handleBack = () => {
        navigate('/');
    }

    useEffect(() => {
        setErrMsg('');
    }, [user, pwd]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log('user: ', user);
        console.log('pwd: ', pwd);

        try {
            const res = await axios.post(`${LOGIN_URL}/${user}/${pwd}`,
                {
                    headers: { 'Content-Type': 'application/json' },
                });

            console.log(res?.data[0])

            if (res?.data.length === 0) {
                setErrMsg('Login Failed. Please try again later.');
                // errRef.current.focus();
            } else {
                const role = res?.data[0].role;
                setAuth({ user, pwd, role })
                setUser('');
                setPwd('');
                navigate(`/${role}`, { replace: true });

            }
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
                maxWidth: 500,
                width: '100%',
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
                    <LoginIcon sx={{
                        fontSize: '4rem',
                        color: '#fff',
                        marginBottom: 2,
                    }} />
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 'bold' }}>
                        Login to Identeefi
                    </Typography>
                </Box>
                <CardContent sx={{ padding: 4 }}>
                    {errMsg && <Typography component="h1" variant="body2" color="error" ref={errRef} sx={{marginTop: "2rem"}}>  {errMsg} </Typography>}
                    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }} >
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="username"
                            label="Username"
                            name="username"
                            autoFocus
                            value={user}
                            onChange={(e) => setUser(e.target.value)}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            name="password"
                            label="Password"
                            type="password"
                            id="password"
                            value={pwd}
                            onChange={(e) => setPwd(e.target.value)}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            sx={{ mt: 3, mb: 2, backgroundColor: '#1976d2', '&:hover': { backgroundColor: '#1565c0' } }}
                        >
                            Login
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}