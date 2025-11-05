import React, { createContext, useState } from "react";
import CustomDialog from "../components/common/Dialog/CustomDialog";

export const DialogContext = createContext();

const DialogProvider = ({ children }) => {
  const [dialog, setDialog] = useState({ open: false, message: "", onConfirm: null });

  const openDialog = (message, onConfirm) => setDialog({ open: true, message, onConfirm });
  const closeDialog = () => setDialog({ open: false, message: "", onConfirm: null });

  return (
    <DialogContext.Provider value={{ openDialog, closeDialog }}>
      {children}
      <CustomDialog dialog={dialog} onClose={closeDialog} />
    </DialogContext.Provider>
  );
};

export default DialogProvider;
