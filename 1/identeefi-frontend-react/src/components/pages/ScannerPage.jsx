import { Box, Card, CardContent, Typography, Button } from '@mui/material';
import QrScanner from '../QrScanner';
import { useEffect, useState, useCallback } from 'react';
import useAuth from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';

const ScannerPage = () => {
    const CONTRACT_ADDRESS  = '0x62081f016446585cCC507528cc785980296b4Ccd';
    const [qrData, setQrData] = useState('');

    const { auth } = useAuth();
    const navigate = useNavigate();
    
    const passData = (data) => {
        setQrData(data);
        console.log("qrdata 1: ", qrData);
      };

    const navRole = useCallback(() => {
        navigate('/update-product', { state: { qrData }});
    }, [navigate, qrData]);

    const navUser = useCallback(() => {
        navigate('/authentic-product', { state: { qrData }});
    }, [navigate, qrData]);

    const navFakeProduct = useCallback(() => {
        navigate('/fake-product');
    }, [navigate]);

    useEffect(() => {
        console.log("auth: ", auth);
        console.log("qrdata 2: ", qrData);

        const arr = qrData.split(",");
        const contractAddress = arr[0];

        if(contractAddress){
            if (contractAddress === CONTRACT_ADDRESS) {
                if (auth.role === "supplier" || auth.role === "retailer") {
                    navRole();
                } else {
                    navUser();
                }
            }

            else {
                navFakeProduct();
            }

        }


    }, [qrData, auth, navRole, navUser, navFakeProduct]);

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
                    <QrCodeScannerIcon sx={{
                        fontSize: '4rem',
                        color: '#fff',
                        marginBottom: 2,
                    }} />
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 'bold' }}>
                        Scan QR Code
                    </Typography>
                </Box>
                <CardContent sx={{ padding: 4, textAlign: 'center' }}>
                    <QrScanner passData={passData}/>
                </CardContent>
            </Card>
        </Box>
    )
}

export default ScannerPage;