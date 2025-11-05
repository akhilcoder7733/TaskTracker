// src/contexts/ToastContext.jsx
import React, { createContext } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const ToastContext = createContext();

const ToastProvider = ({ children }) => {
  const showToast = (msg, type = "info") => {
    // fallback if invalid toast type
    const toastFn = toast[type] || toast.info;
    toastFn(msg);
  };

  return (
    <ToastContext.Provider value={{ notify: showToast }}>

      {children}
      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />
    </ToastContext.Provider>
  );
};

export default ToastProvider;
