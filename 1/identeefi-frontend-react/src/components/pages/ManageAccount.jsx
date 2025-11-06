import { Box, Card, CardContent, Typography } from '@mui/material';
import axios from 'axios';
import { DataGrid } from '@mui/x-data-grid';
import { Button } from '@mui/material';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';

const columns = [
    { field: 'name', headerName: 'Name', width: 120, editable: true },
    {
        field: 'description',
        headerName: 'Description',
        width: 300,
        editable: true
    },
    { field: 'username', headerName: 'Username', width: 130, editable: true },
    { field: 'website', headerName: 'Website', width: 200, editable: true },
    { field: 'location', headerName: 'Location', width: 200, editable: true },
    { field: 'role', headerName: 'Role', width: 130, editable: true },
    { field: 'image', headerName: 'Image', width: 130 }

];

const ManageAccount = () => {
    const [rows, setRows] = useState([]);
    const navigate = useNavigate()

    useEffect(() => {
        handleData();
    }, []);

    const handleData = async (e) => {
        await axios.get('http://localhost:5001/profileAll')
            .then(res => {
                console.log(JSON.stringify(res.data));
                setRows(res.data);
            })
    }

    const handleBack = () => {
        navigate(-1)
    }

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
                        <Button onClick={handleBack} startIcon={<ArrowBackIcon />} sx={{ color: '#fff' }}>Back</Button>
                    </Box>
                    <ManageAccountsIcon sx={{
                        fontSize: '4rem',
                        color: '#fff',
                        marginBottom: 2,
                    }} />
                    <Typography variant="h3" sx={{ color: '#fff', fontWeight: 'bold', fontSize: '3rem' }}>
                        Manage Accounts
                    </Typography>
                </Box>
                <CardContent sx={{ padding: 4 }}>
                    <Box sx={{ height: 400, width: '100%' }}>
                        <DataGrid
                            rows={rows}
                            columns={columns}
                            pageSize={5}
                            rowsPerPageOptions={[5]}
                        />
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}



export default ManageAccount;