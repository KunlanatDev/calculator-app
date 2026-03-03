import { ThemeProvider, CssBaseline } from "@mui/material";
import { theme } from "./styles/theme";
import { CalculatorPage } from "./pages/CalculatorPage";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CalculatorPage />
    </ThemeProvider>
  );
}

export default App;