import React, { useContext, useState, useEffect } from "react";
import {
  Box,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Fab,
} from "@mui/material";
import { styled } from "@mui/system";
import { useNavigate } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { ThemeContext } from "../../../contexts/ThemeContext";
import { AuthContext } from "../../../contexts/AuthContext";
import { DialogContext } from "../../../contexts/DialogContext";
import { LoadingContext } from "../../../contexts/LoadingContext";
import { motion, AnimatePresence } from "framer-motion";
import CustomButton from "../Buttons/CustomButton";

const StyledHeader = styled(Box)(({ theme }) => ({
  position: "sticky",
  top: 0,
  zIndex: 1200,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  height: "64px",
  padding: "0 1.5rem",
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
  boxShadow:
    theme.palette.mode === "light"
      ? "0 2px 6px rgba(0,0,0,0.08)"
      : "0 2px 6px rgba(255,255,255,0.1)",
  transition: "background-color 0.3s ease, box-shadow 0.3s ease",
  [theme.breakpoints.down("sm")]: { padding: "0 1rem" },
}));

const Brand = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  cursor: "pointer",
  letterSpacing: 1,
  fontSize: "1.35rem",
  userSelect: "none",
  "&:hover": { opacity: 0.8 },
}));

const NavGroup = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "1.25rem",
  [theme.breakpoints.down("md")]: { display: "none" },
}));

const NavLink = styled(Typography)(({ theme }) => ({
  cursor: "pointer",
  fontWeight: 500,
  transition: "color 0.25s ease",
  "&:hover": { color: theme.palette.primary.main },
}));

const HamburgerBox = styled(Box)(({ theme }) => ({
  display: "none",
  [theme.breakpoints.down("md")]: {
    display: "flex",
    alignItems: "center",
  },
}));

const DrawerContent = styled(Box)(({ theme }) => ({
  width: 250,
  padding: "1rem",
  height: "100%",
  backgroundColor: theme.palette.background.default,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
}));

// 🆙 Styled Back-to-Top Button
const BackToTopButton = styled(Fab)(({ theme }) => ({
  position: "fixed",
  bottom: 24,
  right: 24,
  backgroundColor: theme.palette.primary.main,
  color: "#fff",
  zIndex: 1400,
  boxShadow:
    theme.palette.mode === "dark"
      ? "0 0 20px rgba(66,165,245,0.4)"
      : "0 0 20px rgba(33,150,243,0.2)",
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: theme.palette.primary.dark,
    transform: "scale(1.1)",
  },
  [theme.breakpoints.down("sm")]: {
    bottom: 16,
    right: 16,
  },
}));

const Header = () => {
  const navigate = useNavigate();
  const { toggleTheme, mode } = useContext(ThemeContext);
  const { user, logout } = useContext(AuthContext);
  const { openDialog } = useContext(DialogContext);
  const { setLoading } = useContext(LoadingContext);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [showScroll, setShowScroll] = useState(false);

  const toggleDrawer = (state) => () => setOpenDrawer(state);

  // 🧭 Scroll visibility effect
  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogoutClick = () => {
    openDialog("Are you sure you want to log out?", async () => {
      setLoading(true);
      setTimeout(() => {
        logout();
        setLoading(false);
        navigate("/login");
      }, 1000);
    });
  };

  const menuItems = [
    { label: "Home", path: "/" },
    { label: "Dashboard", path: "/dashboard" },
    { label: "Tasks", path: "/tasks" },
    { label: "Reports", path: "/reports" },
    { label: "Settings", path: "/settings" },
  ];

  return (
    <>
      <StyledHeader>
        <Brand onClick={() => navigate("/")}>TaskTracker</Brand>

        {/* Desktop Nav */}
        <NavGroup>
          {menuItems.map((item) => (
            <NavLink key={item.label} onClick={() => navigate(item.path)}>
              {item.label}
            </NavLink>
          ))}

          <IconButton
            onClick={toggleTheme}
            sx={{
              p: 1,
              borderRadius: 2,
              bgcolor: "action.hover",
              transition: "all 0.3s ease",
              "&:hover": {
                bgcolor:
                  mode === "light" ? "grey.200" : "rgba(255,255,255,0.1)",
              },
            }}
          >
            {mode === "light" ? <Brightness4Icon /> : <Brightness7Icon />}
          </IconButton>

          {user ? (
            <CustomButton
              variantstyle="danger"
              onClick={handleLogoutClick}
              sx={{ padding: "0.3rem 1.2rem" }}
            >
              Logout
            </CustomButton>
          ) : (
            <CustomButton
              onClick={() => navigate("/login")}
              sx={{ padding: "0.3rem 1.2rem" }}
            >
              Login
            </CustomButton>
          )}
        </NavGroup>

        {/* Mobile Hamburger */}
        <HamburgerBox>
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={openDrawer ? "close" : "menu"}
              initial={{ rotate: 0, opacity: 0 }}
              animate={{ rotate: 360, opacity: 1 }}
              exit={{ rotate: -180, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <IconButton onClick={toggleDrawer(!openDrawer)}>
                {openDrawer ? <CloseIcon /> : <MenuIcon />}
              </IconButton>
            </motion.div>
          </AnimatePresence>
        </HamburgerBox>
      </StyledHeader>

      {/* Drawer for Mobile */}
      <Drawer
        anchor="right"
        open={openDrawer}
        onClose={toggleDrawer(false)}
        transitionDuration={400}
      >
        <DrawerContent>
          <Box>
            <Typography
              variant="h6"
              sx={{
                mb: 2,
                fontWeight: 700,
                textAlign: "center",
                color: "text.primary",
              }}
            >
              TaskTracker
            </Typography>

            <List>
              {menuItems.map((item) => (
                <ListItem key={item.label} disablePadding>
                  <ListItemButton
                    onClick={() => {
                      navigate(item.path);
                      setOpenDrawer(false);
                    }}
                  >
                    <ListItemText primary={item.label} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>

          <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
            <IconButton
              onClick={toggleTheme}
              sx={{
                p: 1,
                borderRadius: 2,
                bgcolor: "action.hover",
                "&:hover": {
                  bgcolor:
                    mode === "light" ? "grey.200" : "rgba(255,255,255,0.1)",
                },
              }}
            >
              {mode === "light" ? <Brightness4Icon /> : <Brightness7Icon />}
            </IconButton>

            {user ? (
              <CustomButton
                variantstyle="danger"
                fullWidth
                onClick={() => {
                  setOpenDrawer(false);
                  handleLogoutClick();
                }}
              >
                Logout
              </CustomButton>
            ) : (
              <CustomButton
                fullWidth
                onClick={() => {
                  navigate("/login");
                  setOpenDrawer(false);
                }}
              >
                Login
              </CustomButton>
            )}
          </Box>
        </DrawerContent>
      </Drawer>

      {/* 🆙 Back to Top Button */}
      <AnimatePresence>
        {showScroll && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.4 }}
          >
            <BackToTopButton
              color="primary"
              size="medium"
              aria-label="scroll back to top"
              onClick={scrollToTop}
            >
              <KeyboardArrowUpIcon />
            </BackToTopButton>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
