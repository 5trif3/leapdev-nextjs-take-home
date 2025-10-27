"use client";

import DialogContent from "@mui/material/DialogContent";
import Dialog from "@mui/material/Dialog";
import Typography from "@mui/material/Typography";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
}: ModalProps) {
  return (
    <Dialog open={isOpen} onClose={onClose}>
      <DialogContent sx={{ display: 'flex', flexDirection:'column', alignItems: 'center', justifyContent: 'center', p: 6}}>
        <Typography variant='h2' mb={4}>{title}</Typography>
        {children}
      </DialogContent>
    </Dialog>
  );
}
