import { Box, Card, CardContent, Typography, Avatar, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Button as Btn } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const FakeProduct = () => {
    const navigate = useNavigate();

    const handleBack = () => {
        navigate('/login')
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
                        <Btn onClick={() => navigate(-1)} startIcon={<ArrowBackIcon />} sx={{ color: '#fff' }}>Back</Btn>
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
                        F
                    </Avatar>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 'bold' }}>
                        Fake Product
                    </Typography>
                </Box>
                <CardContent sx={{ padding: 4 }}>
                <Typography
                    variant="h4"
                    sx={{
                        fontFamily: "Montserrat",
                        textAlign: "center", marginBottom: "5%", marginTop: "5%",
                    }}
                >
                    Product Authentication Failed
                </Typography>
                <Typography
                variant="h5"
                sx={{
                    fontFamily: "Montserrat",
                    textAlign: "center", marginBottom: "5%", marginTop: "5%",
                }}   >
                    We're sorry to inform you that the product you scanned is not authentic. It appears to be a counterfeit.
                </Typography>

                <Typography
                    variant="body1"
                    sx={{
                        fontFamily: "Montserrat",
                        textAlign: "center", marginBottom: "5%", marginTop: "5%",
                    }}
                >
                    We take counterfeiting very seriously, and we are working to prevent it from happening. We advise you not to use this product, as it may not meet the safety and quality standards of the genuine product. If you have any concerns or questions, please contact the manufacturer of the genuine product for further assistance.
                </Typography>

                <Typography
                    variant="body1"
                    sx={{
                        fontFamily: "Montserrat",
                        textAlign: "center", marginBottom: "5%", marginTop: "5%",
                    }}
                >
                    Thank you for using our anti-counterfeit system. We hope it has helped you make informed purchasing decisions and protected you from counterfeit products.
                </Typography>




                <Box
                        sx={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "center",
                        }}
                    >


                        <Button
                            onClick={handleBack}
                            sx={{
                                marginTop: "5%",
                            }}
                        >
                            Back
                        </Button>

                    </Box>
                </CardContent>
            </Card>
        </Box>

    )
}

export default FakeProduct;
