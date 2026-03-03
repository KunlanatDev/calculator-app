import { CalculatorProvider } from "../store/CalculatorContext";

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <CalculatorProvider>
      {children}
    </CalculatorProvider>
  );
};