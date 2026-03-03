export interface CalculationResponse {
    result: number;
    executionTime: number;
}

export interface HistoryItem {
    id: string;
    expression: string;
    result: number;
    executionTime: number;
    createdAt: Date;
}