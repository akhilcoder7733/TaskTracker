import { createTheme } from "@mui/material/styles";
import palette from "./palette";
import typography from "./typography";

const muiTheme = (mode) =>
  createTheme({
    palette: palette(mode),
    typography,
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: "10px",
            textTransform: "none",
          },
        },
      },
    },
  });

export default muiTheme;
