import React, { createContext, useState } from "react";
import FullPageLoader from "../components/common/Loader/FullPageLoader";

export const LoadingContext = createContext();

const LoadingProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  return (
    <LoadingContext.Provider value={{ loading, setLoading }}>
      {loading && <FullPageLoader />}
      {children}
    </LoadingContext.Provider>
  );
};

export default LoadingProvider;
