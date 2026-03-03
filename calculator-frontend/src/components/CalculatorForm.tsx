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
    const [a, setA] = useState<string>("0");
    const [b, setB] = useState<string>("0");
    const [operator, setOperator] = useState("+");

    const { setResult, addHistory, loading, setLoading, setError } = useCalculator();

    const handleSubmit = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await calculate(Number(a), Number(b), operator);
            setResult(data);
            addHistory({
                id: crypto.randomUUID(),
                a: Number(a),
                b: Number(b),
                operator,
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
                            label="First Number"
                            type="number"
                            fullWidth
                            value={a}
                            onChange={(e) => setA(e.target.value)}
                        />
                        <TextField
                            select
                            label="Operator"
                            value={operator}
                            fullWidth
                            onChange={(e) => setOperator(e.target.value)}
                        >
                            {operators.map((op) => (
                                <MenuItem key={op.value} value={op.value}>
                                    {op.label}
                                </MenuItem>
                            ))}
                        </TextField>
                        <TextField
                            label="Second Number"
                            type="number"
                            fullWidth
                            value={b}
                            onChange={(e) => setB(e.target.value)}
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