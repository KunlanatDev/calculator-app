import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: "#2563eb",
            light: "#3b82f6",
            dark: "#1d4ed8",
        },
        secondary: {
            main: "#4f46e5",
        },
        background: {
            default: "#f8fafc",
            paper: "#ffffff",
        },
        text: {
            primary: "#0f172a",
            secondary: "#64748b",
        },
        error: {
            main: "#ef4444",
        }
    },
    typography: {
        fontFamily: "'Inter', system-ui, sans-serif",
        h4: {
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#0f172a",
        },
        h6: {
            fontWeight: 600,
            color: "#0f172a",
        },
        button: {
            textTransform: "none",
            fontWeight: 600,
        }
    },
    shape: {
        borderRadius: 8,
    },
    components: {
        MuiCard: {
            styleOverrides: {
                root: {
                    background: "#ffffff",
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05)",
                    borderRadius: "12px",
                }
            }
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: "8px",
                    padding: "10px 24px",
                    boxShadow: "none",
                    "&:hover": {
                        boxShadow: "0 4px 12px rgba(37, 99, 235, 0.2)",
                    }
                },
                containedPrimary: {
                    color: "#ffffff",
                }
            }
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    "& .MuiOutlinedInput-root": {
                        borderRadius: "8px",
                        backgroundColor: "#ffffff",
                        "& fieldset": {
                            borderColor: "#cbd5e1",
                        },
                        "&:hover fieldset": {
                            borderColor: "#94a3b8",
                        },
                        "&.Mui-focused fieldset": {
                            borderColor: "#2563eb",
                            borderWidth: "1px",
                        }
                    }
                }
            }
        },
        MuiTableCell: {
            styleOverrides: {
                root: {
                    borderBottom: "1px solid #f1f5f9",
                    padding: "16px",
                },
                head: {
                    fontWeight: 600,
                    color: "#475569",
                    backgroundColor: "#f8fafc",
                }
            }
        }
    }
});