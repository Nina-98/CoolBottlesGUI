import { ThemeProvider } from "@mui/material";
import "./App.css";
import LoginPage from "./components/LoginPage";
import theme from "./theme/theme";

function App() {
  return (
    <>
      <ThemeProvider theme={theme}>
        <LoginPage />
      </ThemeProvider>
    </>
  );
}

export default App;
