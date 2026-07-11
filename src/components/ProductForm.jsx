import { useState } from "react";
import {
  Paper,
  Grid,
  TextField,
  Button,
  MenuItem,
  Typography,
  InputAdornment,
} from "@mui/material";

import InventoryIcon from "@mui/icons-material/Inventory";
import CategoryIcon from "@mui/icons-material/Category";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import NumbersIcon from "@mui/icons-material/Numbers";
import QrCodeIcon from "@mui/icons-material/QrCode";
import SaveIcon from "@mui/icons-material/Save";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

function ProductForm({ products, setProducts }) {
  const emptyProduct = {
    name: "",
    category: "",
    barcode: "",
    price: "",
    stock: "",
  };

  const [product, setProduct] = useState(emptyProduct);

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setProduct(emptyProduct);
  };

  const saveProduct = () => {
    const { name, category, barcode, price, stock } = product;

    if (
      !name.trim() ||
      !category ||
      !barcode.trim() ||
      !price ||
      !stock
    ) {
      alert("Please fill all fields.");
      return;
    }

    const duplicate = products.find(
      (p) =>
        p.name.toLowerCase() === name.toLowerCase() ||
        p.barcode === barcode
    );

    if (duplicate) {
      alert("Product Name or Barcode already exists.");
      return;
    }

    setProducts([
      ...products,
      {
        id: Date.now(),
        ...product,
        price: Number(price),
        stock: Number(stock),
      },
    ]);

    resetForm();
  };

  return (
    <Paper
      elevation={4}
      sx={{
        p: 3,
        mb: 4,
        borderRadius: 3,
      }}
    >
      <Typography
        variant="h5"
        align="center"
        fontWeight="bold"
        color="#E91E63"
        mb={3}
      >
        Add New Product
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="Product Name"
            name="name"
            value={product.name}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <InventoryIcon />
                </InputAdornment>
              ),
            }}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <TextField
            select
            fullWidth
            label="Category"
            name="category"
            value={product.category}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <CategoryIcon />
                </InputAdornment>
              ),
            }}
          >
            <MenuItem value="Hair Accessories">
              Hair Accessories
            </MenuItem>

            <MenuItem value="Jewellery">
              Jewellery
            </MenuItem>

            <MenuItem value="Cosmetics">
              Cosmetics
            </MenuItem>

            <MenuItem value="Gift">
              Gift
            </MenuItem>

            <MenuItem value="Toys">
              Toys
            </MenuItem>

            <MenuItem value="Ladies Accessories">
              Ladies Accessories
            </MenuItem>

            <MenuItem value="Kids">
              Kids
            </MenuItem>
          </TextField>
        </Grid>

        <Grid item xs={12} md={2}>
          <TextField
            fullWidth
            label="Barcode"
            name="barcode"
            value={product.barcode}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <QrCodeIcon />
                </InputAdornment>
              ),
            }}
          />
        </Grid>

        <Grid item xs={12} md={1.5}>
          <TextField
            fullWidth
            type="number"
            label="Price"
            name="price"
            value={product.price}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <CurrencyRupeeIcon />
                </InputAdornment>
              ),
            }}
          />
        </Grid>

        <Grid item xs={12} md={1.5}>
          <TextField
            fullWidth
            type="number"
            label="Stock"
            name="stock"
            value={product.stock}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <NumbersIcon />
                </InputAdornment>
              ),
            }}
          />
        </Grid>
      </Grid>

      <Grid
        container
        spacing={2}
        justifyContent="flex-end"
        sx={{ mt: 3 }}
      >
        <Grid item>
          <Button
            variant="outlined"
            color="warning"
            startIcon={<RestartAltIcon />}
            onClick={resetForm}
          >
            Reset
          </Button>
        </Grid>

        <Grid item>
          <Button
            variant="contained"
            startIcon={<SaveIcon />}
            onClick={saveProduct}
            sx={{
              bgcolor: "#E91E63",
              "&:hover": {
                bgcolor: "#C2185B",
              },
            }}
          >
            Save Product
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
}

export default ProductForm;