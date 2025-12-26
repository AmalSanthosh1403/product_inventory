import { useEffect, useState, useCallback } from "react";
import {
  Container,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Button,
  Typography,
  Alert,
  Snackbar,
  Paper,
  TableContainer
} from "@mui/material";
import { Add, Edit, Delete } from "@mui/icons-material";
import API from "./api";
import ProductModal from "./ProductModal";

function App() {
  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: ""
  });

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const fetchProducts = useCallback(async () => {
    try {
      const res = await API.get("products/");
      setProducts(res.data);
    } catch {
      showSnackbar("Failed to load products", "error");
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleOpenAdd = () => {
    setFormData({ name: "", price: "", stock: "" });
    setEditingId(null);
    setOpen(true);
  };

  const handleEdit = (product) => {
    setFormData(product);
    setEditingId(product.id);
    setOpen(true);
  };

  const handleSubmit = async () => {
    try {
      if (editingId) {
        await API.put(`products/${editingId}/`, formData);
        showSnackbar("Product updated successfully");
      } else {
        await API.post("products/", formData);
        showSnackbar("Product added successfully");
      }
      setOpen(false);
      fetchProducts();
    } catch (err) {
      const msg = Object.values(err).flat()[0] || "Something went wrong";
      showSnackbar(msg, "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await API.delete(`products/${id}/`);
      fetchProducts();
      showSnackbar("Product deleted successfully");
    } catch {
      showSnackbar("Delete failed", "error");
    }
  };

  return (
    <Container>
      <Typography variant="h4" sx={{ mt: 4, mb: 3, fontWeight: "bold" }}>
        Product Inventory
        <Button
          startIcon={<Add />}
          variant="contained"
          sx={{ float: "right" }}
          onClick={handleOpenAdd}
        >
          Add Product
        </Button>
      </Typography>

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Price</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Stock</TableCell>
              <TableCell align="right" sx={{ fontWeight: "bold" }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {products.map((p) => (
              <TableRow key={p.id} hover>
                <TableCell>{p.name}</TableCell>
                <TableCell>₹{p.price}</TableCell>
                <TableCell>{p.stock}</TableCell>
                <TableCell align="right">
                  <IconButton color="primary" onClick={() => handleEdit(p)}>
                    <Edit />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(p.id)}>
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}

            {products.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No products found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <ProductModal
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={handleSubmit}
        formData={formData}
        setFormData={setFormData}
        isEdit={Boolean(editingId)}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default App;
