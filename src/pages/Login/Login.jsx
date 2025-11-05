import React, { useContext } from "react";
import {
  Box,
  Typography,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";
import { styled } from "@mui/system";
import { useForm } from "react-hook-form";
import { AuthContext } from "../../contexts/AuthContext";
import { LoadingContext } from "../../contexts/LoadingContext";
import { useNavigate } from "react-router-dom";
import CustomTextField from "../../components/common/Inputs/CustomTextField";
import CustomButton from "../../components/common/Buttons/CustomButton";
import loginImage from "../../assets/images/hhh.jfif";

// ---------- Styled Components ----------

const LoginContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  height: "100vh",
  overflow: "hidden",
  backgroundColor: theme.palette.background.default,
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
  },
}));

const ImageSection = styled(Box)(({ theme }) => ({
  flex: 1,
  backgroundImage: `url(${loginImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  borderRadius: "40px",
  [theme.breakpoints.down("md")]: {
    flex: "none",
    height: "40vh",
    borderRadius: "0 0 40px 40px",
  },
}));

const FormSection = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  padding: "3rem 4rem",
  [theme.breakpoints.down("md")]: {
    padding: "2rem",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "1.5rem",
  },
}));

const LoginBox = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: "400px",
  padding: "2.5rem",
  borderRadius: "16px",
  // backgroundColor: theme.palette.background.paper,
  // boxShadow:
  //   theme.palette.mode === "light"
  //     ? "0 8px 24px rgba(0,0,0,0.12)"
  //     : "0 8px 24px rgba(255,255,255,0.08)",
  [theme.breakpoints.down("sm")]: {
    padding: "1.5rem",
  },
}));

const HighlightedUser = styled("span")(({ theme }) => ({
  color:
    theme.palette.mode === "light"
      ? theme.palette.primary.main
      : theme.palette.secondary.light,
  fontWeight: 700,
}));

// ---------- Component ----------

const Login = () => {
  const { login } = useContext(AuthContext);
  const { loading } = useContext(LoadingContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const success = await login(data.username, data.password);
    if (success) navigate("/");
  };

  return (
    <LoginContainer>
      <ImageSection />

      <FormSection>
        <LoginBox>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              textAlign: "center",
              mb: 3,
            }}
          >
            Hi <HighlightedUser>user</HighlightedUser> 👋
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)}>
            <CustomTextField
              label="Username"
              {...register("username", { required: "Username is required" })}
              error={!!errors.username}
              helperText={errors.username?.message}
              sx={{ mb: 3 }}
            />

            <CustomTextField
              label="Password"
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 4, message: "Minimum 4 characters" },
              })}
              error={!!errors.password}
              helperText={errors.password?.message}
              sx={{ mb: 3 }}
            />

            <CustomButton
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              disabled={loading}
            >
              {loading ? "Signing in..." : "Login"}
            </CustomButton>
          </form>

          <FormControl
            fullWidth
            size="small"
            sx={{ mt: 3, textAlign: "center" }}
          >
            <InputLabel>Language</InputLabel>
            <Select label="Language" defaultValue="en">
              <MenuItem value="en">English</MenuItem>
              <MenuItem value="es">Spanish</MenuItem>
              <MenuItem value="fr">French</MenuItem>
            </Select>
          </FormControl>

          <Typography
            variant="body2"
            mt={3}
            sx={{
              textAlign: "center",
              color: "text.secondary",
            }}
          >
            Demo Credentials — <strong>admin / 12QRydhueaidy#34</strong>
          </Typography>
        </LoginBox>
      </FormSection>
    </LoginContainer>
  );
};

export default Login;
