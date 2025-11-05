import React, { createContext, useState, useMemo, useEffect } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import muiTheme from "../theme/muiTheme";

export const ThemeContext = createContext();

const ThemeContextProvider = ({ children }) => {
  // Read theme mode from localStorage (fallback: 'light')
  const storedMode = localStorage.getItem("themeMode") || "light";
  const [mode, setMode] = useState(storedMode);

  // Memoize theme for better performance
  const theme = useMemo(() => muiTheme(mode), [mode]);

  // Update localStorage whenever theme changes
  useEffect(() => {
    localStorage.setItem("themeMode", mode);
  }, [mode]);

  // Toggle between light and dark modes
  const toggleTheme = () =>
    setMode((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};

export default ThemeContextProvider;
