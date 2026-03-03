import { useState } from "react";
import { Box, Button, Card, Typography } from "@mui/material";
import BackspaceIcon from "@mui/icons-material/Backspace";
import { useCalculator } from "../store/CalculatorContext";
import { calculate } from "../api/calculatorApi";

export const CalculatorApp = () => {
    const [display, setDisplay] = useState("0");

    const { setResult, addHistory, loading, setLoading, setError } =
        useCalculator();

    const isOperator = (val: string) =>
        ["÷", "×", "-", "+", "%"].includes(val);

    const mapOperator = (op: string) => {
        if (op === "×") return "*";
        if (op === "÷") return "/";
        return op;
    };

    const handleClick = (value: string) => {
        if (value === "C") {
            setDisplay("0");
            return;
        }

        if (value === "⌫") {
            setDisplay((prev) =>
                prev.length <= 1 ? "0" : prev.slice(0, -1)
            );
            return;
        }

        if (value === "=") {
            const parts = display.split(" ");
            if (parts.length !== 3) return;

            const [a, op, b] = parts;
            if (!a || !b) return;

            handleSubmit(a, b, mapOperator(op));
            return;
        }

        if (isOperator(value)) {
            setDisplay((prev) => {
                const parts = prev.split(" ");

                if (parts.length === 1) {
                    return `${parts[0]} ${value} `;
                }

                if (parts.length === 2) {
                    return `${parts[0]} ${value} `;
                }

                if (parts.length === 3) {
                    const [a, op, b] = parts;
                    if (!a || !b) return prev;

                    handleSubmit(a, b, mapOperator(op), value);
                    return prev;
                }

                return prev;
            });
            return;
        }

        setDisplay((prev) => {
            const parts = prev.split(" ");
            const last = parts[parts.length - 1];

            if (value === "." && last.includes(".")) return prev;

            if (prev === "0" && value !== ".") return value;

            return prev + value;
        });
    };

    const handleSubmit = async (
        a: string,
        b: string,
        operator: string,
        nextOperator?: string
    ) => {
        try {
            setLoading(true);
            setError(null);

            const data = await calculate(
                Number(a),
                Number(b),
                operator
            );

            setResult(data);

            if (nextOperator) {
                setDisplay(`${data.result} ${nextOperator} `);
            } else {
                setDisplay(String(data.result));
            }

            addHistory({
                id: crypto.randomUUID(),
                a: Number(a),
                b: Number(b),
                operator,
                result: data.result,
                executionTime: data.executionTime,
                createdAt: new Date(),
            });

        } catch (error) {
            console.error(error);
            setError("Failed to calculate.");
        } finally {
            setLoading(false);
        }
    };

    const buttons = [
        "C", "⌫", "%", "÷",
        "7", "8", "9", "×",
        "4", "5", "6", "-",
        "1", "2", "3", "+",
        "0", ".", "=",
    ];

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "start",
                justifyContent: "center",
                p: 2,
            }}
        >
            <Card
                sx={{
                    width: 380,
                    p: 3,
                    borderRadius: 6,
                    background: "#f8f9fb",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                }}
            >
                <Box
                    sx={{
                        height: 120,
                        borderRadius: 4,
                        background: "#e9edf5",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        px: 3,
                        mb: 3,
                    }}
                >
                    <Typography
                        variant="h3"
                        fontWeight={500}
                        sx={{ overflow: "hidden" }}
                    >
                        {display}
                    </Typography>
                </Box>

                {/* BUTTON GRID */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: 2,
                    }}
                >
                    {buttons.map((btn, index) => {
                        const isEqual = btn === "=";
                        const isZero = btn === "0";

                        return (
                            <Button
                                key={index}
                                onClick={() => handleClick(btn)}
                                disabled={loading}
                                sx={{
                                    height: 70,
                                    borderRadius: 4,
                                    fontSize: "1.4rem",
                                    fontWeight: 500,
                                    gridColumn: isZero ? "span 2" : "auto",
                                    background: isEqual
                                        ? "linear-gradient(135deg,#5f3df7,#4f46e5)"
                                        : btn === "C"
                                            ? "#f3d1d1"
                                            : isOperator(btn)
                                                ? "#dde3f5"
                                                : "#ffffff",
                                    color:
                                        btn === "C"
                                            ? "#d32f2f"
                                            : isOperator(btn)
                                                ? "#4f46e5"
                                                : "#1f2937",
                                    boxShadow:
                                        "0 4px 10px rgba(0,0,0,0.05)",
                                    "&:hover": {
                                        opacity: 0.9,
                                    },
                                }}
                            >
                                {btn === "⌫" ? (
                                    <BackspaceIcon />
                                ) : btn}
                            </Button>
                        );
                    })}
                </Box>
            </Card>
        </Box>
    );
};