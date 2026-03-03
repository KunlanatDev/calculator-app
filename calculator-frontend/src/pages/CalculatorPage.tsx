import { Box, Typography, Container } from "@mui/material";
import { CalculatorForm } from "../components/CalculatorForm";
import { ResultCard } from "../components/ResultCard";
import { HistoryTable } from "../components/HistoryTable";
import CalculateIcon from '@mui/icons-material/Calculate';
import BasicTabs from "../components/BasicTabs";

export const CalculatorPage = () => {
    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', pt: 4, pb: 8 }}>
            <Container maxWidth="lg">
                <Box mb={4} display="flex" alignItems="center" gap={1.5}>
                    <Box sx={{
                        p: 1,
                        bgcolor: 'primary.main',
                        borderRadius: 2,
                        display: 'flex',
                        color: 'white',
                        boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
                    }}>
                        <CalculateIcon fontSize="medium" />
                    </Box>
                    <Typography variant="h4" component="h1" color="text.primary">
                        Calculator
                    </Typography>
                </Box>

                <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={4}>

                    <BasicTabs />
                    
                    <Box flex="1 1 auto" minWidth="0">
                        <HistoryTable />
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};