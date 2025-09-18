// src/components/DeleteConfirm.jsx
import { Dialog, DialogTitle, DialogActions, Button } from "@mui/material";

function DeleteConfirm({ open, onClose, onConfirm }) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Are you sure you want to delete this book?</DialogTitle>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button color="error" onClick={onConfirm}>Delete</Button>
      </DialogActions>
    </Dialog>
  );
}

export default DeleteConfirm;
