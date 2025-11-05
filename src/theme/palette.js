const palette = (mode) => ({
  mode,
  ...(mode === "light"
    ? {
        background: { default: "#e7e7e4ff", paper: "#d4ebd2ff" },
        text: { primary: "#000316ff", secondary: "#0b173fff" },
      }
    : {
        background: { default: "#00020cff", paper: "#000b2cff" },
        text: { primary: "#ffffff", secondary: "#aaaaaa" },
      }),
});

export default palette;
