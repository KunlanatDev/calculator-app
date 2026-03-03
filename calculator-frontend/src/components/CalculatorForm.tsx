import { useState } from "react";
import { Button, TextField, MenuItem, Box, Card, CardContent } from "@mui/material";
import CalculateIcon from '@mui/icons-material/Calculate';
import { calculate } from "../api/calculatorApi";
import { useCalculator } from "../store/CalculatorContext";

const operators = [
    { value: "+", label: "Add (+)" },
    { value: "-", label: "Subtract (-)" },
    { value: "*", label: "Multiply (×)" },
    { value: "/", label: "Divide (÷)" }
];

export const CalculatorForm = () => {
    const [expression, setExpression] = useState<string>("0");

    const { setResult, addHistory, loading, setLoading, setError } = useCalculator();

    const handleSubmit = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await calculate(expression);
            setResult(data);
            addHistory({
                id: crypto.randomUUID(),
                expression,
                result: data.result,
                executionTime: data.executionTime,
                createdAt: new Date()
            });
        } catch (error) {
            console.error(error);
            setError("Failed to calculate. Please check your inputs or API connection.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent sx={{ p: 4 }}>
                <Box display="flex" flexDirection="column" gap={3}>
                    <Box display="flex" gap={2} flexDirection={{ xs: 'column', sm: 'row' }}>
                        <TextField
                            label="Expression"
                            type="text"
                            fullWidth
                            value={expression}
                            onChange={(e) => setExpression(e.target.value)}
                        />
                    </Box>
                    <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        disabled={loading}
                        onClick={handleSubmit}
                        startIcon={loading ? null : <CalculateIcon />}
                        sx={{
                            mt: 1,
                            py: 1.5,
                            fontSize: "1.1rem"
                        }}
                    >
                        {loading ? "Calculating..." : "Compute Result"}
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
};