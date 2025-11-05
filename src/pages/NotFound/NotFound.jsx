import React from "react";
import { styled, Box, Typography } from "@mui/material";

const NotFoundBox = styled(Box)(({ theme }) => ({
  textAlign: "center",
  padding: "4rem",
  [theme.breakpoints.down("sm")]: { padding: "2rem" },
}));

const NotFound = () => (
  <NotFoundBox>
    <Typography variant="h3">404</Typography>
    <Typography variant="h6">Page Not Found</Typography>
  </NotFoundBox>
);

export default NotFound;
