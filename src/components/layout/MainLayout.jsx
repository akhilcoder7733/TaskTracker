import React from "react";
import { styled, Box } from "@mui/system";
import Header from "../common/Header/Header";
import Footer from "../common/Footer/Footer";

const StyledLayout = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  backgroundColor: theme.palette.background.default,
  [theme.breakpoints.down("sm")]: { paddingBottom: "3rem" },
}));

const MainLayout = ({ children }) => {
  return (
    <StyledLayout>
      <Header />
      <Box p={3}>{children}</Box>
      <Footer />
    </StyledLayout>
  );
};

export default MainLayout;
