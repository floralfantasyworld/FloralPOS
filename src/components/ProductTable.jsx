import { useState } from "react";
import {
  Paper,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  TablePagination,
  IconButton,
  Chip,
  Tooltip,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

function ProductTable({ products, setProducts }) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleRowsChange = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const deleteProduct = (id) => {
    if (!window.confirm("Delete this product?")) return;

    setProducts(products.filter((item) => item.id !== id));
  };

  const editProduct = (id) => {
    const product = products.find((item) => item.id === id);

    if (!product) return;

    const name = prompt("Product Name", product.name);
    if (name === null) return;

    const category = prompt("Category", product.category);
    if (category === null) return;

    const barcode = prompt(
      "Barcode",
      product.barcode || ""
    );
    if (barcode === null) return;

    const price = prompt("Price", product.price);
    if (price === null) return;

    const stock = prompt("Stock", product.stock);
    if (stock === null) return;

    const updated = products.map((item) =>
      item.id === id
        ? {
            ...item,
            name,
            category,
            barcode,
            price: Number(price),
            stock: Number(stock),
          }
        : item
    );

    setProducts(updated);
  };

  const getStockChip = (stock) => {
    if (stock <= 0)
      return <Chip label="Out of Stock" color="error" size="small" />;

    if (stock <= 10)
      return <Chip label="Low Stock" color="warning" size="small" />;

    return <Chip label="In Stock" color="success" size="small" />;
  };

  return (
    <Paper
      elevation={4}
      sx={{
        mt: 4,
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <Typography
        variant="h5"
        align="center"
        fontWeight="bold"
        sx={{
          py: 2,
          color: "#E91E63",
        }}
      >
        Product List
      </Typography>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "#F8BBD0" }}>
              <TableCell><b>#</b></TableCell>
              <TableCell><b>Product</b></TableCell>
              <TableCell><b>Category</b></TableCell>
              <TableCell><b>Barcode</b></TableCell>
              <TableCell align="right"><b>Price</b></TableCell>
              <TableCell align="center"><b>Stock</b></TableCell>
              <TableCell align="center"><b>Status</b></TableCell>
              <TableCell align="center"><b>Edit</b></TableCell>
              <TableCell align="center"><b>Delete</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {products.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  No Products Available
                </TableCell>
              </TableRow>
            ) : (
              products
                .slice(
                  page * rowsPerPage,
                  page * rowsPerPage + rowsPerPage
                )
                .map((product, index) => (
                  <TableRow hover key={product.id}>
                    <TableCell>
                      {page * rowsPerPage + index + 1}
                    </TableCell>

                    <TableCell>{product.name}</TableCell>

                    <TableCell>{product.category}</TableCell>

                    <TableCell>
                      {product.barcode || "-"}
                    </TableCell>

                    <TableCell align="right">
                      ₹ {product.price}
                    </TableCell>

                    <TableCell align="center">
                      {product.stock}
                    </TableCell>

                    <TableCell align="center">
                      {getStockChip(product.stock)}
                    </TableCell>

                    <TableCell align="center">
                      <Tooltip title="Edit">
                        <IconButton
                          color="primary"
                          onClick={() =>
                            editProduct(product.id)
                          }
                        >
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>

                    <TableCell align="center">
                      <Tooltip title="Delete">
                        <IconButton
                          color="error"
                          onClick={() =>
                            deleteProduct(product.id)
                          }
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={products.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        rowsPerPageOptions={[5, 10, 25, 50]}
        onRowsPerPageChange={handleRowsChange}
      />
    </Paper>
  );
}

export default ProductTable;