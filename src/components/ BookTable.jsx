// src/components/BookTable.jsx
import { useState } from "react";
import { Table, TableHead, TableBody, TableRow, TableCell, IconButton, TableContainer, TablePagination, TextField, Select, MenuItem } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const genres = ["Fiction", "Non-Fiction", "Comics", "Biography"];
const statuses = ["Available", "Issued"];

function BookTable({ books, onEdit, onDelete }) {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [status, setStatus] = useState("");

  // Filtering
  let filtered = books.filter(b =>
    (b.title?.toLowerCase().includes(search.toLowerCase()) || b.author?.toLowerCase().includes(search.toLowerCase())) &&
    (genre ? b.genre === genre : true) &&
    (status ? b.status === status : true)
  );
  const paginated = filtered.slice(page * 10, page * 10 + 10);

  return (
    <TableContainer sx={{ mt: 3 }}>
      <TextField sx={{ m: 1 }} label="Search title/author" value={search} onChange={e => setSearch(e.target.value)} />
      <Select sx={{ m: 1 }} value={genre} onChange={e => setGenre(e.target.value)} displayEmpty>
        <MenuItem value="">All Genres</MenuItem>
        {genres.map(g => <MenuItem key={g} value={g}>{g}</MenuItem>)}
      </Select>
      <Select sx={{ m: 1 }} value={status} onChange={e => setStatus(e.target.value)} displayEmpty>
        <MenuItem value="">All Statuses</MenuItem>
        {statuses.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
      </Select>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
            <TableCell>Author</TableCell>
            <TableCell>Genre</TableCell>
            <TableCell>Published Year</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {paginated.map((b) => (
            <TableRow key={b._id}>
              <TableCell>{b.title}</TableCell>
              <TableCell>{b.author}</TableCell>
              <TableCell>{b.genre}</TableCell>
              <TableCell>{b.year}</TableCell>
              <TableCell>{b.status}</TableCell>
              <TableCell>
                <IconButton onClick={() => onEdit(b)}><EditIcon /></IconButton>
                <IconButton color="error" onClick={() => onDelete(b._id)}><DeleteIcon /></IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <TablePagination
        component="div"
        count={filtered.length}
        page={page}
        onPageChange={(_, p) => setPage(p)}
        rowsPerPage={10}
        rowsPerPageOptions={[]}
      />
    </TableContainer>
  );
}

export default BookTable;
