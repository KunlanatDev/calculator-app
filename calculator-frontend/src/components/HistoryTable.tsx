import { useEffect } from "react";
import { Card, Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from "@mui/material";
import { useCalculator } from "../store/CalculatorContext";
import { getHistory } from "../api/calculatorApi";

export const HistoryTable = () => {
    const { history, setHistory } = useCalculator();

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const data = await getHistory();
                setHistory(data);
            } catch (error) {
                console.error("Failed to fetch calculation history:", error);
            }
        };

        fetchHistory();
    }, []);

    return (
        <Card sx={{ borderRadius: 3, height: '72%', display: 'flex', flexDirection: 'column', marginTop: '70px' }}>
            <Box p={3} borderBottom="1px solid #e2e8f0">
                <Typography variant="h6">Calculation History</Typography>
            </Box>

            <TableContainer sx={{ flex: 1, maxHeight: 600 }}>
                <Table stickyHeader>
                    <TableHead>
                        <TableRow>
                            <TableCell>Expression</TableCell>
                            <TableCell align="right">Result</TableCell>
                            <TableCell align="right">Latency</TableCell>
                            <TableCell align="right">Time</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {history.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={4} align="center" sx={{ py: 8, color: 'text.secondary', borderBottom: 'none' }}>
                                    <Box display="flex" flexDirection="column" gap={1} alignItems="center">
                                        <Typography variant="body1">No calculations yet</Typography>
                                        <Typography variant="body2">Your calculation history will appear here</Typography>
                                    </Box>
                                </TableCell>
                            </TableRow>
                        ) : (
                            history.map((row) => (
                                <TableRow key={row.id} hover>
                                    <TableCell>
                                        <Typography variant="body2" fontFamily="monospace" fontWeight={500}>
                                            {row.a} {row.operator} {row.b}
                                        </Typography>
                                    </TableCell>
                                    <TableCell align="right">
                                        <Typography fontWeight={600} color="primary.main">
                                            {row.result}
                                        </Typography>
                                    </TableCell>
                                    <TableCell align="right">
                                        <Chip
                                            label={`${row.executionTime}ms`}
                                            size="small"
                                            sx={{ fontSize: '0.75rem', height: 24, borderRadius: 1.5, backgroundColor: '#f1f5f9', color: '#475569' }}
                                        />
                                    </TableCell>
                                    <TableCell align="right">
                                        <Typography variant="caption" color="text.secondary">
                                            {new Date(row.createdAt).toLocaleString('en-GB', {
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                                hour12: false
                                            })}
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Card>
    );
};
