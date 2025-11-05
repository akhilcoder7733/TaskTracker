import React, { useEffect, useState } from "react";
import { BrowserRouter } from "react-router-dom";
import ThemeContextProvider from "./contexts/ThemeContext";
import AuthProvider from "./contexts/AuthContext";
import LoadingProvider from "./contexts/LoadingContext";
import ToastProvider from "./contexts/ToastContext";
import DialogProvider from "./contexts/DialogContext";
import TasksProvider from "./contexts/TasksContext";
import AppRouter from "./routes/AppRouter";
import SplashScreen from "./components/common/SplashScreen";

const App = () => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeContextProvider>
      <ToastProvider>
        <LoadingProvider>
          <AuthProvider>
            <DialogProvider>
              <TasksProvider>
                {showSplash ? (
                  <SplashScreen />
                ) : (
                  <BrowserRouter>
                    <AppRouter />
                  </BrowserRouter>
                )}
              </TasksProvider>
            </DialogProvider>
          </AuthProvider>
        </LoadingProvider>
      </ToastProvider>
    </ThemeContextProvider>
  );
};

export default App;
