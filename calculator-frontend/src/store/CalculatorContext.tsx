import { createContext, useContext, useState } from "react";
import type { CalculationResponse, HistoryItem } from "../types/calculator";

interface CalculatorContextType {
    result?: CalculationResponse;
    setResult: (data: CalculationResponse) => void;
    history: HistoryItem[];
    setHistory: React.Dispatch<React.SetStateAction<HistoryItem[]>>;
    addHistory: (item: HistoryItem) => void;
    loading: boolean;
    setLoading: (loading: boolean) => void;
    error: string | null;
    setError: (error: string | null) => void;
}


const CalculatorContext = createContext<CalculatorContextType | undefined>(undefined);

export const CalculatorProvider = ({ children }: { children: React.ReactNode }) => {
    const [result, setResult] = useState<CalculationResponse>();
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const addHistory = (item: HistoryItem) => {
        setHistory((prev) => [item, ...prev].slice(0, 50)); // Keep last 50
    };

    return (
        <CalculatorContext.Provider
            value={{
                result, setResult,
                history, setHistory, addHistory,
                loading, setLoading,
                error, setError
            }}
        >
            {children}
        </CalculatorContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCalculator = () => {
    const context = useContext(CalculatorContext);
    if (!context) throw new Error("useCalculator must be used within CalculatorProvider");
    return context;
};