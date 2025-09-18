// src/pages/Dashboard.jsx
import { useState } from "react";
import { useBooks } from "../context/BooksContext";
import BookTable from "../components/ BookTable";
import BookForm from "../components/BookForm";
import DeleteConfirm from "../components/DeleteConfirm";
import LoadingSkeleton from "../components/LoadingSkeleton";
import {
  Button,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Paper,
  AppBar,
  Toolbar,
  useTheme,
} from "@mui/material";
import {
  Add as AddIcon,
  MenuBook as MenuBookIcon,
  Group as GroupIcon,
  TrendingUp as TrendingUpIcon,
} from "@mui/icons-material";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Dashboard = () => {
  const { books, loading, addBook, updateBook, deleteBook } = useBooks();
  const [openForm, setOpenForm] = useState(false);
  const [formBook, setFormBook] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const theme = useTheme();

const handleAddBook = async (data) => {
  try {
    await addBook(data);
    toast.success("Book added successfully!");
    setOpenForm(false);
       setTimeout(()=>{
  reloadPage();
    },2000)
  } catch {
    toast.error("Failed to add book.");
  }
};

const handleUpdateBook = async (id, data) => {
  try {
    await updateBook(id, data);
    toast.success("Book updated successfully!");
    setOpenForm(false);
      setTimeout(()=>{
  reloadPage();
    },2000)
  } catch {
    toast.error("Failed to update book.");
  }
};

const handleDeleteBook = async (id) => {
  try {
    await deleteBook(id);
    toast.success("Book deleted successfully!");
    setDeleteId(null);
    setTimeout(()=>{
  reloadPage();
    },2000)
  
  } catch {
    toast.error("Failed to delete book.");
  }
};

// Simple page reload helper
const reloadPage = () => window.location.reload();

  // Calculate some stats for the dashboard
  const totalBooks = books.length;
  const availableBooks = books.filter((book) => book.status === "Available")
    .length;
  const issuedBooks = books.filter((book) => book.status === "Issued").length;
  const fictionBooks = books.filter((book) => book.genre === "Fiction").length;

  return (
    <Box sx={{ flexGrow: 1, minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      <AppBar position="static" color="default" elevation={1}>
        <Toolbar>
          <MenuBookIcon sx={{ mr: 2, color: theme.palette.primary.main }} />
          <Typography variant="h6" color="inherit" noWrap sx={{ flexGrow: 1 }}>
            BookMaster CRM
          </Typography>
          {/* <Button color="inherit">Reports</Button>
          <Button color="inherit">Users</Button>
          <Button color="inherit">Settings</Button> */}
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 3, maxWidth: 1400, mx: "auto" }}>
        {/* Header Section */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" fontWeight="600" gutterBottom>
            Book Management Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your library collection, track inventory status, and monitor
            book circulation
          </Typography>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2} sx={{ borderRadius: 2, overflow: "hidden" }}>
              <CardContent sx={{ position: "relative" }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Box
                    sx={{
                      p: 1.5,
                      mr: 2,
                      borderRadius: 2,
                      backgroundColor: theme.palette.primary.light,
                      color: "white",
                    }}
                  >
                    <MenuBookIcon />
                  </Box>
                  <Box>
                    <Typography
                      color="text.secondary"
                      gutterBottom
                      variant="body2"
                    >
                      Total Books
                    </Typography>
                    <Typography variant="h5" fontWeight="600">
                      {totalBooks}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2} sx={{ borderRadius: 2, overflow: "hidden" }}>
              <CardContent sx={{ position: "relative" }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Box
                    sx={{
                      p: 1.5,
                      mr: 2,
                      borderRadius: 2,
                      backgroundColor: theme.palette.success.light,
                      color: "white",
                    }}
                  >
                    <TrendingUpIcon />
                  </Box>
                  <Box>
                    <Typography
                      color="text.secondary"
                      gutterBottom
                      variant="body2"
                    >
                      Available
                    </Typography>
                    <Typography variant="h5" fontWeight="600">
                      {availableBooks}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2} sx={{ borderRadius: 2, overflow: "hidden" }}>
              <CardContent sx={{ position: "relative" }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Box
                    sx={{
                      p: 1.5,
                      mr: 2,
                      borderRadius: 2,
                      backgroundColor: theme.palette.warning.light,
                      color: "white",
                    }}
                  >
                    <GroupIcon />
                  </Box>
                  <Box>
                    <Typography
                      color="text.secondary"
                      gutterBottom
                      variant="body2"
                    >
                      Issued
                    </Typography>
                    <Typography variant="h5" fontWeight="600">
                      {issuedBooks}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2} sx={{ borderRadius: 2, overflow: "hidden" }}>
              <CardContent sx={{ position: "relative" }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Box
                    sx={{
                      p: 1.5,
                      mr: 2,
                      borderRadius: 2,
                      backgroundColor: theme.palette.info.light,
                      color: "white",
                    }}
                  >
                    <MenuBookIcon />
                  </Box>
                  <Box>
                    <Typography
                      color="text.secondary"
                      gutterBottom
                      variant="body2"
                    >
                      Fiction Books
                    </Typography>
                    <Typography variant="h5" fontWeight="600">
                      {fictionBooks}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Action Bar and Table */}
        <Paper elevation={0} sx={{ p: 3, borderRadius: 2 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Typography variant="h6" fontWeight="600">
              Book Inventory
            </Typography>
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={() => {
                setFormBook(null);
                setOpenForm(true);
              }}
              sx={{ borderRadius: 2, px: 3, py: 1 }}
            >
              Add New Book
            </Button>
          </Box>

          {loading ? (
            <LoadingSkeleton />
          ) : (
            <BookTable
              books={books}
              onEdit={(book) => {
                setFormBook(book);
                setOpenForm(true);
              }}
              onDelete={(id) => setDeleteId(id)}
            />
          )}
        </Paper>
      </Box>

      <BookForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        initialData={formBook}
        onSubmit={formBook ? handleUpdateBook : handleAddBook}
      />

      <DeleteConfirm
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          handleDeleteBook(deleteId);
          setDeleteId(null);
        }}
      />

      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </Box>
  );

 
};

export default Dashboard;
