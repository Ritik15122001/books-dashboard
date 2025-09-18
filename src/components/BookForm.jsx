import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
  Stack,
} from "@mui/material";
import { useForm } from "react-hook-form";

const genres = ["Fiction", "Non-Fiction", "Comics", "Biography"];
const statuses = ["Available", "Issued"];

function BookForm({ open, onClose, initialData, onSubmit }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ defaultValues: initialData || {} });

  React.useEffect(() => {
    reset(initialData || {});
  }, [open, initialData, reset]);

 const handleFormSubmit = async (data) => {
  console.log("data-->",data)
  if (data?._id) {
    await onSubmit(data._id, data);  // for update
  } else {
    await onSubmit(data);                   // for add
  }
  onClose();
};


  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{initialData ? "Edit Book" : "Add Book"}</DialogTitle>
      <form onSubmit={handleSubmit(handleFormSubmit)} noValidate>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Title"
              autoFocus
              variant="outlined"
              fullWidth
              {...register("title", { required: "Title required" })}
              error={!!errors.title}
              helperText={errors.title?.message}
              placeholder="Enter book title"
            />
            <TextField
              label="Author"
              variant="outlined"
              fullWidth
              {...register("author", { required: "Author required" })}
              error={!!errors.author}
              helperText={errors.author?.message}
              placeholder="Enter author name"
            />
            <FormControl fullWidth error={!!errors.genre}>
              <InputLabel>Genre</InputLabel>
              <Select
                label="Genre"
                defaultValue={initialData?.genre || ""}
                {...register("genre", { required: "Genre required" })}
                placeholder="Select genre"
              >
                {genres.map((g) => (
                  <MenuItem key={g} value={g}>
                    {g}
                  </MenuItem>
                ))}
              </Select>
              {errors.genre && (
                <FormHelperText>{errors.genre.message}</FormHelperText>
              )}
            </FormControl>
            <TextField
              label="Published Year"
              variant="outlined"
              fullWidth
              type="number"
              {...register("year", {
                required: "Year required",
                min: { value: 1000, message: "Year must be > 1000" },
                max: { value: 2100, message: "Year must be < 2100" },
              })}
              error={!!errors.year}
              helperText={errors.year?.message}
              placeholder="e.g. 2023"
            />
            <FormControl fullWidth error={!!errors.status}>
              <InputLabel>Status</InputLabel>
              <Select
                label="Status"
                defaultValue={initialData?.status || ""}
                {...register("status", { required: "Status required" })}
              >
                {statuses.map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </Select>
              {errors.status && (
                <FormHelperText>{errors.status.message}</FormHelperText>
              )}
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} variant="outlined" color="inherit">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ minWidth: 100 }}
          >
            {initialData ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default BookForm;
