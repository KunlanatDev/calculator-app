import { Card, CardContent, Typography, Box, Fade, Divider, CircularProgress, Chip } from "@mui/material";
import { useCalculator } from "../store/CalculatorContext";
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

export const ResultCard = () => {
    const { result, loading, error } = useCalculator();

    if (loading) {
        return (
            <Card sx={{ borderRadius: 3, minHeight: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CircularProgress size={40} thickness={4} />
            </Card>
        );
    }

    if (error) {
        return (
            <Card sx={{ borderRadius: 3, minHeight: 180, display: 'flex', alignItems: 'center', justifyItems: 'center', borderColor: 'error.main' }}>
                <CardContent sx={{ p: 4, textAlign: 'center', width: '100%' }}>
                    <ErrorOutlineIcon color="error" sx={{ fontSize: 48, mb: 2 }} />
                    <Typography color="error" fontWeight={500}>{error}</Typography>
                </CardContent>
            </Card>
        );
    }

    if (!result) {
        return (
            <Card sx={{ borderRadius: 3, minHeight: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', borderStyle: 'dashed', backgroundColor: 'transparent', boxShadow: 'none', border: '2px dashed #cbd5e1' }}>
                <Typography color="text.secondary">Enter numbers and calculate to see results</Typography>
            </Card>
        );
    }

    return (
        <Fade in={!!result} timeout={400}>
            <Box>
                <Card sx={{
                    borderRadius: 3,
                    boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.1), 0 8px 10px -6px rgba(37, 99, 235, 0.1)',
                    border: '1px solid',
                    borderColor: 'primary.light',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {/* Top stroke */}
                    <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, bgcolor: 'primary.main' }} />
                    <CardContent sx={{ p: 4, pt: 5 }}>
                        <Box display="flex" flexDirection="column" alignItems="center">
                            <Typography variant="overline" color="text.secondary" fontWeight={600} letterSpacing={1} gutterBottom>
                                Computation Result
                            </Typography>
                            <Typography
                                variant="h2"
                                sx={{
                                    fontWeight: 800,
                                    color: 'text.primary',
                                }}
                            >
                                {result.result}
                            </Typography>

                            <Divider sx={{ my: 3, width: '100%', borderColor: '#f1f5f9' }} />

                            <Box display="flex" alignItems="center" gap={1.5}>
                                <Typography variant="body2" color="text.secondary" fontWeight={500}>
                                    Execution time
                                </Typography>
                                <Chip
                                    label={`${result.executionTime} ms`}
                                    size="small"
                                    sx={{
                                        fontWeight: 600,
                                        borderRadius: 2,
                                        bgcolor: 'rgba(37, 99, 235, 0.1)',
                                        color: 'primary.dark',
                                        border: '1px solid',
                                        borderColor: 'rgba(37, 99, 235, 0.2)'
                                    }}
                                />
                            </Box>
                        </Box>
                    </CardContent>
                </Card>
            </Box>
        </Fade>
    );
};