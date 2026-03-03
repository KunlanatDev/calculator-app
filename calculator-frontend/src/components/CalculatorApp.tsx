import { useState } from "react";
import { Box, Button, Card, Typography } from "@mui/material";
import BackspaceIcon from "@mui/icons-material/Backspace";
import { useCalculator } from "../store/CalculatorContext";
import { calculate } from "../api/calculatorApi";

export const CalculatorApp = () => {
  const [display, setDisplay] = useState("0");

  const { setResult, addHistory, loading, setLoading, setError } =
    useCalculator();

  const isOperator = (val: string) => ["÷", "×", "-", "+", "%"].includes(val);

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
      setDisplay((prev) => (prev.length <= 1 ? "0" : prev.slice(0, -1)));
      return;
    }

    if (value === "=") {
      if (isOperator(display.slice(-1))) return;
      handleSubmit(display);
      return;
    }

    const mappedValue = mapOperator(value);

    setDisplay((prev) => {
      if (prev === "0" && !isOperator(mappedValue) && mappedValue !== ".") {
        return mappedValue;
      }

      if (isOperator(mappedValue) && isOperator(prev.slice(-1))) {
        return prev.slice(0, -1) + mappedValue;
      }
      if (mappedValue === ".") {
        const parts = prev.split(/[\+\-\*\/]/);
        const lastNumber = parts[parts.length - 1];
        if (lastNumber.includes(".")) return prev;
      }

      return prev + mappedValue;
    });
  };

  const handleSubmit = async (expression: string) => {
    try {
      setLoading(true);
      setError(null);

      const data = await calculate(expression);

      setResult(data);
      setDisplay(String(data.result));

      addHistory({
        id: crypto.randomUUID(),
        expression,
        result: data.result,
        executionTime: data.executionTime,
        createdAt: new Date(),
      });
    } catch (error) {
      console.error(error);
      setError(
        "Failed to calculate. Please check your inputs or API connection.",
      );
    } finally {
      setLoading(false);
    }
  };

  const buttons = [
    "C",
    "⌫",
    "%",
    "÷",
    "7",
    "8",
    "9",
    "×",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
    "0",
    ".",
    "=",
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
        {/* DISPLAY */}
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
          <Typography variant="h3" fontWeight={500} sx={{ overflow: "hidden" }}>
            {display}
          </Typography>
        </Box>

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
                  boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
                  "&:hover": {
                    opacity: 0.9,
                  },
                }}
              >
                {btn === "⌫" ? <BackspaceIcon /> : btn}
              </Button>
            );
          })}
        </Box>
      </Card>
    </Box>
  );
};
