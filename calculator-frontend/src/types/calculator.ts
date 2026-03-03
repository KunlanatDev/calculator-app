export interface CalculationResponse {
    result: number;
    executionTime: number;
}

export interface HistoryItem {
    id: string;
    a: number;
    b: number;
    operator: string;
    result: number;
    executionTime: number;
    createdAt: Date;
}