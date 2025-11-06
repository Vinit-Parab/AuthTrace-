import '../../css/Role.css'
import { useNavigate } from 'react-router-dom';
import { Box, Button as Btn, Card, CardContent, Typography, Avatar, Grid } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useState, useEffect } from 'react';


const getEthereumObject = () => window.ethereum;

const findMetaMaskAccount = async () => {
    try {
        const ethereum = getEthereumObject();

        /*
         * First make sure we have access to the Ethereum object.
         */
        if (!ethereum) {
            console.error("Make sure you have Metamask!");
            return null;
        }

        console.log("We have the Ethereum object", ethereum);
        const accounts = await ethereum.request({ method: "eth_accounts" });

        if (accounts.length !== 0) {
            const account = accounts[0];
            console.log("Found an authorized account:", account);
            return account;
        } else {
            console.error("No authorized account found");
            return null;
        }
    } catch (error) {
        console.error(error);
        return null;
    }
};

const Retailer = () => {
    const navigate = useNavigate();

    const [currentAccount, setCurrentAccount] = useState("");

    useEffect(() => {
        findMetaMaskAccount().then((account) => {
            if (account !== null) {
                setCurrentAccount(account);
            }
        });
    }, []);

    const connectWallet = async () => {
        try {
            const ethereum = getEthereumObject();
            if (!ethereum) {
                alert("Get MetaMask!");
                return;
            }

            const accounts = await ethereum.request({
                method: "eth_requestAccounts",
            });

            console.log("Connected", accounts[0]);
            setCurrentAccount(accounts[0]);
        } catch (error) {
            console.error(error);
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
                        R
                    </Avatar>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 'bold' }}>
                        Welcome Retailer
                    </Typography>
                </Box>
                <CardContent sx={{ padding: 4 }}>
                    <Typography variant="h6" sx={{ marginBottom: 3, color: '#333', textAlign: 'center', fontWeight: 'bold' }}>
                        Dashboard Actions
                    </Typography>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                            <Card sx={{
                                cursor: 'pointer',
                                transition: 'transform 0.2s, box-shadow 0.2s',
                                '&:hover': { transform: 'scale(1.05)', boxShadow: '0 8px 16px rgba(0,0,0,0.2)' },
                                backgroundColor: '#f5f5f5',
                                borderRadius: 2,
                            }} onClick={() => navigate('/profile')}>
                                <CardContent sx={{ textAlign: 'center', padding: 3 }}>
                                    <PersonIcon sx={{ fontSize: 50, color: '#1976d2', marginBottom: 1 }} />
                                    <Typography variant="h6" sx={{ color: '#333' }}>Check Profile</Typography>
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
                            }} onClick={() => navigate('/scanner')}>
                                <CardContent sx={{ textAlign: 'center', padding: 3 }}>
                                    <QrCodeScannerIcon sx={{ fontSize: 50, color: '#1976d2', marginBottom: 1 }} />
                                    <Typography variant="h6" sx={{ color: '#333' }}>Update Product</Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                        {!currentAccount && (
                            <Grid item xs={12} sm={6}>
                                <Card sx={{
                                    cursor: 'pointer',
                                    transition: 'transform 0.2s, box-shadow 0.2s',
                                    '&:hover': { transform: 'scale(1.05)', boxShadow: '0 8px 16px rgba(0,0,0,0.2)' },
                                    backgroundColor: '#f5f5f5',
                                    borderRadius: 2,
                                }} onClick={connectWallet}>
                                    <CardContent sx={{ textAlign: 'center', padding: 3 }}>
                                        <AccountBalanceWalletIcon sx={{ fontSize: 50, color: '#1976d2', marginBottom: 1 }} />
                                        <Typography variant="h6" sx={{ color: '#333' }}>Connect Wallet</Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        )}
                    </Grid>
                </CardContent>
            </Card>
        </Box>
     );
}
 
export default Retailer;