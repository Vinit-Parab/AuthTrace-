import '../../css/Role.css'
import { Box, Button as Btn, Card, CardContent, Typography, Avatar, Grid } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
    const navigate = useNavigate();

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
                maxWidth: 1200,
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
                        <Btn onClick={() => navigate(-1)} startIcon={<ArrowBackIcon />} sx={{ color: '#fff' }}>Back</Btn>
                    </Box>
                    <Box sx={{
                        position: 'absolute',
                        top: 16,
                        right: 16,
                    }}>
                        <Btn href="/login" endIcon={<LogoutIcon />} sx={{ color: '#fff' }}>Logout</Btn>
                    </Box>
                    <Avatar sx={{
                        width: 80,
                        height: 80,
                        margin: "auto",
                        marginBottom: 2,
                        backgroundColor: "#fff",
                        color: "#4facfe",
                        fontSize: '2.5rem',
                        boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
                    }}>
                        A
                    </Avatar>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 'bold' }}>
                        Welcome Admin
                    </Typography>
                </Box>
                <CardContent sx={{ padding: 4 }}>
                    <Typography variant="h6" sx={{ marginBottom: 3, color: '#333', textAlign: 'center', fontWeight: 'bold' }}>
                        Admin Actions
                    </Typography>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                            <Card sx={{
                                cursor: 'pointer',
                                transition: 'transform 0.2s, box-shadow 0.2s',
                                '&:hover': { transform: 'scale(1.05)', boxShadow: '0 8px 16px rgba(0,0,0,0.2)' },
                                backgroundColor: '#f5f5f5',
                                borderRadius: 2,
                            }} onClick={() => navigate('/add-account')}>
                                <CardContent sx={{ textAlign: 'center', padding: 3 }}>
                                    <PersonAddIcon sx={{ fontSize: 50, color: '#1976d2', marginBottom: 1 }} />
                                    <Typography variant="h6" sx={{ color: '#333' }}>Add Account</Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Card sx={{
                                cursor: 'pointer',
                                transition: 'transform 0.2s, box-shadow 0.2s',
                                '&:hover': { transform: 'scale(1.05)', boxShadow: '0 8px 16px rgba(0,0,0,0.2)' },
                                backgroundColor: '#f5f5f5',
                                borderRadius: 2,
                            }} onClick={() => navigate('/manage-account')}>
                                <CardContent sx={{ textAlign: 'center', padding: 3 }}>
                                    <ManageAccountsIcon sx={{ fontSize: 50, color: '#1976d2', marginBottom: 1 }} />
                                    <Typography variant="h6" sx={{ color: '#333' }}>Manage Accounts</Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Box>
    );
}

export default Admin;